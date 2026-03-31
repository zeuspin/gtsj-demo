# uni-app 工作流

> 使用 uni-app 开发跨平台小程序

## 什么是 uni-app？

uni-app 是一个使用 **Vue.js** 开发所有前端应用的框架，开发者编写一套代码，可发布到：

- iOS、Android、Web（响应式）
- 各种小程序（微信/支付宝/百度/头条/QQ/钉钉/淘宝）
- 快应用等多个平台

---

## 核心优势

### 1. 一套代码，多端运行
```vue
<template>
  <view class="content">
    <text>{{ message }}</text>
  </view>
</template>

<script>
export default {
  data() {
    return {
      message: 'Hello uni-app'
    }
  }
}
</script>

<style>
.content {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
}
</style>
```

这段代码可以同时在：
- 微信小程序
- 支付宝小程序
- H5 页面
- Android App
- iOS App

上运行！

### 2. Vue.js 生态
- ✅ 熟悉的 Vue 语法
- ✅ 丰富的组件库
- ✅ 强大的状态管理（Vuex/Pinia）
- ✅ 完善的工具链

### 3. 条件编译
```vue
<!-- #ifdef MP-WEIXIN -->
<view>微信小程序特有功能</view>
<!-- #endif -->

<!-- #ifdef H5 -->
<view>H5 特有功能</view>
<!-- #endif -->
```

---

## 快速开始

### 安装工具
```bash
# 安装 Vue CLI
npm install -g @vue/cli

# 安装 uni-app CLI
npm install -g @dcloudio/uni-cli
```

### 创建项目
```bash
# 使用 Vue CLI 创建
vue create -p dcloudio/uni-preset-vue my-project

# 或使用 HBuilderX（推荐）
# 文件 → 新建 → 项目 → uni-app
```

### 项目结构
```
my-project/
├── pages/              # 页面
│   └── index/
│       └── index.vue
├── static/             # 静态资源
├── uni_modules/        # uni-app 插件
├── components/         # 组件
├── App.vue             # 应用入口
├── main.js             # 入口文件
├── manifest.json       # 应用配置
└── pages.json          # 页面配置
```

---

## 核心配置

### manifest.json
```json
{
  "name": "应用名称",
  "appid": "__UNI__XXXXXX",
  "description": "应用描述",
  "versionName": "1.0.0",
  "versionCode": "100",
  "mp-weixin": {
    "appid": "wx0123456789abcdef",
    "setting": {
      "urlCheck": false,
      "es6": true,
      "postcss": true,
      "minified": true
    }
  }
}
```

### pages.json
```json
{
  "pages": [
    {
      "path": "pages/index/index",
      "style": {
        "navigationBarTitleText": "首页"
      }
    }
  ],
  "tabBar": {
    "color": "#999999",
    "selectedColor": "#007AFF",
    "list": [
      {
        "pagePath": "pages/index/index",
        "text": "首页",
        "iconPath": "static/tab-home.png",
        "selectedIconPath": "static/tab-home-active.png"
      }
    ]
  }
}
```

---

## 开发指南

### 页面开发
```vue
<template>
  <view class="container">
    <view class="header">
      <text>{{ title }}</text>
    </view>

    <view class="content">
      <view v-for="item in list" :key="item.id">
        {{ item.name }}
      </view>
    </view>

    <button @click="handleClick">点击</button>
  </view>
</template>

<script>
export default {
  data() {
    return {
      title: 'uni-app 示例',
      list: []
    }
  },

  onLoad() {
    this.loadData();
  },

  methods: {
    async loadData() {
      const res = await uni.request({
        url: 'https://api.example.com/list',
        method: 'GET'
      });
      this.list = res.data;
    },

    handleClick() {
      uni.showToast({
        title: '点击了',
        icon: 'success'
      });
    }
  }
}
</script>

<style scoped>
.container {
  padding: 20rpx;
}

.header {
  font-size: 32rpx;
  font-weight: bold;
  margin-bottom: 20rpx;
}
</style>
```

### API 调用
```javascript
// 网络请求
uni.request({
  url: 'https://api.example.com/data',
  method: 'POST',
  data: { key: 'value' },
  success: (res) => {
    console.log(res.data);
  }
});

// 本地存储
uni.setStorageSync('key', 'value');
const value = uni.getStorageSync('key');

// 页面跳转
uni.navigateTo({
  url: '/pages/detail/detail?id=1'
});

// 显示提示
uni.showToast({
  title: '操作成功',
  icon: 'success'
});
```

---

## 微信小程序适配

### 条件编译
```vue
<template>
  <!-- #ifdef MP-WEIXIN -->
  <button open-type="getUserInfo" @getuserinfo="getUserInfo">
    微信登录
  </button>
  <!-- #endif -->

  <!-- #ifdef H5 -->
  <button @click="h5Login">
    H5 登录
  </button>
  <!-- #endif -->
</template>

<script>
export default {
  methods: {
    // #ifdef MP-WEIXIN
    getUserInfo(e) {
      const { userInfo } = e.detail;
      console.log('微信用户信息', userInfo);
    },
    // #endif

    // #ifdef H5
    h5Login() {
      // H5 登录逻辑
    }
    // #endif
  }
}
</script>
```

### 样式适配
```vue
<style>
/* 通用样式 */
.container {
  padding: 20rpx;
}

/* #ifdef MP-WEIXIN */
/* 微信小程序特有样式 */
.container {
  background-color: #F8F8F8;
}
/* #endif */

/* #ifdef H5 */
/* H5 特有样式 */
.container {
  background-color: #FFFFFF;
}
/* #endif */
</style>
```

---

## 状态管理

### 使用 Vuex
```javascript
// store/index.js
import Vue from 'vue'
import Vuex from 'vuex'

Vue.use(Vuex)

export default new Vuex.Store({
  state: {
    user: null,
    token: null
  },

  mutations: {
    SET_USER(state, user) {
      state.user = user
    },
    SET_TOKEN(state, token) {
      state.token = token
    }
  },

  actions: {
    async login({ commit }, { code }) {
      const res = await uni.request({
        url: 'https://api.example.com/auth/login',
        method: 'POST',
        data: { code }
      })

      commit('SET_USER', res.data.user)
      commit('SET_TOKEN', res.data.token)
    }
  }
})
```

### 使用 Pinia（推荐）
```javascript
// store/user.js
import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', {
  state: () => ({
    user: null,
    token: null
  }),

  actions: {
    async login(code) {
      const res = await uni.request({
        url: 'https://api.example.com/auth/login',
        method: 'POST',
        data: { code }
      })

      this.user = res.data.user
      this.token = res.data.token
    }
  }
})
```

---

## 组件开发

### 创建组件
```vue
<!-- components/custom-button/custom-button.vue -->
<template>
  <button :disabled="disabled" @click="handleClick">
    <slot></slot>
  </button>
</template>

<script>
export default {
  props: {
    disabled: {
      type: Boolean,
      default: false
    }
  },

  methods: {
    handleClick() {
      if (!this.disabled) {
        this.$emit('click')
      }
    }
  }
}
</script>

<style scoped>
button {
  background-color: #007AFF;
  color: #FFFFFF;
  border-radius: 8rpx;
}
</style>
```

### 使用组件
```vue
<template>
  <view>
    <custom-button @click="handleClick">
      点击我
    </custom-button>
  </view>
</template>

<script>
import CustomButton from '@/components/custom-button/custom-button.vue'

export default {
  components: {
    CustomButton
  },

  methods: {
    handleClick() {
      console.log('按钮被点击')
    }
  }
}
</script>
```

---

## 构建与发布

### 开发模式
```bash
# 运行到微信小程序
npm run dev:mp-weixin

# 运行到 H5
npm run dev:h5

# 运行到 App
npm run dev:app
```

### 生产构建
```bash
# 构建微信小程序
npm run build:mp-weixin

# 构建产物
dist/dev/mp-weixin/
dist/build/mp-weixin/
```

### 使用 miniprogram-ci
```javascript
// scripts/build-uni.js
const ci = require('miniprogram-ci')

async function build() {
  const project = new ci.Project({
    appid: 'wx0123456789abcdef',
    type: 'miniProgram',
    projectPath: './dist/build/mp-weixin',
    privateKeyPath: './keys/private.key'
  })

  await ci.upload({
    project,
    version: '1.0.0',
    desc: 'CI 自动构建'
  })
}

build()
```

---

## 常用插件

### UI 组件库
- **uView** - 丰富的 UI 组件
- **uni-ui** - 官方组件库
- **ThorUI** - 轻量级组件库

### 工具库
- **luch-request** - 网络请求封装
- **uni-simple-router** - 路由管理
- **uni-app-pickcity** - 城市选择器

---

## 最佳实践

### 1. 目录规范
```
src/
├── api/              # API 接口
├── components/       # 公共组件
├── pages/            # 页面
├── store/            # 状态管理
├── utils/            # 工具函数
├── styles/           # 全局样式
└── static/           # 静态资源
```

### 2. 命名规范
- 组件：大驼峰（`CustomButton.vue`）
- 页面：小写短横线（`user-profile.vue`）
- 工具：小驼峰（`formatDate.js`）

### 3. 代码规范
```javascript
// 使用 async/await
async loadData() {
  const res = await uni.request({
    url: 'https://api.example.com/data'
  });
  this.data = res.data;
}

// 解构赋值
const { data } = await uni.request({ url });

// 可选链
const userName = user?.profile?.name;
```

---

## 与原生小程序对比

| 特性 | uni-app | 原生小程序 |
|------|---------|-----------|
| 学习成本 | 低（Vue） | 中（WXML/WXSS/JS） |
| 跨平台 | ✅ | ❌ |
| 组件库 | 丰富 | 较少 |
| 性能 | 略低 | 最高 |
| 调试 | 方便 | 一般 |
| 发布 | 一键多平台 | 需分别发布 |

---

## 常见问题

### Q: 如何选择 uni-app 还是原生？
A: 需要跨平台选 uni-app，追求极致性能选原生。

### Q: 如何调试微信小程序？
A: 微信开发者工具 → 导入项目 → `dist/dev/mp-weixin/`

### Q: 如何处理平台差异？
A: 使用条件编译 `#ifdef` 和 `#endif`

---

*uni-app 让跨平台开发更简单！*
