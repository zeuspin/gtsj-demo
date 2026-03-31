# 认证授权模式

> 构建安全的身份验证和权限控制系统

## 认证 vs 授权

| 认证 (Authentication) | 授权 (Authorization) |
|------------------------|----------------------|
| "你是谁？" | "你能做什么？" |
| 验证身份 | 检查权限 |
| 颁发凭证 | 执行策略 |
| 登录/登出 | 访问控制 |

---

## 微信小程序认证模式

### 1. 免登模式（推荐）

小程序使用 CloudBase 时，天然免登录：

```javascript
// 云函数获取用户身份
const cloud = require('wx-server-sdk');
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });

exports.main = async (event, context) => {
  const wxContext = cloud.getWXContext();

  return {
    openid: wxContext.OPENID,      // 用户唯一标识
    appid: wxContext.APPID,        // 小程序 AppID
    unionid: wxContext.UNIONID,    // 开放平台唯一标识
  };
};
```

**特点：**
- ✅ 无需登录页面
- ✅ 无需密码
- ✅ 安全可靠
- ✅ 用户体验好

---

### 2. 自定义登录

需要与现有系统对接时：

```javascript
// 前端：获取 code
wx.login({
  success: (res) => {
    if (res.code) {
      // 发送 code 到服务器
      wx.request({
        url: 'https://api.example.com/auth/login',
        method: 'POST',
        data: { code: res.code }
      });
    }
  }
});

// 后端：code 换取 session
async function login(code) {
  // 调用微信接口
  const res = await axios.get('https://api.weixin.qq.com/sns/jscode2session', {
    params: {
      appid: APPID,
      secret: SECRET,
      js_code: code,
      grant_type: 'authorization_code'
    }
  });

  const { openid, session_key, unionid } = res.data;

  // 生成自定义 token
  const token = jwt.sign({ openid, unionid }, JWT_SECRET, {
    expiresIn: '7d'
  });

  // 保存到数据库
  await db.collection('users').doc(openid).set({
    openid,
    unionid,
    token,
    lastLoginTime: new Date()
  });

  return { token };
}
```

---

## Token 管理

### JWT (JSON Web Token)

```javascript
// 生成 Token
const jwt = require('jsonwebtoken');

function generateTokens(user) {
  const accessToken = jwt.sign(
    { userId: user.id, openid: user.openid },
    process.env.JWT_SECRET,
    { expiresIn: '2h' }  // 短期有效
  );

  const refreshToken = jwt.sign(
    { userId: user.id },
    process.env.JWT_REFRESH_SECRET,
    { expiresIn: '7d' }  // 长期有效
  );

  return { accessToken, refreshToken };
}

// 验证 Token
function verifyToken(token) {
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    return decoded;
  } catch (error) {
    throw new Error('Token 无效或已过期');
  }
}

// 刷新 Token
function refreshTokens(refreshToken) {
  const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
  const user = await getUserById(decoded.userId);

  return generateTokens(user);
}
```

---

## 小程序 Token 存储

```javascript
// 存储到本地
wx.setStorageSync('token', token);
wx.setStorageSync('refreshToken', refreshToken);

// 发送请求时携带
wx.request({
  url: 'https://api.example.com/user/info',
  header: {
    'Authorization': `Bearer ${wx.getStorageSync('token')}`
  },
  success: (res) => {
    // 处理响应
  },
  fail: (err) => {
    // Token 过期，尝试刷新
    if (err.statusCode === 401) {
      refreshAccessToken();
    }
  }
});

// 刷新 Token
function refreshAccessToken() {
  const refreshToken = wx.getStorageSync('refreshToken');

  wx.request({
    url: 'https://api.example.com/auth/refresh',
    method: 'POST',
    data: { refreshToken },
    success: (res) => {
      wx.setStorageSync('token', res.data.accessToken);
      // 重试原请求
    }
  });
}
```

---

## 权限控制（RBAC）

### 角色定义

```javascript
// 角色常量
const ROLES = {
  ADMIN: 'admin',           // 管理员
  USER: 'user',             // 普通用户
  VIP: 'vip',               // VIP 用户
  GUEST: 'guest'            // 访客
};

// 权限常量
const PERMISSIONS = {
  // 用户管理
  USER_CREATE: 'user:create',
  USER_READ: 'user:read',
  USER_UPDATE: 'user:update',
  USER_DELETE: 'user:delete',

  // 订单管理
  ORDER_CREATE: 'order:create',
  ORDER_READ: 'order:read',
  ORDER_UPDATE: 'order:update',
  ORDER_DELETE: 'order:delete',

  // 商品管理
  PRODUCT_CREATE: 'product:create',
  PRODUCT_READ: 'product:read',
  PRODUCT_UPDATE: 'product:update',
  PRODUCT_DELETE: 'product:delete'
};
```

### 角色权限映射

```javascript
// 角色权限映射表
const ROLE_PERMISSIONS = {
  [ROLES.ADMIN]: [
    // 所有权限
    ...Object.values(PERMISSIONS)
  ],

  [ROLES.USER]: [
    // 用户权限
    PERMISSIONS.USER_READ,
    PERMISSIONS.USER_UPDATE,
    // 订单权限
    PERMISSIONS.ORDER_CREATE,
    PERMISSIONS.ORDER_READ,
    PERMISSIONS.ORDER_UPDATE,
    // 商品权限
    PERMISSIONS.PRODUCT_READ
  ],

  [ROLES.VIP]: [
    // VIP 权限（用户权限 + 特殊权益）
    ...ROLE_PERMISSIONS[ROLES.USER],
    'vip:discount',          // VIP 折扣
    'vip:free_shipping'      // 免运费
  ],

  [ROLES.GUEST]: [
    // 访客权限（只读）
    PERMISSIONS.PRODUCT_READ
  ]
};
```

### 权限检查中间件

```javascript
// 云函数权限检查
async function checkPermission(event, context, requiredPermission) {
  const wxContext = cloud.getWXContext();
  const openid = wxContext.OPENID;

  // 获取用户角色
  const user = await db.collection('users').doc(openid).get();
  const role = user.data.role || ROLES.GUEST;

  // 检查权限
  const permissions = ROLE_PERMISSIONS[role] || [];
  if (!permissions.includes(requiredPermission)) {
    throw new Error('权限不足');
  }

  return user;
}

// 使用示例
exports.main = async (event, context) => {
  // 检查权限
  const user = await checkPermission(event, context, PERMISSIONS.USER_DELETE);

  // 执行业务逻辑
  await db.collection('users').doc(event.userId).remove();

  return { success: true };
};
```

---

## 前端权限控制

### 页面级权限

```javascript
// app.json 配置需要权限的页面
{
  "pages": [
    "pages/index/index",
    "pages/admin/admin",    // 需要管理员权限
    "pages/vip/vip"         // 需要 VIP 权限
  ]
}

// 页面 onLoad 检查权限
Page({
  onLoad() {
    this.checkPermission();
  },

  async checkPermission() {
    const user = await this.getUserInfo();

    if (!user || user.role !== 'admin') {
      wx.showToast({
        title: '权限不足',
        icon: 'none'
      });
      setTimeout(() => {
        wx.navigateBack();
      }, 1500);
    }
  }
});
```

### 组件级权限

```javascript
// 权限控制组件
Component({
  properties: {
    requiredRole: String,
    requiredPermission: String
  },

  methods: {
    async checkPermission() {
      const user = await this.getUserInfo();

      if (this.properties.requiredRole && user.role !== this.properties.requiredRole) {
        return false;
      }

      if (this.properties.requiredPermission && !user.permissions.includes(this.properties.requiredPermission)) {
        return false;
      }

      return true;
    }
  }
});
```

---

## 数据权限

### 行级权限

```javascript
// 用户只能访问自己的数据
exports.main = async (event, context) => {
  const wxContext = cloud.getWXContext();
  const openid = wxContext.OPENID;

  // 自动过滤
  const result = await db.collection('orders')
    .where({
      _openid: openid  // 只能查自己的订单
    })
    .get();

  return result;
};
```

### 列级权限

```javascript
// 根据角色返回不同字段
function filterUserFields(user, role) {
  const fields = {
    [ROLES.ADMIN]: ['id', 'openid', 'nickname', 'phone', 'email', 'role'],
    [ROLES.USER]: ['id', 'nickname', 'avatar'],
    [ROLES.GUEST]: ['id', 'nickname']
  };

  const allowedFields = fields[role] || fields[ROLES.GUEST];

  return allowedFields.reduce((obj, field) => {
    if (user[field] !== undefined) {
      obj[field] = user[field];
    }
    return obj;
  }, {});
}

// 使用
exports.main = async (event, context) => {
  const wxContext = cloud.getWXContext();
  const openid = wxContext.OPENID;

  const user = await db.collection('users').doc(openid).get();

  return filterUserFields(user.data, user.data.role);
};
```

---

## 安全最佳实践

### 1. 敏感信息处理
```javascript
// ❌ 不好：返回敏感信息
return {
  id: user.id,
  openid: user.openid,
  phone: user.phone,
  password: user.password  // 危险！
};

// ✅ 好：过滤敏感信息
return {
  id: user.id,
  nickname: user.nickname,
  avatar: user.avatar
  // 不返回 openid、phone、password
};
```

### 2. Token 存储
```javascript
// ❌ 不好：存储在 localStorage
localStorage.setItem('token', token);

// ✅ 好：使用微信安全存储
wx.setStorageSync('token', token);
// 或使用 CloudBase 安全规则
```

### 3. HTTPS 通信
```javascript
// ❌ 不好：HTTP 请求
wx.request({
  url: 'http://api.example.com/user/info'
});

// ✅ 好：HTTPS 请求
wx.request({
  url: 'https://api.example.com/user/info'
});
```

### 4. 防重放攻击
```javascript
// 请求签名
function signRequest(data, timestamp) {
  const sorted = Object.keys(data).sort();
  const str = sorted.map(k => `${k}=${data[k]}`).join('&');
  const raw = str + timestamp + SECRET;
  return md5(raw);
}

// 使用
const timestamp = Date.now();
const signature = signRequest(data, timestamp);

wx.request({
  url: 'https://api.example.com/api',
  data: { ...data, timestamp, signature }
});
```

---

## CloudBase 安全规则

```json
{
  "read": "auth != null",
  "write": "auth != null && doc._openid == auth.openid",
  "users": {
    "read": "auth != null",
    "write": "auth != null && doc.role == 'admin'"
  },
  "orders": {
    "read": "auth != null && doc._openid == auth.openid",
    "write": "auth != null && doc._openid == auth.openid"
  }
}
```

---

## 常见问题

### Q: 如何实现单点登录？
A: 使用 unionid 关联多个应用的账号，共享用户体系。

### Q: Token 过期怎么办？
A: 使用 refreshToken 自动刷新，无需用户重新登录。

### Q: 如何防止账号被盗？
A: 绑定手机号、设置支付密码、异常登录提醒。

---

*认证授权是安全的基础，务必重视！*
