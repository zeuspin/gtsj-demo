# 快速开始

> 5 分钟上手微信小程序开发

## 第一步：安装工具

下载并安装 [微信开发者工具](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html)

## 第二步：创建项目

1. 打开微信开发者工具
2. 选择「小程序项目」
3. 填写项目信息：
   - **项目名称**：我的第一个小程序
   - **目录**：选择本地空目录
   - **AppID**：使用测试号（或填入你的 AppID）
   - **开发模式**：小程序
   - **后端服务**：不使用云服务

4. 点击「新建」

## 第三步：项目结构

创建后你会看到：

```
├── pages/
│   ├── index/
│   │   ├── index.js    # 页面逻辑
│   │   ├── index.wxml  # 页面结构
│   │   ├── index.wxss  # 页面样式
│   │   └── index.json  # 页面配置
│   ├── logs/
│   │   ├── logs.js
│   │   ├── logs.wxml
│   │   ├── logs.wxss
│   │   └── logs.json
├── utils/
│   └── util.js
├── app.js              # 小程序入口
├── app.json            # 全局配置
├── app.wxss            # 全局样式
└── project.config.json # 项目配置
```

## 第四步：编写代码

### 修改首页 (pages/index/index.wxml)

```xml
<view class="container">
  <view class="user-info">
    <image src="{{userInfo.avatarUrl}}" mode="aspectFill"></image>
    <text>{{userInfo.nickName}}</text>
  </view>
  <view class="counter">
    <text>计数：{{count}}</text>
    <button bindtap="increment">点击 +1</button>
  </view>
</view>
```

### 修改逻辑 (pages/index/index.js)

```javascript
Page({
  data: {
    userInfo: {
      avatarUrl: '/images/default-avatar.png',
      nickName: '微信用户'
    },
    count: 0
  },

  onLoad() {
    console.log('页面加载');
  },

  increment() {
    this.setData({
      count: this.data.count + 1
    });
  }
});
```

### 修改样式 (pages/index/index.wxss)

```css
.container {
  padding: 20rpx;
}

.user-info {
  display: flex;
  align-items: center;
  margin-bottom: 40rpx;
}

.user-info image {
  width: 80rpx;
  height: 80rpx;
  border-radius: 50%;
  margin-right: 20rpx;
}

.counter {
  text-align: center;
}

.counter text {
  display: block;
  margin-bottom: 20rpx;
  font-size: 32rpx;
}
```

## 第五步：预览调试

1. 保存文件（自动编译）
2. 在模拟器中查看效果
3. 点击「预览」生成二维码
4. 微信扫码在真机上测试

## 第六步：上传发布

1. 点击「上传」
2. 填写版本号和描述
3. 登录 [微信公众平台](https://mp.weixin.qq.com)
4. 提交审核

---

## 🎯 恭喜！

你已经创建了第一个小程序！

### 下一步

- 学习框架核心 → [02-framework.md](02-framework.md)
- 了解 UI/UX 设计 → [04-ui-ux.md](04-ui-ux.md)
- 掌握调试技巧 → [12-debug-preview.md](12-debug-preview.md)

### 常见问题

**Q: AppID 在哪里获取？**
A: 登录 [微信公众平台](https://mp.weixin.qq.com) → 开发管理 → 开发设置

**Q: 如何使用云开发？**
A: 参考 [09-cloudbase.md](09-cloudbase.md)

**Q: 如何真机调试？**
A: 参考 [12-debug-preview.md](12-debug-preview.md)

---

*快速开始完成！继续深入探索吧！*
