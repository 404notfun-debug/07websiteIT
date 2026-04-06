# 部署指南

## 1. 创建GitHub仓库

1. 登录GitHub账户
2. 点击右上角的"+"按钮，选择"New repository"
3. 输入仓库名称：`07studentwebsite_IT`
4. 选择"Public"或"Private"
5. 点击"Create repository"

## 2. 推送代码到GitHub

在本地仓库目录执行以下命令：

```bash
# 添加远程仓库
git remote add origin https://github.com/[your-username]/07studentwebsite_IT.git

# 推送代码
git push -u origin master
```

## 3. 部署到Cloudflare Pages

1. 登录Cloudflare账户
2. 选择"Pages" -> "Create a project"
3. 选择"Connect to Git"
4. 选择刚创建的GitHub仓库 `07studentwebsite_IT`
5. 配置部署设置：
   - Framework preset: `None`
   - Build command: `npm install`
   - Build output directory: `.`
6. 点击"Save and Deploy"

## 4. 配置环境变量（可选）

如果需要设置环境变量（如数据库连接等），可以在Cloudflare Pages的项目设置中添加。

## 5. 访问部署后的网站

部署完成后，Cloudflare会提供一个默认的域名，您可以通过该域名访问您的学生网站审核系统。

## 6. 自动部署

Cloudflare Pages会自动监听GitHub仓库的变化，当您推送新代码到GitHub时，会自动触发部署流程。

## 注意事项

- 确保您的服务器代码正确配置，特别是端口设置
- Cloudflare Pages默认会处理静态内容，如果需要运行Node.js服务器，您可能需要使用Cloudflare Workers或其他服务
- 对于生产环境，建议使用PM2等进程管理器来管理Node.js应用