# XESV5 招牌网页 - GitHub Pages 部署操作指南

## 📋 当前状态

✅ 项目文件检查完成
✅ Git 仓库初始化完成
✅ .gitignore 文件已配置
✅ 所有文件已提交到 Git
✅ Git 全局配置已读取（用户名：12365499999，邮箱：1458208459@qq.com）

## 🚀 下一步操作

由于 GitHub CLI 未安装，请按照以下步骤手动创建 GitHub 仓库并推送代码：

---

## 第一步：创建 GitHub 仓库

### 方法一：使用 GitHub 网页界面（推荐）

1. **登录 GitHub**
   - 访问：https://github.com/
   - 使用您的账号登录（12365499999 / 1458208459@qq.com）

2. **创建新仓库**
   - 点击右上角的 "+" 按钮
   - 选择 "New repository"
   - 仓库名称：`xesv5-landing-page`
   - 描述：`XESV5 学生表现仪表板招牌网页 - 现代化、专业的教育数据分析平台`
   - 可见性：选择 **Public**（公开）
   - 不要初始化 README、.gitignore 或 license（我们已经有这些文件）
   - 点击 "Create repository"

3. **获取仓库 URL**
   - 创建后，GitHub 会显示仓库地址
   - 格式：`https://github.com/12365499999/xesv5-landing-page`

---

## 第二步：推送代码到 GitHub

### 使用 Git 命令行

1. **添加远程仓库**
   ```bash
   cd "d:\桌面\获取数据3-英文提示词\xesv5-landing-page"
   git remote add origin https://github.com/12365499999/xesv5-landing-page.git
   ```

2. **推送到 GitHub**
   ```bash
   git branch -M main
   git push -u origin main
   ```

3. **输入 GitHub 凭据**
   - 用户名：`12365499999`
   - 密码：您的 GitHub 密码或 Personal Access Token

   **注意**：如果启用了两步验证，可能需要使用 Personal Access Token 而不是密码。

### 创建 Personal Access Token（如果需要）

1. **访问 GitHub 设置**
   - 点击右上角头像
   - 选择 "Settings"
   - 左侧菜单选择 "Developer settings"
   - 选择 "Personal access tokens"
   - 点击 "Generate new token (classic)"

2. **配置 Token**
   - Note: 输入 `xesv5-landing-page`
   - Expiration: 选择 `No expiration` 或合适的过期时间
   - 勾选 `repo`（完整的仓库访问权限）
   - 点击 "Generate token"

3. **复制 Token**
   - Token 生成后会显示一次
   - 立即复制并保存（只显示一次！）

4. **使用 Token 推送**
   ```bash
   git push -u origin main
   # 输入用户名：12365499999
   # 输入密码：粘贴刚才复制的 Token
   ```

---

## 第三步：配置 GitHub Pages

### 启用 GitHub Pages

1. **访问仓库设置**
   - 打开：https://github.com/12365499999/xesv5-landing-page/settings/pages

2. **配置 Pages 设置**
   - Source（源）：选择 "Deploy from a branch"
   - Branch: 选择 `main`
   - Folder: 选择 `/ (root)`
   - 点击 "Save"

3. **等待部署**
   - GitHub 会自动构建和部署
   - 通常需要 1-3 分钟
   - 查看部署状态

4. **获取访问 URL**
   - 部署成功后，GitHub 会显示访问 URL：
   ```
   https://12365499999.github.io/xesv5-landing-page/
   ```

---

## 第四步：验证部署

### 检查部署状态

1. **访问 GitHub Pages URL**
   - 打开：https://12365499999.github.io/xesv5-landing-page/
   - 应该能看到完整的网页

2. **检查页面功能**
   - [ ] 导航栏正常工作
   - [ ] 所有链接都能正常跳转
   - [ ] 响应式设计正常（调整浏览器窗口大小）
   - [ ] 动画效果流畅
   - [ ] 数据可视化图表正常显示

3. **检查移动端**
   - 在手机浏览器中访问
   - 确认响应式布局正常

---

## 📝 完整命令汇总

### 如果使用 HTTPS（推荐）

```bash
# 进入项目目录
cd "d:\桌面\获取数据3-英文提示词\xesv5-landing-page"

# 添加远程仓库
git remote add origin https://github.com/12365499999/xesv5-landing-page.git

# 确保分支名是 main
git branch -M main

# 推送到 GitHub
git push -u origin main
```

### 如果使用 SSH

```bash
# 添加远程仓库（SSH）
git remote set-url origin git@github.com:12365499999/xesv5-landing-page.git

# 推送到 GitHub
git push -u origin main
```

---

## ⚠️ 常见问题

### Q1: 推送时提示 "Authentication failed"

**解决方案**：
- 检查用户名和密码是否正确
- 如果启用了两步验证，使用 Personal Access Token
- 确保 Token 有 `repo` 权限

### Q2: 推送时提示 "remote: Repository not found"

**解决方案**：
- 确认仓库名称是否正确（xesv5-landing-page）
- 确认用户名是否正确（12365499999）
- 确认仓库是否已创建

### Q3: GitHub Pages 显示 404

**解决方案**：
- 检查 Pages 设置中的 Branch 是否为 main
- 检查 Folder 是否为 / (root)
- 等待几分钟让部署完成
- 检查构建日志是否有错误

### Q4: 网页样式丢失

**解决方案**：
- 检查 `dist/` 目录是否包含所有资源文件
- 检查 `vite.config.ts` 中的 base 路径配置
- 清除浏览器缓存并刷新

---

## 🎯 部署成功后

### 访问您的网站

```
https://12365499999.github.io/xesv5-landing-page/
```

### 分享链接

- 将上述 URL 分享给其他人
- 其他人点击链接即可在线参观您的网页

### 后续更新

```bash
# 修改代码后
git add .
git commit -m "描述您的更改"
git push
```

GitHub Pages 会自动重新部署，通常 1-3 分钟后生效。

---

## 📞 技术支持

如果遇到问题，请联系：
- 邮箱: 1458208459@qq.com
- 电话: 17891041748

---

## ✅ 检查清单

部署完成后，请检查以下项目：

- [ ] GitHub 仓库已创建
- [ ] 代码已成功推送到 GitHub
- [ ] GitHub Pages 已启用
- [ ] 网页可以正常访问
- [ ] 所有功能正常工作
- [ ] 响应式设计正常
- [ ] 移动端显示正常
- [ ] 分享链接给其他人

---

**祝您部署成功！🎉**