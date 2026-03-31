# 项目初始化脚本

#!/bin/bash

set -e

# 颜色定义
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# 打印带颜色的消息
print_success() {
    echo -e "${GREEN}✓ $1${NC}"
}

print_error() {
    echo -e "${RED}✗ $1${NC}"
}

print_info() {
    echo -e "${YELLOW}➜ $1${NC}"
}

# 检查是否提供了项目名称
if [ -z "$1" ]; then
    print_error "请提供项目名称"
    echo "用法: bash init-project.sh <项目名称>"
    exit 1
fi

PROJECT_NAME=$1
PROJECT_DIR=$(pwd)/$PROJECT_NAME

print_info "创建微信小程序项目: $PROJECT_NAME"

# 创建项目目录
mkdir -p $PROJECT_DIR
cd $PROJECT_DIR

print_success "创建项目目录"

# 创建目录结构
print_info "创建目录结构..."

mkdir -p pages/index
mkdir -p pages/profile
mkdir -p components
mkdir -p utils
mkdir -p images
mkdir -p styles

# 创建 app.json
cat > app.json << 'EOF'
{
  "pages": [
    "pages/index/index",
    "pages/profile/profile"
  ],
  "window": {
    "navigationBarBackgroundColor": "#ffffff",
    "navigationBarTitleText": "小程序",
    "navigationBarTextStyle": "black"
  },
  "style": "v2",
  "sitemapLocation": "sitemap.json"
}
EOF
print_success "创建 app.json"

# 创建 app.js
cat > app.js << 'EOF'
App({
  onLaunch() {
    console.log('小程序启动');
  },

  onShow() {
    console.log('小程序显示');
  },

  onHide() {
    console.log('小程序隐藏');
  }
});
EOF
print_success "创建 app.js"

# 创建 app.wxss
cat > app.wxss << 'EOF'
/* 全局样式 */
page {
  background-color: #F8F8F8;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
}
EOF
print_success "创建 app.wxss"

# 创建 sitemap.json
cat > sitemap.json << 'EOF'
{
  "desc": "关于本文件的更多信息，请参考文档 https://developers.weixin.qq.com/miniprogram/dev/framework/sitemap.html",
  "rules": [{
    "action": "allow",
    "page": "*"
  }]
}
EOF
print_success "创建 sitemap.json"

# 创建 project.config.json
cat > project.config.json << EOF
{
  "description": "项目配置文件",
  "packOptions": {
    "ignore": [],
    "include": []
  },
  "setting": {
    "urlCheck": true,
    "es6": true,
    "enhance": true,
    "postcss": true,
    "preloadBackgroundData": false,
    "minified": true,
    "newFeature": false,
    "coverView": true,
    "nodeModules": false,
    "autoAudits": false,
    "showShadowRootInWxmlPanel": true,
    "scopeDataCheck": false,
    "uglifyFileName": false,
    "checkInvalidKey": true,
    "checkSiteMap": true,
    "uploadWithSourceMap": true,
    "compileHotReLoad": false,
    "useMultiFrameRuntime": true,
    "useApiHook": true,
    "useApiHostProcess": true,
    "babelSetting": {
      "ignore": [],
      "disablePlugins": [],
      "outputPath": ""
    },
    "enableEngineNative": false,
    "bundle": false,
    "useIsolateContext": true,
    "useCompilerModule": true,
    "userConfirmedUseCompilerModuleSwitch": false,
    "userConfirmedBundleSwitch": false,
    "packNpmManually": false,
    "packNpmRelationList": [],
    "minifyWXSS": true,
    "showES6CompileOption": false,
    "minifyWXML": true
  },
  "compileType": "miniprogram",
  "libVersion": "2.19.4",
  "appid": "touristappid",
  "projectname": "$PROJECT_NAME",
  "debugOptions": {
    "hidedInDevtools": []
  },
  "scripts": {},
  "staticServerOptions": {
    "baseURL": "",
    "servePath": ""
  },
  "isGameTourist": false,
  "condition": {
    "search": {
      "list": []
    },
    "conversation": {
      "list": []
    },
    "game": {
      "list": []
    },
    "plugin": {
      "list": []
    },
    "gamePlugin": {
      "list": []
    },
    "miniprogram": {
      "list": []
    }
  }
}
EOF
print_success "创建 project.config.json"

# 创建页面文件
print_info "创建页面文件..."

# 首页
cat > pages/index/index.wxml << 'EOF'
<view class="container">
  <view class="header">
    <text class="title">欢迎使用小程序</text>
    <text class="subtitle">快速开始你的开发之旅</text>
  </view>

  <view class="content">
    <text class="info">这是一个标准的小程序项目模板</text>
    <text class="info">包含完整的项目结构和最佳实践</text>
  </view>

  <view class="actions">
    <button class="btn-primary" bindtap="handleTap">点击我</button>
  </view>
</view>
EOF

cat > pages/index/index.wxss << 'EOF'
.container {
  padding: 40rpx;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.header {
  text-align: center;
  margin-bottom: 80rpx;
}

.title {
  display: block;
  font-size: 48rpx;
  font-weight: bold;
  color: #000;
  margin-bottom: 20rpx;
}

.subtitle {
  display: block;
  font-size: 28rpx;
  color: #666;
}

.content {
  margin-bottom: 80rpx;
}

.info {
  display: block;
  font-size: 28rpx;
  color: #333;
  line-height: 1.6;
  margin-bottom: 20rpx;
}

.actions {
  text-align: center;
}

.btn-primary {
  background-color: #007AFF;
  color: #fff;
  border-radius: 8rpx;
}
EOF

cat > pages/index/index.js << 'EOF'
Page({
  data: {
    count: 0
  },

  onLoad() {
    console.log('首页加载');
  },

  handleTap() {
    this.setData({
      count: this.data.count + 1
    });
    wx.showToast({
      title: `点击了 ${this.data.count + 1} 次`,
      icon: 'success'
    });
  }
});
EOF

cat > pages/index/index.json << 'EOF'
{
  "navigationBarTitleText": "首页",
  "enablePullDownRefresh": false
}
EOF

print_success "创建首页"

# 个人中心页
cat > pages/profile/profile.wxml << 'EOF'
<view class="container">
  <view class="user-card">
    <image class="avatar" src="/images/default-avatar.png" mode="aspectFill"></image>
    <text class="nickname">微信用户</text>
  </view>

  <view class="menu-list">
    <view class="menu-item">
      <text class="menu-label">我的订单</text>
      <text class="menu-arrow">›</text>
    </view>
    <view class="menu-item">
      <text class="menu-label">设置</text>
      <text class="menu-arrow">›</text>
    </view>
  </view>
</view>
EOF

cat > pages/profile/profile.wxss << 'EOF'
.container {
  min-height: 100vh;
  background-color: #F8F8F8;
}

.user-card {
  background-color: #fff;
  padding: 80rpx 40rpx;
  text-align: center;
  margin-bottom: 20rpx;
}

.avatar {
  width: 120rpx;
  height: 120rpx;
  border-radius: 50%;
  margin-bottom: 20rpx;
}

.nickname {
  display: block;
  font-size: 32rpx;
  font-weight: bold;
  color: #000;
}

.menu-list {
  background-color: #fff;
}

.menu-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 30rpx 40rpx;
  border-bottom: 1rpx solid #E5E5E5;
}

.menu-item:last-child {
  border-bottom: none;
}

.menu-label {
  font-size: 28rpx;
  color: #333;
}

.menu-arrow {
  font-size: 40rpx;
  color: #999;
}
EOF

cat > pages/profile/profile.js << 'EOF'
Page({
  data: {},

  onLoad() {
    console.log('个人中心加载');
  }
});
EOF

cat > pages/profile/profile.json << 'EOF'
{
  "navigationBarTitleText": "个人中心",
  "enablePullDownRefresh": false
}
EOF

print_success "创建个人中心页"

# 创建工具函数
cat > utils/util.js << 'EOF'
const formatTime = date => {
  const year = date.getFullYear()
  const month = date.getMonth() + 1
  const day = date.getDate()
  const hour = date.getHours()
  const minute = date.getMinutes()
  const second = date.getSeconds()

  return `${[year, month, day].map(formatNumber).join('/')} ${[hour, minute, second].map(formatNumber).join(':')}`
}

const formatNumber = n => {
  n = n.toString()
  return n[1] ? n : `0${n}`
}

module.exports = {
  formatTime
}
EOF
print_success "创建工具函数"

# 创建默认头像
cat > images/default-avatar.png << 'EOF'
iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==
EOF

# 创建 README
cat > README.md << EOF
# $PROJECT_NAME

微信小程序项目

## 开发

1. 打开微信开发者工具
2. 导入项目目录
3. 开始开发

## 目录结构

\`\`\`
├── pages/           # 页面
├── components/      # 组件
├── utils/           # 工具函数
├── images/          # 图片资源
├── styles/          # 样式文件
├── app.js           # 小程序入口
├── app.json         # 全局配置
└── app.wxss         # 全局样式
\`\`\`

## 注意事项

- 修改 project.config.json 中的 appid
- 配置服务器域名（小程序后台）
- 遵循小程序开发规范

## 参考文档

- [微信小程序官方文档](https://developers.weixin.qq.com/miniprogram/dev/framework/)
EOF

print_success "创建 README"

echo ""
print_success "项目创建完成！"
echo ""
print_info "下一步："
echo "  1. cd $PROJECT_NAME"
echo "  2. 用微信开发者工具打开项目"
echo "  3. 开始开发"
echo ""
print_info "提示：记得修改 project.config.json 中的 appid"
