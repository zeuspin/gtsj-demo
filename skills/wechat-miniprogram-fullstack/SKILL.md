---
name: wechat-miniprogram-fullstack
description: 微信小程序全栈开发技能 - 从前端到后端、从设计到部署的完整解决方案。当用户提到微信小程序、小程序开发、WeChat Mini Program、小程序全栈、云开发时使用此技能。
version: 1.0.0
author: 小微 (xiaowei-bot)
---

# 微信小程序全栈开发技能

> 一个技能，搞定小程序全栈开发

## 🎯 激活时机

当用户提到：
- 微信小程序、小程序开发、WeChat Mini Program
- 小程序全栈、小程序后端、云开发
- wx API、小程序框架、uni-app

## 🚀 快速决策树

### 新项目？
→ 读 `references/01-quickstart.md`
→ 运行 `scripts/init-project.sh`

### 前端开发？
→ 读 `references/02-framework.md` - WXML/WXSS/JS
→ 读 `references/04-ui-ux.md` - UI/UX 设计
→ 使用 `templates/page-template.js`

### 后端开发？
→ 读 `references/05-backend-best-practices.md`
→ 读 `references/06-api-design.md`
→ 读 `references/07-database-design.md`

### 云开发？
→ 读 `references/09-cloudbase.md`
→ 使用 `wx.cloud` API

### 认证授权？
→ 读 `references/08-auth-patterns.md`

### 测试 & 性能？
→ 读 `references/10-testing.md`
→ 读 `references/11-performance.md`

### 调试 & 部署？
→ 读 `references/12-debug-preview.md`
→ 读 `references/13-cicd.md`
→ 使用 `scripts/ci-deploy.js`

### uni-app 跨平台？
→ 读 `references/14-uni-app.md`
→ 使用 `scripts/build-uni.js`

---

## 📋 核心能力

### 前端开发（⭐⭐⭐⭐⭐ 95%）
- ✅ WXML/WXSS/JS 完整语法
- ✅ 组件化开发
- ✅ 页面路由 & 导航
- ✅ 数据绑定 & 状态管理
- ✅ UI/UX 设计规范

### 后端开发（⭐⭐⭐⭐ 85%）
- ✅ CloudBase 云函数
- ✅ 数据库设计 & 操作
- ✅ API 设计规范
- ✅ 错误处理 & 日志
- ✅ 缓存策略

### 认证授权（⭐⭐⭐⭐⭐ 90%）
- ✅ 微信登录（免登）
- ✅ JWT Token 管理
- ✅ 权限控制（RBAC）
- ✅ Session 管理

### 测试质量（⭐⭐⭐⭐ 80%）
- ✅ 单元测试
- ✅ 集成测试
- ✅ E2E 测试
- ✅ 测试金字塔

### 性能优化（⭐⭐⭐⭐ 80%）
- ✅ 加载性能优化
- ✅ 运行时优化
- ✅ Bundle 优化
- ✅ Core Web Vitals

### CI/CD（⭐⭐⭐⭐⭐ 95%）
- ✅ miniprogram-ci 自动发布
- ✅ GitHub Actions 模板
- ✅ GitLab CI 模板
- ✅ 多环境配置

---

## 🚫 不负责

- 纯 Web 前端开发（使用 web-development）
- 纯后端服务开发（使用 backend）
- 移动 App 开发（使用相关技能）

---

## 📦 文件结构

```
wechat-miniprogram-fullstack/
├── SKILL.md                    # 本文件（决策树入口）
├── README.md                   # 快速开始指南
├── references/                 # 详细文档（14个模块）
├── scripts/                    # 实用脚本
└── templates/                  # 代码模板
```

---

## 💡 使用原则

### 1. 按需加载
根据决策树选择参考文档，不要一次性加载所有。

### 2. 场景驱动
明确用户场景后再读参考文档，避免盲目行动。

### 3. 实战优先
优先使用 `scripts/` 和 `templates/` 中的现成工具。

### 4. 持续优化
根据实际项目反馈，不断优化技能内容。

---

## 🎓 学习路径

### 初学者
1. 快速开始 → `01-quickstart.md`
2. 框架基础 → `02-framework.md`
3. UI/UX 设计 → `04-ui-ux.md`
4. 调试预览 → `12-debug-preview.md`

### 进阶开发者
1. 后端开发 → `05-backend-best-practices.md`
2. API 设计 → `06-api-design.md`
3. 云开发 → `09-cloudbase.md`
4. 性能优化 → `11-performance.md`

### 全栈工程师
1. 数据库设计 → `07-database-design.md`
2. 认证授权 → `08-auth-patterns.md`
3. 测试策略 → `10-testing.md`
4. CI/CD → `13-cicd.md`

---

## 🔄 版本历史

- **v1.0.0** (2026-03-25) - 初始版本，整合 11 个技能精华

---

## 📞 反馈

遇到问题或有改进建议？欢迎反馈！

---

*Powered by 小微 (xiaowei-bot) | 微信小程序全栈工程师*
