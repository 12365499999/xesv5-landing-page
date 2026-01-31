# XESV5 学生表现仪表板 - 部署检查清单

## 部署前检查

### 代码检查
- [ ] 所有组件都已正确实现
- [ ] TypeScript 类型检查通过
- [ ] ESLint 检查通过
- [ ] 没有控制台错误或警告
- [ ] 所有链接都能正常工作

### 功能检查
- [ ] 导航栏在所有设备上正常工作
- [ ] 响应式设计在桌面、平板、移动端都正常
- [ ] 所有动画效果流畅
- [ ] 数据可视化图表正常显示
- [ ] 所有按钮和交互元素都有适当的反馈
- [ ] 表单验证正常工作

### 性能检查
- [ ] 页面加载时间 < 3 秒
- [ ] Lighthouse 性能评分 > 90
- [ ] 图片已优化
- [ ] 代码分割正常工作
- [ ] 没有内存泄漏

### SEO 检查
- [ ] 所有页面都有适当的 meta 标签
- [ ] robots.txt 配置正确
- [ ] sitemap.xml 配置正确
- [ ] 结构化数据正确
- [ ] 语义化 HTML 标签使用正确

### 兼容性检查
- [ ] Chrome 浏览器测试通过
- [ ] Firefox 浏览器测试通过
- [ ] Safari 浏览器测试通过
- [ ] Edge 浏览器测试通过
- [ ] 移动端浏览器测试通过

### 安全检查
- [ ] 没有敏感信息泄露
- [ ] HTTPS 配置正确
- [ ] CSP 策略配置正确
- [ ] 输入验证正常工作

## 部署步骤

### 1. 准备工作
```bash
# 克隆或拉取最新代码
git pull origin main

# 安装依赖
npm install

# 运行测试
npm run build
```

### 2. 构建生产版本
```bash
# 构建生产版本
npm run build

# 预览生产版本
npm run preview
```

### 3. 部署到 Vercel
```bash
# 安装 Vercel CLI
npm install -g vercel

# 部署
vercel --prod
```

### 4. 部署到 Netlify
```bash
# 安装 Netlify CLI
npm install -g netlify-cli

# 部署
netlify deploy --prod --dir=dist
```

### 5. 部署到静态服务器
```bash
# 上传 dist/ 目录到服务器
scp -r dist/* user@server:/path/to/website/

# 或者使用 rsync
rsync -avz dist/ user@server:/path/to/website/
```

## 部署后检查

### 功能验证
- [ ] 网站可以正常访问
- [ ] 所有页面都能正常加载
- [ ] 所有功能都能正常工作
- [ ] 没有控制台错误

### 性能验证
- [ ] 页面加载速度正常
- [ ] Lighthouse 性能评分正常
- [ ] 没有性能问题

### SEO 验证
- [ ] robots.txt 可以访问
- [ ] sitemap.xml 可以访问
- [ ] 搜索引擎可以正常抓取

### 监控设置
- [ ] 设置错误监控（如 Sentry）
- [ ] 设置性能监控（如 Google Analytics）
- [ ] 设置日志监控
- [ ] 设置告警通知

## 回滚计划

如果部署出现问题，执行以下回滚步骤：

1. 立即停止新版本
2. 恢复到上一个稳定版本
3. 检查问题原因
4. 修复问题后重新部署

## 联系信息

- 技术支持: 1458208459@qq.com
- 电话: 17891041748

## 备注

- 部署前请确保备份当前版本
- 建议在非高峰时段进行部署
- 部署后请进行充分测试
- 保留部署日志以便问题排查