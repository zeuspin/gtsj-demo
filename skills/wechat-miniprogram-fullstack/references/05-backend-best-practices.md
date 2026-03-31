# 后端开发最佳实践

> 构建可靠的后端服务

## 错误处理

- **从不向客户端暴露堆栈跟踪** — 内部记录，返回通用消息
- **结构化错误响应**：code、message、request ID — 启用调试而不泄漏
- **对错误输入快速失败** — 在入口点验证，而非深入业务逻辑
- **意外错误**：500 + 警报 — 预期错误：适当 4xx

```javascript
// 好的错误响应
{
  "code": "VALIDATION_ERROR",
  "message": "请求数据验证失败",
  "details": {
    "email": "邮箱格式无效"
  },
  "requestId": "req_123456"
}
```

---

## 输入验证

- **验证来自外部的一切** — 查询参数、请求头、请求体、路径参数
- **白名单有效输入，不黑名单坏输入** — 拒绝未知字段
- **早期验证，任何处理之前** — 节省资源，错误更清晰
- **所有输入的大小限制** — 防止内存耗尽攻击

```javascript
// 验证示例
function validateUserInput(data) {
  const schema = {
    name: { type: 'string', required: true, maxLength: 50 },
    email: { type: 'string', required: true, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ },
    age: { type: 'number', required: false, min: 0, max: 150 }
  };

  // 验证逻辑...
}
```

---

## 超时无处不在

- **数据库查询**：设置超时，通常 5-30s
- **外部 HTTP 调用**：连接超时 + 读取超时 — 不要永远等待
- **整体请求超时** — 网关或中间件级别
- **后台作业**：最大执行时间 — 防止僵尸进程

```javascript
// 超时示例
async function fetchWithTimeout(url, timeout = 5000) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(url, { signal: controller.signal });
    clearTimeout(timeoutId);
    return response;
  } catch (error) {
    clearTimeout(timeoutId);
    throw new Error(`请求超时: ${error.message}`);
  }
}
```

---

## 重试模式

- **指数退避**：1s, 2s, 4s, 8s... — 防止惊群效应
- **添加抖动**：随机化延迟 — 防止同步重试
- **幂等性键用于非幂等操作** — 安全重试
- **断路器用于失败依赖** — 停止锤击，快速失败

```javascript
// 指数退避重试
async function retryWithBackoff(fn, maxRetries = 3) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (error) {
      if (i === maxRetries - 1) throw error;

      const delay = Math.pow(2, i) * 1000 + Math.random() * 1000;
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }
}
```

---

## 数据库实践

- **连接池**：重用连接 — 创建昂贵
- **事务范围最小** — 短暂持有锁
- **读副本用于读取密集工作负载** — 分离读写流量
- **始终准备语句** — SQL 注入预防，查询计划缓存

```javascript
// 连接池示例
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'password',
  database: 'mydb',
  connectionLimit: 10,
  timeout: 30000
});

// 使用准备语句
async function getUserById(id) {
  const [rows] = await pool.execute(
    'SELECT * FROM users WHERE id = ?',
    [id]
  );
  return rows[0];
}
```

---

## 缓存策略

- **提前决定缓存失效策略** — TTL、基于事件或两者
- **在正确层缓存**：查询结果、计算值、HTTP 响应
- **防止缓存 stampede** — 锁或概率早期过期
- **监控命中率** — 低命中率 = 浪费资源

```javascript
// 缓存示例
class CacheService {
  constructor(ttl = 3600) {
    this.cache = new Map();
    this.ttl = ttl;
  }

  get(key) {
    const item = this.cache.get(key);
    if (!item) return null;

    if (Date.now() > item.expires) {
      this.cache.delete(key);
      return null;
    }

    return item.value;
  }

  set(key, value) {
    this.cache.set(key, {
      value,
      expires: Date.now() + this.ttl * 1000
    });
  }
}
```

---

## 速率限制

- **对昂贵操作进行每用户/IP 限制** — 登录、注册、搜索
- **不同操作不同限制** — 读取 vs 写入
- **返回 Retry-After 头** — 告诉客户端何时重试
- **在请求管道早期进行速率限制** — 节省资源

```javascript
// 速率限制示例
class RateLimiter {
  constructor(maxRequests = 100, windowMs = 60000) {
    this.maxRequests = maxRequests;
    this.windowMs = windowMs;
    this.requests = new Map();
  }

  check(clientId) {
    const now = Date.now();
    const clientRequests = this.requests.get(clientId) || [];

    // 清除过期请求
    const validRequests = clientRequests.filter(
      time => now - time < this.windowMs
    );

    if (validRequests.length >= this.maxRequests) {
      return false;
    }

    validRequests.push(now);
    this.requests.set(clientId, validRequests);
    return true;
  }
}
```

---

## 健康检查

- **活跃度**：进程是否运行 — 失败时重启
- **就绪度**：能否处理流量 — 失败时从负载均衡器移除
- **启动探针用于慢启动服务** — 在初始化期间不杀死
- **健康检查快速廉价** — 不要在每次探针时命中数据库

```javascript
// 健康检查示例
app.get('/health', (req, res) => {
  const health = {
    uptime: process.uptime(),
    timestamp: Date.now(),
    status: 'healthy'
  };

  // 检查数据库连接（可选）
  // 检查外部服务（可选）

  res.json(health);
});
```

---

## 优雅关闭

- **首先停止接受新请求** — 排空负载均衡器
- **等待进行中请求完成** — 带超时
- **干净关闭数据库连接** — 防止连接泄漏
- **SIGTERM 处理**：优雅；超时后 SIGKILL

```javascript
// 优雅关闭示例
const server = app.listen(3000);

const shutdown = async () => {
  console.log('关闭中...');

  // 停止接受新连接
  server.close(() => {
    console.log('HTTP 服务器已关闭');
  });

  // 关闭数据库连接
  await pool.end();

  console.log('已关闭');
  process.exit(0);
};

process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);
```

---

## 日志记录

- **结构化日志（JSON）** — 可被日志聚合器解析
- **每个日志中的请求 ID** — 跨服务跟踪请求
- **适当的日志级别**：调试用于开发，信息/错误用于生产
- **从不记录敏感数据** — 密码、令牌、PII

```javascript
// 日志示例
const logger = {
  info: (message, meta = {}) => {
    console.log(JSON.stringify({
      level: 'info',
      message,
      ...meta,
      timestamp: new Date().toISOString()
    }));
  },

  error: (message, error = {}) => {
    console.error(JSON.stringify({
      level: 'error',
      message,
      error: error.message,
      stack: error.stack,
      timestamp: new Date().toISOString()
    }));
  }
};

// 使用
logger.info('用户登录', { userId: 123, requestId: 'req_456' });
logger.error('数据库错误', new Error('连接失败'));
```

---

## API 设计

- **从一开始就有版本控制策略** — 路径 (/v1/) 或头
- **列表端点分页** — 光标或偏移；包括总计数
- **一致响应格式** — 各处相同信封
- **有意义的状态码** — 201 创建，204 删除，404 未找到

```javascript
// 一致响应格式
const successResponse = (data, message = 'Success') => ({
  success: true,
  message,
  data
});

const errorResponse = (code, message, details = {}) => ({
  success: false,
  code,
  message,
  details,
  requestId: generateRequestId()
});
```

---

## 安全卫生

- **来自环境或保管库的秘密** — 永远不在代码或配置文件中
- **定期更新依赖** — 使用 Dependabot/Renovate 自动化
- **最小权限原则** — 具有最小权限的服务账户
- **认证和授权分离** — 你是谁 vs 你能做什么

```javascript
// 环境变量示例
const config = {
  db: {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD, // 从环境读取
    database: process.env.DB_NAME
  },
  jwt: {
    secret: process.env.JWT_SECRET
  }
};
```

---

## 可观察性

- **指标**：请求计数、延迟百分位数、错误率 — RED 方法
- **分布式跟踪用于微服务** — 跨服务跟踪请求
- **基于症状的警报**，而非原因 — 高错误率，而非 CPU 使用率
- **操作可见性仪表板** — 知道正常以发现异常

```javascript
// 指标示例
const metrics = {
  requestCount: 0,
  errorCount: 0,
  requestDuration: [],

  recordRequest(duration, error = false) {
    this.requestCount++;
    if (error) this.errorCount++;
    this.requestDuration.push(duration);
  },

  getSummary() {
    return {
      total: this.requestCount,
      errors: this.errorCount,
      errorRate: this.errorCount / this.requestCount,
      avgDuration: this.requestDuration.reduce((a, b) => a + b, 0) / this.requestDuration.length
    };
  }
};
```

---

*遵循这些实践，构建可靠的后端服务！*
