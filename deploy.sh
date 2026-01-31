#!/bin/bash

# XESV5 Landing Page 部署脚本

echo "🚀 开始部署 XESV5 学生表现仪表板招牌网页..."

# 检查 Node.js 版本
echo "📋 检查 Node.js 版本..."
node_version=$(node -v)
echo "Node.js 版本: $node_version"

# 检查 npm 版本
echo "📋 检查 npm 版本..."
npm_version=$(npm -v)
echo "npm 版本: $npm_version"

# 安装依赖
echo "📦 安装依赖..."
npm install

# 运行类型检查
echo "🔍 运行类型检查..."
npm run build

# 检查构建是否成功
if [ $? -eq 0 ]; then
    echo "✅ 构建成功！"
    echo "📁 构建输出目录: dist/"
    echo "🎉 部署准备完成！"
    echo ""
    echo "下一步："
    echo "1. 将 dist/ 目录部署到您的服务器"
    echo "2. 或者使用 Vercel/Netlify 等平台进行部署"
else
    echo "❌ 构建失败，请检查错误信息"
    exit 1
fi