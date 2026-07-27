# Mixer — 调酒社交 App

一款将调酒文化与社交体验深度融合的跨平台移动应用。Mixer 为调酒爱好者提供从**家庭酒柜管理**到**智能配方匹配**、从**分步制作引导**到**社区互动分享**的完整体验闭环。

## 技术栈

| 层 | 选型 |
|---|------|
| 移动端 | React Native + Expo + TypeScript |
| 后端 | Node.js + NestJS + TypeScript |
| 数据库 | PostgreSQL 16 + Redis 7 |
| 搜索 | PostgreSQL pg_trgm + 中文别名映射 |
| 推荐 | 规则引擎（多维度约束匹配，非 AI 自由生成） |
| 图像识别 | 云端视觉 API（可插拔） |
| 对象存储 | 阿里云 OSS / AWS S3 + CDN |

## 项目结构

```
Mixer/
├── apps/
│   ├── mobile/          # Expo React Native 前端
│   │   ├── App.tsx       # 应用入口
│   │   ├── src/
│   │   │   ├── navigation/  # 导航（5 Tab + Stack）
│   │   │   ├── screens/     # 页面（配方/酒柜/可做/推荐/制作/记录/社区/设置）
│   │   │   ├── components/  # 组件（制作步骤/安全合规/条码扫描/配方卡片）
│   │   │   ├── hooks/       # 自定义 Hook（useAuth）
│   │   │   └── services/    # API 调用封装
│   │   └── app.json         # Expo 配置（权限/图标/启动页）
│   │
│   └── server/          # NestJS 后端
│       ├── src/
│       │   ├── auth/        # 认证（手机验证码/微信/Apple ID + JWT）
│       │   ├── user/        # 用户资料与过敏原设置
│       │   ├── recipe/      # 配方 CRUD + 搜索 + 别名解析 + 种子数据
│       │   ├── home-bar/    # 家庭酒柜 + 条码查询 + 拍照识别
│       │   ├── makeable/    # 库存-配方匹配引擎 + 购买推荐
│       │   ├── recommend/   # 约束推荐引擎（5维筛选）
│       │   ├── record/      # 跟做记录 + 分享卡生成
│       │   ├── social/      # 关注/评论/主题挑战/排行榜
│       │   └── safety/      # 安全合规（18+/过敏原/酒驾提醒）
│       ├── seed/            # 种子数据脚本
│       └── .env.example     # 环境变量模板
│
├── packages/
│   └── shared/          # 前后端共享
│       ├── src/types/       # TypeScript 接口定义（50+ 类型）
│       └── src/validators/  # 单位换算 + ABV/标准杯计算
│
├── changes/
│   └── start/           # 规格文档（proposal/specs/design/tasks/contract）
│
├── docker-compose.yml   # 本地 PostgreSQL + Redis
└── .github/workflows/   # CI 流水线
```

## 快速开始

### 前置要求

- Node.js ≥ 22
- Docker Desktop（或本地安装的 PostgreSQL 16 + Redis 7）
- Expo Go App（iOS/Android 真机测试），或 Android Studio / Xcode 模拟器

### 1. 启动数据库

```bash
# 使用 Docker（推荐）
docker compose up -d

# 验证数据库就绪
docker compose ps
```

### 2. 安装依赖

```bash
# 后端
cd apps/server && npm install

# 共享包
cd ../../packages/shared && npm install

# 前端
cd ../../apps/mobile && npm install
```

### 3. 配置环境变量

```bash
cd apps/server
cp .env.example .env
# 编辑 .env，至少修改 JWT_SECRET 为随机字符串
```

### 4. 运行种子数据

```bash
cd apps/server
npm run seed
# 写入 43 条中文别名、13 个品牌映射、3 个经典配方
```

### 5. 启动服务

```bash
# 终端 1 — 启动后端（http://localhost:3000）
cd apps/server
npm run start:dev

# 终端 2 — 启动前端
cd apps/mobile
npx expo start
# 扫描终端中的二维码或按 i（iOS 模拟器）/ a（Android 模拟器）
```

### 6. 验证

```bash
# 健康检查
curl http://localhost:3000/api/v1/health
# → {"status":"ok","service":"mixer-server","version":"0.1.0"}

# 运行测试
cd packages/shared && npm test
# → 25 tests passed
```

## 功能矩阵（MVP）

| 能力 | 说明 | 入口 |
|------|------|------|
| 🍸 配方浏览 | 搜索、筛选、详情查看 | Tab「配方」 |
| 🍾 家庭酒柜 | 搜索/扫码/拍照添加酒品，管理库存 | Tab「酒柜」 |
| ✅ 可做酒单 | 库存自动匹配 + 只差1项 + 购买推荐 | Tab「可做」 |
| ✨ 智能推荐 | 酸甜苦/酒感/度数/预算/场景 5维筛选 | Tab「推荐」 |
| 🔧 分步制作 | 步骤引导 + 计时器 + 单位换算 + 失败提醒 | 配方详情→开始制作 |
| 📋 记录分享 | 跟做评分 + 替代项 + 分享卡 + 个人档案 | Tab「档案」 |
| 👥 轻社区 | 关注 + 评论 + 主题挑战 + 复做排行榜 | （API 就绪，页面预留） |
| 🛡️ 安全合规 | 18+ 门槛 + 适量饮酒提示 + 酒驾提醒 + 过敏原 | 注册/配方/制作页 |

## 认证方式

| 方式 | 状态 | 说明 |
|------|------|------|
| 手机号验证码 | ✅ MVP | 6位验证码，内存存储（生产需对接 SMS API） |
| 微信 OAuth | ✅ Mock | 生产需配置 `WECHAT_APP_ID` / `WECHAT_APP_SECRET` |
| Apple ID | ✅ Mock | iOS 必需，生产需配置 Apple Developer 相关密钥 |

## 环境变量参考

见 `apps/server/.env.example`。关键变量：

| 变量 | 说明 | 默认值 |
|------|------|--------|
| `DB_HOST` / `DB_PORT` / `DB_DATABASE` | PostgreSQL 连接 | localhost / 5432 / mixer_dev |
| `REDIS_HOST` / `REDIS_PORT` | Redis 连接 | localhost / 6379 |
| `JWT_SECRET` | JWT 签名密钥 | **生产必须更换** |
| `JWT_ACCESS_TTL` | Access Token 有效期（秒） | 900 |
| `JWT_REFRESH_TTL` | Refresh Token 有效期（秒） | 604800 |
| `WECHAT_APP_ID` / `WECHAT_APP_SECRET` | 微信开放平台凭证 | 空 |
| `APPLE_CLIENT_ID` / `APPLE_TEAM_ID` | Apple 登录凭证 | 空 |

## 许可证

MIT
