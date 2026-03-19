# 部署指南

## GitHub 仓库信息

- **仓库地址**: https://github.com/GladysBentham/zw04baseminiapp
- **仓库所有者**: GladysBentham
- **仓库名称**: zw04baseminiapp

## 部署到 Vercel

### 方法 1: 通过 Vercel 网站部署（推荐）

1. 访问 [Vercel](https://vercel.com)
2. 使用 GitHub 账号登录
3. 点击 "Add New Project"
4. 选择 "Import Git Repository"
5. 找到并选择 `GladysBentham/zw04baseminiapp` 仓库
6. 配置项目：
   - **Framework Preset**: Next.js
   - **Root Directory**: ./
   - **Build Command**: `npm run build` (默认)
   - **Output Directory**: `.next` (默认)

7. 添加环境变量（如果需要）：
   - 点击 "Environment Variables"
   - 根据 `.env.example` 添加必要的环境变量

8. 点击 "Deploy" 开始部署

### 方法 2: 使用 Vercel CLI

```bash
# 安装 Vercel CLI（如果还没安装）
npm i -g vercel

# 在项目目录中运行
cd C:\Users\admin\Desktop\zw04baseminiapp
vercel

# 按照提示操作：
# - 登录 Vercel 账号
# - 链接到现有项目或创建新项目
# - 确认项目设置
```

### 环境变量配置

根据项目需要，在 Vercel 中配置以下环境变量：

```
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_project_id
NEXT_PUBLIC_CONTRACT_ADDRESS=0xb38c1d27f15d79684d58c4082784a14d3fd84189
```

## 部署后验证

1. 访问 Vercel 提供的部署 URL
2. 连接钱包（确保在 Base 网络）
3. 测试猜数字功能：
   - 输入 1-10 之间的数字
   - 确认支付 0.01 ETH
   - 查看交易是否成功提交

## 重要提醒

✅ **修复内容**：
- 合约 ABI 已更新为正确的 `guessNumber` 函数
- 添加了 0.01 ETH 的支付金额
- 数字验证范围限制为 1-10
- 游戏信息卡片显示正确的奖励金额

✅ **合约信息**：
- 合约地址: `0xb38c1d27f15d79684d58c4082784a14d3fd84189`
- 网络: Base Mainnet
- 每次猜测费用: 0.01 ETH
- 猜对奖励: 0.01 ETH

## 故障排除

如果部署失败，请检查：

1. **构建错误**: 查看 Vercel 构建日志
2. **环境变量**: 确保所有必需的环境变量已配置
3. **依赖问题**: 确保 `package.json` 中的依赖版本正确
4. **Node 版本**: Vercel 默认使用 Node 18.x，确保兼容

## 联系支持

如有问题，请查看：
- [Vercel 文档](https://vercel.com/docs)
- [Next.js 文档](https://nextjs.org/docs)
- 项目中的 `CONTRACT_FIX_SUMMARY.md` 了解修复详情
