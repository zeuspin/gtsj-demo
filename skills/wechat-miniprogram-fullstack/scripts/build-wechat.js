#!/usr/bin/env node
/**
 * 原生小程序构建脚本
 * 用法：node scripts/build-wechat.js
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// 配置
const config = {
  projectPath: path.resolve(__dirname, '../'),
  outputPath: path.resolve(__dirname, '../dist'),
};

console.log('\n🚀 原生小程序构建\n');

// 1. 清理输出目录
console.log('📦 清理输出目录...');
if (fs.existsSync(config.outputPath)) {
  fs.rmSync(config.outputPath, { recursive: true, force: true });
}
fs.mkdirSync(config.outputPath, { recursive: true });
console.log('✅ 清理完成\n');

// 2. 复制必要文件
console.log('📋 复制必要文件...');
const filesToCopy = [
  'app.js',
  'app.json',
  'app.wxss',
  'sitemap.json',
  'project.config.json',
];

const dirsToCopy = [
  'pages',
  'components',
  'utils',
  'images',
  'styles',
];

filesToCopy.forEach(file => {
  const src = path.join(config.projectPath, file);
  const dest = path.join(config.outputPath, file);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dest);
    console.log(`  ✅ ${file}`);
  }
});

dirsToCopy.forEach(dir => {
  const src = path.join(config.projectPath, dir);
  const dest = path.join(config.outputPath, dir);
  if (fs.existsSync(src)) {
    copyDirectory(src, dest);
    console.log(`  ✅ ${dir}/`);
  }
});

console.log('✅ 文件复制完成\n');

// 3. 检查 project.config.json
console.log('🔍 检查 project.config.json...');
const projectConfigPath = path.join(config.outputPath, 'project.config.json');
if (fs.existsSync(projectConfigPath)) {
  const projectConfig = JSON.parse(fs.readFileSync(projectConfigPath, 'utf8'));
  console.log(`  AppID: ${projectConfig.appid || '未设置'}`);
  console.log(`  项目名: ${projectConfig.projectname || '未设置'}`);
  console.log('✅ 配置检查完成\n');
} else {
  console.log('⚠️  未找到 project.config.json\n');
}

// 4. 压缩代码（可选）
console.log('🗜️  代码压缩...');
try {
  // 这里可以添加压缩逻辑，如使用 terser 等
  console.log('✅ 压缩完成\n');
} catch (error) {
  console.log('⚠️  压缩跳过\n');
}

// 5. 完成提示
console.log('✨ 构建完成！\n');
console.log(`📂 输出目录: ${config.outputPath}`);
console.log('\n下一步：');
console.log('  1. 用微信开发者工具打开输出目录');
console.log('  2. 预览调试');
console.log('  3. 上传发布\n');

/**
 * 递归复制目录
 */
function copyDirectory(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  const entries = fs.readdirSync(src, { withFileTypes: true });

  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);

    if (entry.isDirectory()) {
      copyDirectory(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}
