# API 设计规范

> 设计清晰、一致、可扩展的 HTTP API

## 核心原则

REST 是 **HTTP 语义的一致使用**：**资源** 作为名词，**方法** 带含义，**可预测** 错误，以及**可缓存** 的安全读取。

---

## 何时使用此工作流

**触发条件：**

- 设计公共或合作伙伴 HTTP API
- 不一致的动词（GET 带副作用）；错误的状态码
- CDN/缓存意外；客户端在 POST 上重试风暴

**初始提供：**

使用**六个阶段**：(1) 资源模型，(2) 方法 & 安全性，(3) 状态 & 错误，(4) 分页 & 过滤，(5) 缓存 & 条件请求，(6) 版本化 & 演化）。确认 JSON 约定和认证模型。

---

## 第一阶段：资源模型

**目标：** 清晰的集合 vs 项目资源；通过子路径或超媒体链接（HATEOAS 可选）建立关系。

**退出条件：** 资源、标识符和规范 URL 的表格或图表。

### 示例资源模型

| 资源 | 类型 | URL | 标识符 |
|------|------|-----|--------|
| 用户 | 项目 | `/users/{id}` | `id` (UUID) |
| 订单 | 项目 | `/orders/{id}` | `id` (UUID) |
| 订单项目 | 子资源 | `/orders/{id}/items` | - |
| 产品 | 项目 | `/products/{id}` | `id` (UUID) |

### 反模式

- 资源名称中的动词（`/getUsers` vs `/users`）
- 深层嵌套（`/users/1/orders/2/items/3` vs `/items/3`）

---

## 第二阶段：方法 & 安全性

**目标：** GET/HEAD 安全且幂等；POST 用于创建或非幂等操作；PUT 替换；PATCH 部分；DELETE 删除。

### HTTP 方法语义

| 方法 | 安全 | 幂等 | 用途 |
|------|------|------|------|
| GET | ✅ | ✅ | 获取资源 |
| HEAD | ✅ | ✅ | 获取头部 |
| POST | ❌ | ❌ | 创建资源/执行操作 |
| PUT | ❌ | ✅ | 替换资源 |
| PATCH | ❌ | ❌ | 部分更新 |
| DELETE | ❌ | ✅ | 删除资源 |

### 反模式

- 非幂等 GET
- POST 过度用于一切而没有文档化模式
- PUT 用于部分更新（使用 PATCH）

---

## 第三阶段：状态 & 错误

**目标：** 正确的 4xx vs 5xx；一致错误体（例如 RFC 7807 问题详情）与稳定 `type` 代码和可选 `instance` 用于支持。

### 状态码指南

| 状态 | 类别 | 用途 |
|------|------|------|
| 200 | 成功 | 成功 GET/PATCH/PUT |
| 201 | 成功 | 成功 POST（创建） |
| 204 | 成功 | 成功 DELETE（无内容） |
| 400 | 客户端错误 | 错误请求/验证失败 |
| 401 | 客户端错误 | 未认证 |
| 403 | 客户端错误 | 禁止/无权限 |
| 404 | 客户端错误 | 未找到 |
| 409 | 客户端错误 | 冲突（重复等） |
| 422 | 客户端错误 | 无法处理的实体 |
| 429 | 客户端错误 | 请求过多 |
| 500 | 服务器错误 | 内部服务器错误 |
| 503 | 服务器错误 | 服务不可用 |

### 一致错误体

```json
{
  "type": "https://api.example.com/errors/validation-error",
  "title": "验证错误",
  "status": 400,
  "detail": "请求数据验证失败",
  "instance": "/users/123",
  "errors": {
    "email": "邮箱格式无效",
    "age": "年龄必须大于 0"
  }
}
```

---

## 第四阶段：分页 & 过滤

**目标：** 大列表使用光标分页；记录排序/过滤查询参数；限制页面大小。

### 分页策略

#### 偏移分页（简单）

```
GET /users?page=1&limit=20

{
  "data": [...],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 100,
    "totalPages": 5
  }
}
```

#### 光标分页（推荐用于大数据集）

```
GET /users?limit=20&cursor=abc123

{
  "data": [...],
  "pagination": {
    "nextCursor": "def456",
    "hasMore": true
  }
}
```

### 过滤 & 排序

```
GET /products?category=electronics&sort=-price,created_at

- category: 过滤类别
- -price: 降序价格
- created_at: 次排序
```

---

## 第五阶段：缓存 & 条件请求

**目标：** 可缓存 GET 使用 ETag/Last-Modified；Cache-Control 指令；与中介（CDN）一起使用时验证。

### 缓存头

```http
Cache-Control: public, max-age=3600
ETag: "33a64df551425fcc55e4d42a148795d9f25f89d4"
Last-Modified: Wed, 21 Oct 2015 07:28:00 GMT
```

### 条件请求

```http
# 客户端发送
If-None-Match: "33a64df551425fcc55e4d42a148795d9f25f89d4"

# 服务器响应（未修改）
HTTP/1.1 304 Not Modified
```

---

## 第六阶段：版本化 & 演化

**目标：** URL 前缀或头版本控制；弃用策略；POST 上的**幂等性键** 当客户端重试时。

### 版本化策略

#### URL 版本化（推荐）

```
/v1/users
/v2/users
```

#### 头版本化

```
GET /users
Accept: application/vnd.myapi.v2+json
```

### 弃用策略

```http
Deprecation: true
Sunset: Sat, 01 Jan 2025 00:00:00 GMT
Link: </v2/users>; rel="successor-version"
```

### 幂等性键

```http
POST /orders
Idempotency-Key: 7a8f9b0c-1d2e-3f4a-5b6c-7d8e9f0a1b2c
```

---

## 最终审查清单

- [ ] 资源模型清晰一致
- [ ] HTTP 方法匹配语义；GET 安全
- [ ] 状态码和错误一致
- [ ] 分页和过滤已记录
- [ ] 适当时有缓存头
- [ ] 版本控制和幂等性策略

---

## 有效指导提示

- **不是一切都是 CRUD** — 显式地将命令建模为子资源或任务资源。
- **与 openapi-spec 配对** 用于契约优先工作流。

---

## 处理偏差

如果你必须偏离这些实践，**记录决策和理由**。一致性 > 完美。

---

## 小程序 API 特定考虑

### 域名配置
- 所有 API 域名必须在小程序后台配置
- 必须使用 HTTPS
- 开发阶段可临时关闭校验（不推荐生产环境）

### 请求限制
- `wx.request`、`wx.uploadFile`、`wx.downloadFile` 并发上限为 10 个
- 建议使用请求队列管理

### 最佳实践
```javascript
// 封装 API 请求
const api = {
  baseURL: 'https://api.example.com/v1',

  request(url, options = {}) {
    return new Promise((resolve, reject) => {
      wx.request({
        url: `${this.baseURL}${url}`,
        method: options.method || 'GET',
        data: options.data,
        header: {
          'Content-Type': 'application/json',
          ...options.header
        },
        success: resolve,
        fail: reject
      });
    });
  },

  get(url, params) {
    return this.request(url, { method: 'GET', data: params });
  },

  post(url, data) {
    return this.request(url, { method: 'POST', data });
  }
};

// 使用
api.get('/users', { page: 1 })
  .then(res => console.log(res.data))
  .catch(err => console.error(err));
```

---

*设计优秀的 API，让开发者喜欢使用它！*
