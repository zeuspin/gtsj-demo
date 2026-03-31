# 项目结构规范

> 标准的小程序项目组织方式

## 标准目录结构

```
miniprogram/
├── app.js                    # 小程序入口文件
├── app.json                  # 全局配置
├── app.wxss                  # 全局样式
├── project.config.json       # 项目配置
├── sitemap.json              # 索引配置
├── pages/                    # 页面目录
│   ├── index/
│   │   ├── index.js
│   │   ├── index.json
│   │   ├── index.wxml
│   │   └── index.wxss
│   └── profile/
│       ├── profile.js
│       ├── profile.json
│       ├── profile.wxml
│       └── profile.wxss
├── components/               # 自定义组件
│   └── custom-button/
│       ├── custom-button.js
│       ├── custom-button.json
│       ├── custom-button.wxml
│       └── custom-button.wxss
├── utils/                    # 工具函数
│   ├── util.js
│   └── request.js            # 网络请求封装
├── images/                   # 图片资源
├── styles/                   # 全局样式
│   └── variables.wxss        # CSS 变量
└── cloudfunctions/           # 云函数（如果使用）
```

---

## 配置文件说明

### app.json - 全局配置

```json
{
  "pages": [
    "pages/index/index",
    "pages/profile/profile"
  ],
  "window": {
    "navigationBarBackgroundColor": "#ffffff",
    "navigationBarTitleText": "小程序",
    "navigationBarTextStyle": "black",
    "backgroundColor": "#f8f8f8"
  },
  "tabBar": {
    "color": "#999999",
    "selectedColor": "#007AFF",
    "backgroundColor": "#ffffff",
    "list": [
      {
        "pagePath": "pages/index/index",
        "text": "首页",
        "iconPath": "images/home.png",
        "selectedIconPath": "images/home-active.png"
      },
      {
        "pagePath": "pages/profile/profile",
        "text": "我的",
        "iconPath": "images/profile.png",
        "selectedIconPath": "images/profile-active.png"
      }
    ]
  },
  "style": "v2",
  "sitemapLocation": "sitemap.json"
}
```

### project.config.json - 项目配置

```json
{
  "appid": "your-appid",
  "projectname": "my-miniprogram",
  "compileType": "miniprogram",
  "miniprogramRoot": "miniprogram/",
  "cloudfunctionRoot": "cloudfunctions/",
  "setting": {
    "urlCheck": true,
    "es6": true,
    "postcss": true,
    "minified": true
  },
  "appid": "wx0123456789abcdef"
}
```

---

## 命名规范

### 文件命名
- 页面：小写，短横线分隔（如：`user-profile`）
- 组件：短横线分隔（如：`custom-button`）
- 工具：小写，短横线分隔（如：`http-request`）

### 变量命名
```javascript
// 常量：全大写，下划线分隔
const MAX_COUNT = 100;
const API_BASE_URL = 'https://api.example.com';

// 普通变量：小驼峰
let userName = 'John';
let isLoggedIn = false;

// 类：大驼峰
class UserService { }

// 私有变量：下划线前缀
let _privateData = {};
```

---

## 页面组织

### 页面文件完整性
每个页面必须包含 4 个文件：
- `.js` - 页面逻辑
- `.json` - 页面配置
- `.wxml` - 页面结构
- `.wxss` - 页面样式

### 页面配置示例

```json
{
  "navigationBarTitleText": "用户详情",
  "enablePullDownRefresh": true,
  "backgroundColor": "#f8f8f8",
  "usingComponents": {
    "custom-button": "/components/custom-button/custom-button"
  }
}
```

---

## 组件组织

### 组件结构
```
components/
├── custom-button/
│   ├── custom-button.js       # 组件逻辑
│   ├── custom-button.json     # 组件配置
│   ├── custom-button.wxml     # 组件模板
│   └── custom-button.wxss     # 组件样式
└── user-card/
    ├── user-card.js
    ├── user-card.json
    ├── user-card.wxml
    └── user-card.wxss
```

### 组件配置
```json
{
  "component": true,
  "usingComponents": {}
}
```

---

## 样式组织

### 使用 CSS 变量
```wxss
/* styles/variables.wxss */
page {
  --primary-color: #007AFF;
  --success-color: #4CD964;
  --warning-color: #FF9500;
  --danger-color: #FF3B30;
  --text-primary: #000000;
  --text-secondary: #666666;
  --border-color: #E5E5E5;
  --bg-color: #F8F8F8;
}
```

### 全局样式引入
```json
{
  "pages": [...],
  "style": "v2"
}
```

```javascript
// app.js
App({
  onLaunch() {
    console.log('小程序启动');
  }
});
```

---

## 工具函数组织

### 网络请求封装
```javascript
// utils/request.js
const BASE_URL = 'https://api.example.com/v1';

function request(url, options = {}) {
  return new Promise((resolve, reject) => {
    wx.request({
      url: `${BASE_URL}${url}`,
      method: options.method || 'GET',
      data: options.data,
      header: {
        'Content-Type': 'application/json',
        ...options.header
      },
      success: (res) => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve(res.data);
        } else {
          reject(res);
        }
      },
      fail: reject
    });
  });
}

module.exports = {
  get: (url, params) => request(url, { method: 'GET', data: params }),
  post: (url, data) => request(url, { method: 'POST', data }),
  put: (url, data) => request(url, { method: 'PUT', data }),
  delete: (url) => request(url, { method: 'DELETE' })
};
```

### 日期格式化
```javascript
// utils/date.js
function formatDate(date, format = 'YYYY-MM-DD HH:mm:ss') {
  const d = new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  const hours = String(d.getHours()).padStart(2, '0');
  const minutes = String(d.getMinutes()).padStart(2, '0');
  const seconds = String(d.getSeconds()).padStart(2, '0');

  return format
    .replace('YYYY', year)
    .replace('MM', month)
    .replace('DD', day)
    .replace('HH', hours)
    .replace('mm', minutes)
    .replace('ss', seconds);
}

module.exports = { formatDate };
```

---

## 最佳实践

### 1. 分包结构
```
miniprogram/
├── pages/                    # 主包
│   ├── index/
│   └── profile/
├── packageA/                 # 分包 A
│   └── detail/
└── packageB/                 # 分包 B
    └── settings/
```

```json
{
  "pages": [
    "pages/index/index",
    "pages/profile/profile"
  ],
  "subpackages": [
    {
      "root": "packageA",
      "pages": [
        "pages/detail/detail"
      ]
    },
    {
      "root": "packageB",
      "pages": [
        "pages/settings/settings"
      ]
    }
  ]
}
```

### 2. 环境配置
```javascript
// config/env.js
const env = 'development'; // development | production

const config = {
  development: {
    baseURL: 'https://dev-api.example.com',
    appId: 'wx-dev-appid'
  },
  production: {
    baseURL: 'https://api.example.com',
    appId: 'wx-prod-appid'
  }
};

module.exports = config[env];
```

### 3. 常量管理
```javascript
// constants/index.js
module.exports = {
  STORAGE_KEY: {
    USER_INFO: 'user_info',
    TOKEN: 'auth_token'
  },
  API_PATH: {
    LOGIN: '/auth/login',
    USER_INFO: '/user/info'
  },
  REGEX: {
    EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    PHONE: /^1[3-9]\d{9}$/
  }
};
```

---

## 注意事项

1. **避免深层嵌套**：目录层级不超过 3 层
2. **按功能分组**：相关文件放在一起
3. **命名一致性**：使用统一的命名规范
4. **注释充分**：复杂逻辑添加注释
5. **定期重构**：删除无用代码和文件

---

*遵循这些规范，保持项目整洁可维护！*
