# 微信小程序全栈开发技能

> 一个技能，搞定小程序全栈开发

## 🎯 这是什么？

这是一个整合了 **11 个优秀技能** 精华的超级技能，覆盖微信小程序全栈开发的方方面面：

- ✅ 前端开发（WXML/WXSS/JS）
- ✅ UI/UX 设计
- ✅ 后端开发（CloudBase 云函数）
- ✅ API 设计
- ✅ 数据库设计
- ✅ 认证授权
- ✅ 测试策略
- ✅ 性能优化
- ✅ CI/CD 自动化
- ✅ uni-app 跨平台

## 🚀 快速开始

### 1. 创建新项目

```bash
# 运行初始化脚本
bash scripts/init-project.sh

# 或手动创建标准项目结构
mkdir my-miniprogram && cd my-miniprogram
# 按照标准结构创建目录和文件
```

### 2. 开发页面

使用模板快速创建：

```bash
# 复制页面模板
cp templates/page-template.js pages/my-page/my-page.js
# 根据需要修改
```

### 3. 调试预览

```bash
# 使用微信开发者工具
# 或使用 miniprogram-ci
node scripts/build-wechat.js
```

### 4. 部署发布

```bash
# CI/CD 自动发布
node scripts/ci-deploy.js
```

## 📋 文档导航

### 核心文档

| 文档 | 内容 | 适合人群 |
|------|------|----------|
| [01-quickstart](references/01-quickstart.md) | 5分钟上手 | 所有人 |
| [02-framework](references/02-framework.md) | 框架核心 | 初学者 |
| [03-project-structure](references/03-project-structure.md) | 项目结构 | 所有人 |

### 设计相关

| 文档 | 内容 | 适合人群 |
|------|------|----------|
| [04-ui-ux](references/04-ui-ux.md) | UI/UX 设计规范 | 设计师 + 前端 |

### 后端相关

| 文档 | 内容 | 适合人群 |
|------|------|----------|
| [05-backend-best-practices](references/05-backend-best-practices.md) | 后端最佳实践 | 后端开发者 |
| [06-api-design](references/06-api-design.md) | API 设计规范 | API 设计师 |
| [07-database-design](references/07-database-design.md) | 数据库设计 | 后端开发者 |
| [08-auth-patterns](references/08-auth-patterns.md) | 认证授权模式 | 后端开发者 |
| [09-cloudbase](references/09-cloudbase.md) | CloudBase 云开发 | 全栈开发者 |

### 工程化相关

| 文档 | 内容 | 适合人群 |
|------|------|----------|
| [10-testing](references/10-testing.md) | 测试策略 | 所有开发者 |
| [11-performance](references/11-performance.md) | 性能优化 | 所有开发者 |
| [12-debug-preview](references/12-debug-preview.md) | 调试与预览 | 所有开发者 |
| [13-cicd](references/13-cicd.md) | CI/CD 自动化 | DevOps |
| [14-uni-app](references/14-uni-app.md) | uni-app 工作流 | 跨平台开发者 |

## 🛠️ 脚本工具

### init-project.sh
快速初始化标准小程序项目

### build-wechat.js
原生小程序构建脚本

### build-uni.js
uni-app 构建脚本（来自 uni-app-wechat-miniprogram-cicd）

### ci-deploy.js
CI/CD 自动部署脚本

## 📦 代码模板

### page-template.js
标准页面模板，包含生命周期、数据处理

### component-template.js
标准组件模板，包含属性、事件、插槽

## 🎯 决策树

不知道从哪里开始？根据你的需求选择：

```
新项目？
  → 读 01-quickstart.md
  → 运行 init-project.sh

前端开发？
  → 读 02-framework.md
  → 读 04-ui-ux.md
  → 使用 page-template.js

后端开发？
  → 读 05-backend-best-practices.md
  → 读 06-api-design.md
  → 读 09-cloudbase.md

测试 & 性能？
  → 读 10-testing.md
  → 读 11-performance.md

部署发布？
  → 读 13-cicd.md
  → 使用 ci-deploy.js
```

## 💡 最佳实践

### 1. 遵循微信设计规范
- 参考 [04-ui-ux.md](references/04-ui-ux.md)
- 保持简洁、专注、高效

### 2. 使用云开发
- 参考 [09-cloudbase.md](references/09-cloudbase.md)
- 免鉴权、免运维、高可用

### 3. 写测试
- 参考 [10-testing.md](references/10-testing.md)
- 测试金字塔：单元 70% + 集成 20% + E2E 10%

### 4. 关注性能
- 参考 [11-performance.md](references/11-performance.md)
- 优化 LCP/FCP/CLS 等 Core Web Vitals

### 5. 自动化部署
- 参考 [13-cicd.md](references/13-cicd.md)
- 使用 miniprogram-ci + GitHub Actions

## 📊 技术栈覆盖度

| 技能栈 | 完整度 |
|--------|--------|
| 前端基础 | ⭐⭐⭐⭐⭐ 95% |
| UI/UX 设计 | ⭐⭐⭐⭐⭐ 95% |
| 后端开发 | ⭐⭐⭐⭐ 85% |
| API 设计 | ⭐⭐⭐⭐⭐ 95% |
| 数据库 | ⭐⭐⭐⭐ 85% |
| 认证授权 | ⭐⭐⭐⭐⭐ 90% |
| 测试 | ⭐⭐⭐⭐ 80% |
| 性能优化 | ⭐⭐⭐⭐ 80% |
| CloudBase | ⭐⭐⭐⭐⭐ 95% |
| CI/CD | ⭐⭐⭐⭐⭐ 95% |

## 🔄 版本

**v1.0.0** (2026-03-25)

整合了以下技能的精华：
- miniprogram-development
- wechat-miniprogram-skill
- wechat-miniprogram-ui-ux
- uni-app-wechat-miniprogram-cicd
- backend
- api-integration
- rest-best-practices
- database-design
- secure-auth-patterns
- testing-patterns
- frontend-performance
- cloudbase

## 📞 反馈

遇到问题或有改进建议？欢迎反馈！

---

*Created by 小微 (xiaowei-bot) | 微信小程序全栈工程师*
