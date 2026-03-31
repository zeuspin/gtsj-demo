# 数据库设计

> 设计高效、可扩展的数据库结构

## 核心原则

### 1. 范式化与反范式化平衡
- **范式化（3NF）**：减少数据冗余，保证一致性
- **反范式化**：优化查询性能，减少 JOIN
- **原则**：读多写少用反范式化，写多读少用范式化

### 2. 索引策略
- **主键索引**：每表必须有
- **外键索引**：关联字段必加
- **唯一索引**：业务唯一性约束
- **复合索引**：遵循最左前缀原则

### 3. 分区与分表
- **水平分区**：按时间、ID 范围
- **垂直分区**：按业务模块
- **分表时机**：单表超过 1000 万行

---

## 小程序数据库选择

### CloudBase 数据库（NoSQL）
```javascript
// 适合场景
- 小程序原生开发
- 快速迭代
- 低成本运营
- JSON 文档数据

// 示例
db.collection('users').add({
  data: {
    _id: 'user_123',
    _openid: '{openid}', // 自动注入
    name: '张三',
    createTime: db.serverDate()
  }
});
```

### MySQL / PostgreSQL（关系型）
```javascript
// 适合场景
- 复杂事务
- 严格一致性
- 复杂查询
- 企业级应用

// 示例
CREATE TABLE users (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  openid VARCHAR(64) UNIQUE NOT NULL,
  name VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## 数据库设计流程

### 第一阶段：需求分析
1. **识别实体**：用户、订单、商品...
2. **识别关系**：1:1, 1:N, N:N
3. **识别属性**：每个实体的字段

### 第二阶段：概念设计
```
用户 ──< 订单 >── 商品
  │        │        │
  │      1:N      1:N
  │        │        │
地址 ──< 订单详情 >── 分类
```

### 第三阶段：逻辑设计
- 定义表结构
- 设置主外键
- 添加索引
- 设计约束

### 第四阶段：物理设计
- 选择数据类型
- 设置字符集
- 配置存储引擎
- 优化分区

---

## 常见数据模型

### 用户模型
```javascript
// CloudBase
{
  _id: 'user_123',
  _openid: '{openid}',
  nickname: '微信用户',
  avatar: '/images/avatar.png',
  phone: '138****8888',
  gender: 0, // 0未知 1男 2女
  status: 1, // 1正常 2禁用
  createTime: db.serverDate(),
  updateTime: db.serverDate()
}

// MySQL
CREATE TABLE users (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  openid VARCHAR(64) UNIQUE NOT NULL COMMENT '微信openid',
  unionid VARCHAR(64) UNIQUE COMMENT '开放平台unionid',
  nickname VARCHAR(50) COMMENT '昵称',
  avatar VARCHAR(255) COMMENT '头像',
  phone VARCHAR(20) COMMENT '手机号',
  gender TINYINT DEFAULT 0 COMMENT '性别',
  status TINYINT DEFAULT 1 COMMENT '状态',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_openid (openid),
  INDEX idx_phone (phone)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='用户表';
```

### 订单模型
```javascript
// CloudBase
{
  _id: 'order_456',
  _openid: '{openid}',
  orderNo: 'ORD202603250001',
  userId: 'user_123',
  totalAmount: 29900, // 单位：分
  status: 1, // 1待付款 2待发货 3待收货 4完成 5取消
  payStatus: 1, // 1未支付 2已支付 3退款
  payTime: null,
  address: {
    name: '张三',
    phone: '138****8888',
    detail: '北京市...'
  },
  items: [
    {
      productId: 'prod_789',
      name: '商品A',
      price: 19900,
      quantity: 1,
      sku: 'SKU001'
    }
  ],
  createTime: db.serverDate(),
  updateTime: db.serverDate()
}

// MySQL
CREATE TABLE orders (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  order_no VARCHAR(32) UNIQUE NOT NULL COMMENT '订单号',
  user_id BIGINT NOT NULL COMMENT '用户ID',
  total_amount INT UNSIGNED NOT NULL COMMENT '总金额(分)',
  status TINYINT DEFAULT 1 COMMENT '状态',
  pay_status TINYINT DEFAULT 1 COMMENT '支付状态',
  pay_time TIMESTAMP NULL COMMENT '支付时间',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_user_id (user_id),
  INDEX idx_order_no (order_no),
  INDEX idx_status (status),
  INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='订单表';

CREATE TABLE order_items (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  order_id BIGINT NOT NULL COMMENT '订单ID',
  product_id BIGINT NOT NULL COMMENT '商品ID',
  product_name VARCHAR(100) COMMENT '商品名称',
  price INT UNSIGNED NOT NULL COMMENT '价格(分)',
  quantity TINYINT UNSIGNED NOT NULL COMMENT '数量',
  sku VARCHAR(50) COMMENT 'SKU',
  INDEX idx_order_id (order_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='订单明细表';
```

### 商品模型
```javascript
// CloudBase
{
  _id: 'prod_789',
  name: '商品A',
  title: '商品A的标题',
  images: ['/images/1.png', '/images/2.png'],
  price: 19900, // 单位：分
  originalPrice: 29900,
  stock: 100,
  sales: 50,
  categoryId: 'cat_001',
  status: 1, // 1上架 2下架
  tags: ['热卖', '推荐'],
  attributes: [
    { name: '颜色', values: ['红', '蓝'] },
    { name: '尺寸', values: ['S', 'M', 'L'] }
  ],
  createTime: db.serverDate(),
  updateTime: db.serverDate()
}

// MySQL
CREATE TABLE products (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(50) NOT NULL COMMENT '商品名称',
  title VARCHAR(100) COMMENT '商品标题',
  image VARCHAR(255) COMMENT '主图',
  images JSON COMMENT '图片列表',
  price INT UNSIGNED NOT NULL COMMENT '价格(分)',
  original_price INT UNSIGNED COMMENT '原价(分)',
  stock INT UNSIGNED DEFAULT 0 COMMENT '库存',
  sales INT UNSIGNED DEFAULT 0 COMMENT '销量',
  category_id BIGINT COMMENT '分类ID',
  status TINYINT DEFAULT 1 COMMENT '状态',
  tags JSON COMMENT '标签',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_category_id (category_id),
  INDEX idx_status (status),
  INDEX idx_sales (sales)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='商品表';

CREATE TABLE product_skus (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  product_id BIGINT NOT NULL COMMENT '商品ID',
  sku VARCHAR(50) NOT NULL COMMENT 'SKU',
  attributes JSON COMMENT '属性',
  price INT UNSIGNED NOT NULL COMMENT '价格(分)',
  stock INT UNSIGNED DEFAULT 0 COMMENT '库存',
  UNIQUE KEY uk_sku (sku),
  INDEX idx_product_id (product_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='商品SKU表';
```

---

## 索引最佳实践

### 选择合适的索引列
```sql
-- 适合索引的列
- WHERE 条件列
- ORDER BY 排序列
- JOIN 关联列
- DISTINCT 去重列

-- 不适合索引的列
- 频繁更新的列
- 区分度低的列（如性别）
- BLOB/TEXT 大字段
```

### 复合索引策略
```sql
-- 最左前缀原则
CREATE INDEX idx_user_status_time ON orders(user_id, status, created_at);

-- 能用上索引的查询
SELECT * FROM orders WHERE user_id = 1;
SELECT * FROM orders WHERE user_id = 1 AND status = 2;
SELECT * FROM orders WHERE user_id = 1 AND status = 2 AND created_at > '2026-01-01';

-- 不能用上索引的查询
SELECT * FROM orders WHERE status = 2; -- 跳过了 user_id
SELECT * FROM orders WHERE created_at > '2026-01-01'; -- 跳过了前两列
```

---

## 查询优化

### 避免全表扫描
```javascript
// ❌ 不好：全表扫描
db.collection('orders').where({
  status: 1
}).get();

// ✅ 好：使用索引
db.collection('orders').where({
  _openid: '{openid}',
  status: 1
}).get();
```

### 分页优化
```javascript
// ❌ 不好：offset 越大越慢
db.collection('orders')
  .skip(10000)
  .limit(10)
  .get();

// ✅ 好：使用游标
db.collection('orders')
  .where({
    _id: db.command.gt(lastId)
  })
  .orderBy('_id', 'asc')
  .limit(10)
  .get();
```

### 限制返回字段
```javascript
// ❌ 不好：返回所有字段
db.collection('users').doc('user_123').get();

// ✅ 好：只返回需要的字段
db.collection('users').doc('user_123').field({
  nickname: true,
  avatar: true
}).get();
```

---

## 数据一致性

### 事务处理
```javascript
// CloudBase 事务
const transaction = await db.startTransaction();
try {
  // 扣减库存
  await transaction.collection('products').doc('prod_789').update({
    data: {
      stock: db.command.inc(-1)
    }
  });

  // 创建订单
  await transaction.collection('orders').add({
    data: orderData
  });

  await transaction.commit();
} catch (e) {
  await transaction.rollback();
  throw e;
}
```

### 分布式锁
```javascript
// CloudBase 分布式锁
const lockKey = 'lock_product_789';
const lock = await db.collection('locks').doc(lockKey).get();

if (!lock.data) {
  await db.collection('locks').add({
    _id: lockKey,
    status: 'locked',
    createTime: db.serverDate()
  });

  try {
    // 执行业务逻辑
    // ...
  } finally {
    await db.collection('locks').doc(lockKey).remove();
  }
}
```

---

## 备份与恢复

### CloudBase 备份
```javascript
// 导出数据
// 1. 云开发控制台 → 数据库 → 导出
// 2. 选择集合和格式（JSON/CSV）
// 3. 下载备份文件

// 导入数据
// 1. 云开发控制台 → 数据库 → 导入
// 2. 选择备份文件
// 3. 确认导入
```

### MySQL 备份
```bash
# 备份
mysqldump -u root -p database_name > backup_$(date +%Y%m%d).sql

# 恢复
mysql -u root -p database_name < backup_20260325.sql
```

---

## 性能监控

### 慢查询日志
```sql
-- CloudBase
// 云开发控制台 → 数据库 → 慢查询

-- MySQL
-- 查看慢查询配置
SHOW VARIABLES LIKE 'slow_query%';

-- 分析慢查询
SELECT * FROM mysql.slow_log ORDER BY query_time DESC LIMIT 10;
```

### 性能指标
```javascript
// 关键指标
- QPS (Queries Per Second)：每秒查询数
- TPS (Transactions Per Second)：每秒事务数
- 响应时间：平均、P95、P99
- 缓存命中率：> 90%
- 连接池使用率：< 80%
```

---

## 常见问题

### Q: 如何选择 NoSQL 还是关系型数据库？
A: 小程序优先用 CloudBase NoSQL，复杂业务用 MySQL。

### Q: 如何处理分表后的查询？
A: 使用中间件（如 MyCat）或应用层路由。

### Q: 数据库迁移怎么做？
A: 先设计好新表结构，双写同步，数据迁移，验证后切换。

---

*设计良好的数据库是高性能应用的基础！*
