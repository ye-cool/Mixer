# Tasks: 调酒社交 App (Mixer)

## File Structure

### Batch 1: 项目脚手架与基础设施
| 文件 | 职责 |
|------|------|
| `apps/mobile/` (Create) | Expo React Native 项目根目录 |
| `apps/mobile/app.json` (Create) | Expo 应用配置（名称、图标、权限声明） |
| `apps/mobile/App.tsx` (Create) | 应用入口组件，导航容器挂载 |
| `apps/mobile/package.json` (Create) | 前端依赖声明 |
| `apps/mobile/tsconfig.json` (Create) | TypeScript 编译配置 |
| `apps/server/` (Create) | NestJS 后端项目根目录 |
| `apps/server/package.json` (Create) | 后端依赖声明 |
| `apps/server/tsconfig.json` (Create) | TypeScript 编译配置 |
| `apps/server/src/main.ts` (Create) | NestJS 应用入口，监听端口 |
| `apps/server/src/app.module.ts` (Create) | 根模块，注册各能力模块 |
| `packages/shared/` (Create) | 前后端共享类型与校验 |
| `packages/shared/src/types/` (Create) | 共享类型定义（User, Recipe, Ingredient 等） |
| `packages/shared/src/validators/` (Create) | 共享校验逻辑（ABV 计算、单位换算） |
| `docker-compose.yml` (Create) | 本地开发环境编排（PostgreSQL + Redis） |
| `.github/workflows/ci.yml` (Create) | CI 流水线（lint、test、build） |

### Batch 2: 用户认证系统
| 文件 | 职责 |
|------|------|
| `apps/server/src/auth/auth.module.ts` (Create) | 认证模块定义 |
| `apps/server/src/auth/auth.controller.ts` (Create) | 认证 API 端点（注册/登录/刷新） |
| `apps/server/src/auth/auth.service.ts` (Create) | 认证业务逻辑（验证码、OAuth、JWT） |
| `apps/server/src/auth/dto/` (Create) | 认证请求/响应 DTO |
| `apps/server/src/auth/guards/jwt.guard.ts` (Create) | JWT 守卫，保护需认证路由 |
| `apps/server/src/user/user.module.ts` (Create) | 用户模块定义 |
| `apps/server/src/user/user.entity.ts` (Create) | User TypeORM 实体 |
| `apps/server/src/user/user.service.ts` (Create) | 用户资料 CRUD 服务 |
| `apps/server/src/user/user.controller.ts` (Create) | 用户资料 API 端点 |
| `apps/server/migrations/001_create_users.sql` (Create) | 用户表迁移 |
| `apps/mobile/src/screens/Auth/` (Create) | 登录/注册页面组件 |
| `apps/mobile/src/hooks/useAuth.ts` (Create) | 认证状态管理 Hook |
| `apps/mobile/src/services/authApi.ts` (Create) | 认证 API 调用封装 |

### Batch 3: 配方数据模型与基础 CRUD
| 文件 | 职责 |
|------|------|
| `apps/server/src/recipe/recipe.module.ts` (Create) | 配方模块定义 |
| `apps/server/src/recipe/recipe.entity.ts` (Create) | Recipe TypeORM 实体 |
| `apps/server/src/recipe/ingredient.entity.ts` (Create) | Ingredient TypeORM 实体 |
| `apps/server/src/recipe/recipe.controller.ts` (Create) | 配方 CRUD + 搜索 API |
| `apps/server/src/recipe/recipe.service.ts` (Create) | 配方业务逻辑（CRUD、搜索、筛选） |
| `apps/server/src/recipe/alias.entity.ts` (Create) | 中文别名映射实体 |
| `apps/server/src/recipe/brand.entity.ts` (Create) | 品牌映射实体 |
| `apps/server/src/recipe/recipe-search.service.ts` (Create) | 全文搜索与别名解析 |
| `apps/server/migrations/002_create_recipes.sql` (Create) | 配方及配料表迁移 |
| `apps/server/migrations/003_create_aliases.sql` (Create) | 别名与品牌映射表迁移 |
| `apps/server/seed/seed-aliases.ts` (Create) | 初始别名数据种子脚本 |
| `apps/server/seed/seed-recipes.ts` (Create) | 初始配方数据种子脚本 |
| `apps/mobile/src/screens/Recipe/RecipeListScreen.tsx` (Create) | 配方列表页 |
| `apps/mobile/src/screens/Recipe/RecipeDetailScreen.tsx` (Create) | 配方详情页 |
| `apps/mobile/src/services/recipeApi.ts` (Create) | 配方 API 调用封装 |

### Batch 4: 家庭酒柜
| 文件 | 职责 |
|------|------|
| `apps/server/src/home-bar/home-bar.module.ts` (Create) | 酒柜模块定义 |
| `apps/server/src/home-bar/home-bar.entity.ts` (Create) | 酒柜库存实体（用户-配料关联） |
| `apps/server/src/home-bar/home-bar.controller.ts` (Create) | 酒柜 CRUD API |
| `apps/server/src/home-bar/home-bar.service.ts` (Create) | 酒柜业务逻辑（添加、删除、标记、匹配） |
| `apps/server/src/home-bar/barcode.service.ts` (Create) | 条码查询与匹配服务 |
| `apps/server/src/home-bar/image-recognition.service.ts` (Create) | 拍照识别服务（云端 API 调用 + 缓存） |
| `apps/server/migrations/004_create_home_bar.sql` (Create) | 酒柜表迁移 |
| `apps/mobile/src/screens/HomeBar/HomeBarScreen.tsx` (Create) | 酒柜主页 |
| `apps/mobile/src/screens/HomeBar/AddItemScreen.tsx` (Create) | 添加酒品页（搜索/扫码/拍照入口） |
| `apps/mobile/src/components/BarcodeScanner.tsx` (Create) | 条形码扫描组件 |
| `apps/mobile/src/components/PhotoRecognizer.tsx` (Create) | 拍照识别组件 |
| `apps/mobile/src/services/homeBarApi.ts` (Create) | 酒柜 API 调用封装 |

### Batch 5: 可做酒单 + 受约束推荐
| 文件 | 职责 |
|------|------|
| `apps/server/src/makeable/makeable.module.ts` (Create) | 可做酒单模块定义 |
| `apps/server/src/makeable/makeable.service.ts` (Create) | 库存-配方匹配引擎 |
| `apps/server/src/makeable/makeable.controller.ts` (Create) | 可做酒单 API |
| `apps/server/src/recommend/recommend.module.ts` (Create) | 推荐模块定义 |
| `apps/server/src/recommend/recommend.service.ts` (Create) | 约束推荐引擎（规则匹配 + 排序） |
| `apps/server/src/recommend/recommend.controller.ts` (Create) | 推荐 API |
| `apps/server/src/recommend/recommend-rule.engine.ts` (Create) | 规则引擎核心（维度匹配器） |
| `apps/mobile/src/screens/Makeable/MakeableScreen.tsx` (Create) | 可做酒单页 |
| `apps/mobile/src/screens/Recommend/RecommendScreen.tsx` (Create) | 推荐页（多维筛选面板） |
| `apps/mobile/src/components/FilterPanel.tsx` (Create) | 筛选面板组件（酸甜苦/酒感/度数/预算/场景） |

### Batch 6: 分步制作
| 文件 | 职责 |
|------|------|
| `apps/mobile/src/screens/Making/MakingScreen.tsx` (Create) | 分步制作主页面 |
| `apps/mobile/src/components/Making/StepCard.tsx` (Create) | 单步制作卡片（图文+操作） |
| `apps/mobile/src/components/Making/UnitConverter.tsx` (Create) | 单位换算切换组件 |
| `apps/mobile/src/components/Making/TimerButton.tsx` (Create) | 内置计时器组件 |
| `apps/mobile/src/components/Making/SubstitutionTip.tsx` (Create) | 器具替代提示组件 |
| `apps/mobile/src/components/Making/FailureWarning.tsx` (Create) | 失败提醒组件 |
| `apps/mobile/src/components/Making/AbvDisplay.tsx` (Create) | ABV 与标准杯展示组件 |
| `packages/shared/src/validators/abv-calculator.ts` (Create) | ABV 与标准杯计算逻辑 |
| `packages/shared/src/validators/unit-converter.ts` (Create) | 单位换算核心逻辑 |
| `apps/server/src/recipe/step.entity.ts` (Create) | 制作步骤实体（含计时、替代、失败点） |
| `apps/server/migrations/005_create_steps.sql` (Create) | 制作步骤表迁移 |

### Batch 7: 记录与分享
| 文件 | 职责 |
|------|------|
| `apps/server/src/record/record.module.ts` (Create) | 记录模块定义 |
| `apps/server/src/record/record.entity.ts` (Create) | 跟做记录实体 |
| `apps/server/src/record/record.controller.ts` (Create) | 记录 CRUD API |
| `apps/server/src/record/record.service.ts` (Create) | 记录业务逻辑（跟做、评分、替代项） |
| `apps/server/src/record/photo.service.ts` (Create) | 实拍上传与存储服务 |
| `apps/server/src/record/share-card.service.ts` (Create) | 分享卡图片生成服务 |
| `apps/server/migrations/006_create_records.sql` (Create) | 记录表迁移 |
| `apps/mobile/src/screens/Record/MakeRecordScreen.tsx` (Create) | 跟做记录页（评分/替代/拍照） |
| `apps/mobile/src/screens/Profile/ArchiveScreen.tsx` (Create) | 个人「喝过/做过」档案页 |
| `apps/mobile/src/components/ShareCard.tsx` (Create) | 分享卡生成与预览组件 |
| `apps/mobile/src/services/recordApi.ts` (Create) | 记录 API 调用封装 |

### Batch 8: 轻社区
| 文件 | 职责 |
|------|------|
| `apps/server/src/social/social.module.ts` (Create) | 社交模块定义 |
| `apps/server/src/social/follow.entity.ts` (Create) | 关注关系实体 |
| `apps/server/src/social/follow.service.ts` (Create) | 关注/取关业务逻辑 |
| `apps/server/src/social/feed.service.ts` (Create) | 动态流聚合服务 |
| `apps/server/src/social/feed.controller.ts` (Create) | 首页动态流 API |
| `apps/server/src/social/comment.entity.ts` (Create) | 评论实体（含图片字段） |
| `apps/server/src/social/comment.service.ts` (Create) | 评论业务逻辑（发布/回复/举报） |
| `apps/server/src/social/challenge.entity.ts` (Create) | 主题挑战实体 |
| `apps/server/src/social/challenge.service.ts` (Create) | 挑战业务（发布/参与/排行） |
| `apps/server/src/social/leaderboard.service.ts` (Create) | 复做排行计算服务 |
| `apps/server/migrations/007_create_social.sql` (Create) | 社交表迁移 |
| `apps/mobile/src/screens/Community/FeedScreen.tsx` (Create) | 首页动态流 |
| `apps/mobile/src/screens/Community/ChallengeScreen.tsx` (Create) | 主题挑战页 |
| `apps/mobile/src/components/CommentSection.tsx` (Create) | 评论区组件（文字+图片+替代问答） |
| `apps/mobile/src/components/CreatorBadge.tsx` (Create) | 专业创作者标识组件 |

### Batch 9: 安全合规集成
| 文件 | 职责 |
|------|------|
| `apps/server/src/safety/safety.module.ts` (Create) | 安全合规模块定义 |
| `apps/server/src/safety/safety.service.ts` (Create) | 安全提示生成与过敏原匹配 |
| `apps/server/src/safety/allergen.entity.ts` (Create) | 过敏原实体（配方关联） |
| `apps/mobile/src/components/Safety/AgeGate.tsx` (Create) | 18+ 年龄验证拦截组件 |
| `apps/mobile/src/components/Safety/AlcoholWarning.tsx` (Create) | 适量饮酒提示横幅 |
| `apps/mobile/src/components/Safety/DuiReminder.tsx` (Create) | 酒驾提醒弹窗 |
| `apps/mobile/src/components/Safety/HealthWarning.tsx` (Create) | 孕期/用药警示入口 |
| `apps/mobile/src/components/Safety/AllergenBadge.tsx` (Create) | 过敏原标识组件 |
| `apps/mobile/src/components/Safety/NonAlcoholicSwitch.tsx` (Create) | 无酒精替代切换组件 |
| `apps/mobile/src/screens/Settings/AllergenSettingsScreen.tsx` (Create) | 过敏原设置页 |

---

## Interfaces

### 跨 Batch 接口契约

#### IAuthContext
```typescript
// Produced by: Batch 2
// Consumed by: Batches 4-9
interface IAuthContext {
  user: { id: string; nickname: string; avatarUrl: string | null; birthDate: string };
  accessToken: string;
  isAuthenticated: boolean;
}
```

#### IRecipeSummary
```typescript
// Produced by: Batch 3
// Consumed by: Batches 5, 6, 7, 8
interface IRecipeSummary {
  id: string;
  name: string;
  imageUrl: string;
  difficulty: 'easy' | 'medium' | 'hard';
  abv: number;
  standardDrinks: number;
  makeCount: number;
  avgRating: number;
  allergens: string[];
}
```

#### IHomeBarInventory
```typescript
// Produced by: Batch 4
// Consumed by: Batch 5
interface IHomeBarInventory {
  userId: string;
  items: Array<{
    ingredientId: string;
    name: string;
    category: 'base_spirit' | 'liqueur' | 'mixer' | 'garnish' | 'other';
    status: 'available' | 'used_up';
    addedAt: string;
  }>;
}
```

#### IMatchResult
```typescript
// Produced by: Batch 5
// Consumed by: Batch 6 (链接到制作)
interface IMatchResult {
  recipeId: string;
  matchStatus: 'full' | 'missing_one' | 'missing_multi';
  missingItems: Array<{ ingredientId: string; name: string; category: string }>;
  unlockCount: number; // 购买后可解锁配方数
}
```

#### IMakingContext
```typescript
// Produced by: Batch 6
// Consumed by: Batch 7
interface IMakingContext {
  recipeId: string;
  currentStep: number;
  totalSteps: number;
  unitSystem: 'metric' | 'imperial';
  substitutions: Record<string, string>; // ingredientId -> substituteName
  adjustments: Record<string, number>; // ingredientId -> adjustedVolumeMl
}
```

#### IMakeRecord
```typescript
// Produced by: Batch 7
// Consumed by: Batch 8 (社区动态)
interface IMakeRecord {
  id: string;
  userId: string;
  recipeId: string;
  rating: number; // 1-5
  photos: string[];
  substitutions: Array<{ original: string; used: string }>;
  notes: string;
  isPublic: boolean;
  createdAt: string;
}
```

---

## Tasks

### Batch 1: 项目脚手架与基础设施
**依赖**: 无
**产出**: 可运行的空项目骨架，前后端能启动，数据库可连接


- [x] Task 1.1: 初始化 Expo 移动端项目
- **路径**: `apps/mobile/`
- **TDD 阶段**:
  1. Red: 无需测试（项目初始化）
  2. Green: 执行 `npx create-expo-app@latest mobile --template blank-typescript`，配置 `app.json`（名称"Mixer"、图标、相机/相册权限声明）
  3. Refactor: 清理模板代码，保留 `App.tsx` 入口
  4. Verify: `npx expo start` 启动成功，模拟器中显示空白 App
  5. Document: 在 `apps/mobile/README.md` 记录启动命令与环境要求
- **接口**: 无


- [x] Task 1.2: 初始化 NestJS 后端项目
- **路径**: `apps/server/`
- **TDD 阶段**:
  1. Red: 无需测试（项目初始化）
  2. Green: 执行 `npx @nestjs/cli new server --package-manager npm --strict`，配置端口 3000
  3. Refactor: 移除默认 `app.service.ts` 和 `app.controller.spec.ts` 示例代码
  4. Verify: `npm run start:dev` 启动成功，`curl localhost:3000` 返回 404（无路由）
  5. Document: 在 `apps/server/README.md` 记录启动命令
- **接口**: 无


- [x] Task 1.3: 创建共享类型包
- **路径**: `packages/shared/`
- **TDD 阶段**:
  1. Red: 编写测试用例 `packages/shared/src/__tests__/types.test.ts`，验证类型导出的存在性
  2. Green: 创建 `packages/shared/package.json`（name: `@mixer/shared`）、`tsconfig.json`、`src/index.ts` 桶导出文件，初始导出空对象
  3. Refactor: 无
  4. Verify: `npm test` 通过；`npm link` 后后端可 `import` 该包
  5. Document: 在 `packages/shared/README.md` 说明共享包用途
- **接口**: 无


- [x] Task 1.4: 编写本地开发 Docker Compose
- **路径**: `docker-compose.yml`
- **TDD 阶段**:
  1. Red: 编写 shell 脚本 `scripts/test-compose.sh`，检查 PostgreSQL 和 Redis 容器是否可连接
  2. Green: 编写 `docker-compose.yml`，定义 PostgreSQL 16 (端口 5432, 数据库 `mixer_dev`) 和 Redis 7 (端口 6379)
  3. Refactor: 添加健康检查与数据卷持久化配置
  4. Verify: `docker compose up -d && ./scripts/test-compose.sh` 全部通过
  5. Document: 在项目根 `README.md` 添加本地环境启动说明
- **接口**: 无


- [x] Task 1.5: 配置 CI 流水线
- **路径**: `.github/workflows/ci.yml`
- **TDD 阶段**:
  1. Red: 推送一个含 lint 错误的提交，验证 CI 是否拦截
  2. Green: 编写 CI 配置，包含 checkout → install → lint → test → build 阶段
  3. Refactor: 添加缓存策略加速后续运行
  4. Verify: PR 触发 CI，lint/test/build 全部通过
  5. Document: 在 CI 文件中添加注释说明各阶段用途
- **接口**: 无


- [x] Task 1.6: 配置后端数据库连接与迁移框架
- **路径**: `apps/server/src/config/database.config.ts`, `apps/server/src/config/typeorm.config.ts`
- **TDD 阶段**:
  1. Red: 编写集成测试验证数据库连接失败时抛出明确错误
  2. Green: 安装 `@nestjs/typeorm`、`typeorm`、`pg`，配置 TypeORM 连接 PostgreSQL；创建迁移目录 `apps/server/migrations/`
  3. Refactor: 使用 `@nestjs/config` 管理环境变量（`.env` 文件）
  4. Verify: 启动后端，TypeORM 成功连接数据库，`migrations:generate` 可生成迁移文件
  5. Document: 在 `apps/server/.env.example` 提供环境变量模板
- **接口**: 无

---

### Batch 2: 用户认证系统
**依赖**: Batch 1
**产出**: 用户可注册/登录，18+ 验证生效，JWT 令牌可用


- [x] Task 2.1: 创建 User 实体与迁移
- **路径**: `apps/server/src/user/user.entity.ts`, `apps/server/migrations/001_create_users.sql`
- **TDD 阶段**:
  1. Red: 编写实体验证测试，确认必填字段（phone, birthDate）缺失时抛出错误
  2. Green: 创建 User 实体：id (UUID PK), phone (VARCHAR UNIQUE), wechatUnionId (VARCHAR NULLABLE UNIQUE), appleUserId (VARCHAR NULLABLE UNIQUE), nickname (VARCHAR), avatarUrl (VARCHAR NULLABLE), birthDate (DATE NOT NULL), createdAt, updatedAt；生成并运行迁移
  3. Refactor: 提取列定义常量为 `UserColumns` 枚举
  4. Verify: 迁移运行后 `SELECT * FROM users` 表结构符合预期；实体验证测试通过
  5. Document: 在实体文件头部注释说明字段含义
- **接口**: Produces `User` 实体类型


- [x] Task 2.2: 实现手机号验证码登录
- **路径**: `apps/server/src/auth/auth.service.ts`, `apps/server/src/auth/auth.controller.ts`, `apps/server/src/auth/dto/send-code.dto.ts`, `apps/server/src/auth/dto/login.dto.ts`
- **TDD 阶段**:
  1. Red: 编写 e2e 测试：发送验证码返回 200 + 60s 冷却；错误验证码返回 401；正确验证码返回 accessToken + refreshToken
  2. Green: 实现 `sendCode(phone)` 生成 6 位随机码存入 Redis (key: `sms:{phone}`, TTL: 300s)；`loginByPhone(phone, code)` 校验验证码，创建或查找用户，生成 JWT (access: 15min, refresh: 7d)；返回值含 isNewUser 标志
  3. Refactor: 抽取 `JwtService` 封装令牌签发与校验
  4. Verify: e2e 测试全部通过
  5. Document: 在 controller 添加 Swagger 文档注解
- **接口**: POST `/auth/send-code` { phone: string } → { cooldown: number }; POST `/auth/login/phone` { phone: string, code: string, birthDate: string } → { accessToken, refreshToken, isNewUser, user }
- **依赖**: Task 2.1


- [x] Task 2.3: 实现微信 OAuth 登录
- **路径**: `apps/server/src/auth/wechat.strategy.ts`, `apps/server/src/auth/auth.controller.ts` (扩展)
- **TDD 阶段**:
  1. Red: 编写 e2e 测试：有效微信授权码返回令牌 + 用户信息；无效授权码返回 401
  2. Green: 实现微信 OAuth 流程：通过 code 换取 access_token → 获取 unionId → 查找或创建用户 → 签发 JWT；若用户已存在（手机号注册）且首次微信登录，关联 wechatUnionId
  3. Refactor: 抽取 OAuth 公共逻辑为 `OAuthService`
  4. Verify: e2e 测试通过；使用微信测试号验证真实流程
  5. Document: 记录微信开放平台配置步骤
- **接口**: POST `/auth/login/wechat` { code: string, birthDate: string } → { accessToken, refreshToken, isNewUser, user }
- **依赖**: Task 2.1


- [x] Task 2.4: 实现 Apple ID 登录
- **路径**: `apps/server/src/auth/apple.strategy.ts`, `apps/server/src/auth/auth.controller.ts` (扩展)
- **TDD 阶段**:
  1. Red: 编写 e2e 测试：有效 Apple identityToken 返回令牌；无效 token 返回 401
  2. Green: 验证 Apple identityToken（JWT 验证 + Apple 公钥），提取 sub claim，查找或创建用户，签发 JWT
  3. Refactor: 复用 `OAuthService`
  4. Verify: e2e 测试通过
  5. Document: 记录 Apple Developer 配置步骤
- **接口**: POST `/auth/login/apple` { identityToken: string, birthDate: string } → { accessToken, refreshToken, isNewUser, user }
- **依赖**: Task 2.3


- [x] Task 2.5: 实现 18+ 年龄验证
- **路径**: `apps/server/src/auth/age-validator.ts`, `apps/server/src/auth/auth.service.ts` (扩展)
- **TDD 阶段**:
  1. Red: 编写单元测试：birthDate 距今天数 < 18*365 抛出 UnderageError；≥ 18*365 通过；边界日期（闰年）处理正确
  2. Green: 实现 `validateAge(birthDate: string): void`，计算年龄 = (today - birthDate) / 365.25，< 18 抛出 `ForbiddenException('本应用仅限 18 岁以上用户使用')`
  3. Refactor: 抽取 `MINIMUM_AGE = 18` 常量
  4. Verify: 单元测试全部通过；e2e 注册测试中未成年生日被拒绝
  5. Document: 在年龄验证函数注释中说明计算公式
- **接口**: 在 Task 2.2/2.3/2.4 的登录流程中调用，Consumes `birthDate: string`, Produces `void | throws ForbiddenException`
- **依赖**: Task 2.2


- [x] Task 2.6: 实现前端登录/注册页面
- **路径**: `apps/mobile/src/screens/Auth/LoginScreen.tsx`, `apps/mobile/src/screens/Auth/AgeGateScreen.tsx`, `apps/mobile/src/hooks/useAuth.ts`, `apps/mobile/src/services/authApi.ts`
- **TDD 阶段**:
  1. Red: 编写组件测试：AgeGateScreen 输入 < 18 岁生日显示错误提示；输入 ≥ 18 岁通过
  2. Green: 实现 `AgeGateScreen`（出生日期选择器 + 验证提示）；`LoginScreen`（手机号输入 → 验证码输入 → 年龄验证 → 完成注册/登录）；`useAuth` Hook 封装 token 存储（expo-secure-store）与状态管理；微信/Apple 登录按钮
  3. Refactor: 抽取公共表单组件 `PhoneInput`、`CodeInput`、`DatePicker`
  4. Verify: 组件测试通过；真机/模拟器走通完整注册-登录流程
  5. Document: 在 `LoginScreen.tsx` 注释说明各登录方式的前置配置
- **接口**: Consumes `IAuthContext`; 全局 `AuthProvider` 包裹应用根组件
- **依赖**: Task 2.2, 2.3, 2.4

---

### Batch 3: 配方数据模型与基础 CRUD
**依赖**: Batch 2
**产出**: 配方可创建、浏览、搜索；中文别名可解析


- [x] Task 3.1: 创建 Recipe 与 Ingredient 实体
- **路径**: `apps/server/src/recipe/recipe.entity.ts`, `apps/server/src/recipe/ingredient.entity.ts`, `apps/server/migrations/002_create_recipes.sql`
- **TDD 阶段**:
  1. Red: 编写实体测试：Recipe 缺少 name 抛出验证错误；Ingredient.amountMl 为负数抛出错误
  2. Green: Recipe 实体：id, name, description, imageUrl, difficulty (enum), glassType, stepsJson (JSONB), createdAt, updatedAt, creatorId (FK→User), isPublic, status (draft/published)；Ingredient 实体：id, recipeId (FK), name, category (enum), amountMl, unit, isOptional, allergenTags (text[]), nonAlcoholicSubstitute (VARCHAR NULLABLE)；生成迁移
  3. Refactor: 使用 TypeORM 的 `@Column` 装饰器约束字段类型和长度
  4. Verify: 迁移运行成功，表结构验证通过
  5. Document: 在实体注释中说明 JSONB 字段的预期结构
- **接口**: Produces `Recipe`, `Ingredient` 实体类型


- [x] Task 3.2: 创建 Alias 与 Brand 实体及种子数据
- **路径**: `apps/server/src/recipe/alias.entity.ts`, `apps/server/src/recipe/brand.entity.ts`, `apps/server/migrations/003_create_aliases.sql`, `apps/server/seed/seed-aliases.ts`
- **TDD 阶段**:
  1. Red: 编写单元测试：别名搜索 "琴酒" 返回 ingredientId 指向 Gin
  2. Green: Alias 实体：id, ingredientName (VARCHAR), alias (VARCHAR UNIQUE), locale (VARCHAR, 'zh-CN'/'zh-HK'/'zh-TW')；Brand 实体：id, ingredientName, brandName, barcode (VARCHAR UNIQUE)；种子脚本写入 Top 200 常见酒款（金酒、伏特加、朗姆、威士忌、白兰地、龙舌兰、利口酒、苦精、糖浆、果汁等）及其别名、品牌和条码
  3. Refactor: 种子数据从独立 JSON 文件加载，便于后续扩充
  4. Verify: 运行种子脚本，数据库含 200+ 别名记录；搜索测试通过
  5. Document: 在 `seed/README.md` 说明添加新别名的流程
- **接口**: Produces `Alias`, `Brand` 实体类型


- [x] Task 3.3: 实现配方 CRUD API
- **路径**: `apps/server/src/recipe/recipe.controller.ts`, `apps/server/src/recipe/recipe.service.ts`, `apps/server/src/recipe/dto/`
- **TDD 阶段**:
  1. Red: 编写 e2e 测试：创建配方 → 200 返回配方详情；获取配方 → 200 含配料列表；更新配方 → 200 含更新后数据；删除配方 → 200
  2. Green: 实现 POST/GET/PATCH/DELETE `/recipes/:id`；创建配方需认证（JWT Guard）；仅创建者可编辑/删除；GET 公开无需认证
  3. Refactor: DTO 使用 `class-validator` 装饰器校验字段
  4. Verify: e2e 测试全部通过
  5. Document: Swagger 注解完整覆盖所有端点
- **接口**: POST `/recipes` { name, description, ... } → RecipeDetail; GET `/recipes/:id` → RecipeDetail; PATCH `/recipes/:id` → RecipeDetail; DELETE `/recipes/:id` → void
- **依赖**: Task 3.1


- [x] Task 3.4: 实现配方搜索与别名解析
- **路径**: `apps/server/src/recipe/recipe-search.service.ts`
- **TDD 阶段**:
  1. Red: 编写单元测试："金酒" 搜索返回含 Gin 的配方；"Mojito" 搜索返回莫吉托配方；拼音不命中返回空
  2. Green: 实现 `searchRecipes(query, filters)`：① 别名解析（query → 标准配料名）② PostgreSQL `ILIKE` + `pg_trgm` 模糊匹配配方名 ③ 按配料名筛选（通过别名映射）④ 结果按匹配度+热度排序
  3. Refactor: 构建别名内存缓存（启动时加载，定期刷新）
  4. Verify: 单元测试全部通过；手动搜索验证常用别名
  5. Document: 在服务头注释说明搜索策略层级
- **接口**: GET `/recipes/search?q=xxx&category=base_spirit&difficulty=easy` → RecipeSummary[]
- **依赖**: Task 3.2, 3.3


- [x] Task 3.5: 实现前端配方浏览页面
- **路径**: `apps/mobile/src/screens/Recipe/RecipeListScreen.tsx`, `apps/mobile/src/screens/Recipe/RecipeDetailScreen.tsx`, `apps/mobile/src/services/recipeApi.ts`
- **TDD 阶段**:
  1. Red: 编写组件测试：RecipeListScreen 加载中显示骨架屏；加载完成显示配方卡片列表；搜索框输入触发 API 调用
  2. Green: `RecipeListScreen`：顶部搜索栏 + 分类标签栏（基酒/口味/难度）→ 配方卡片 FlatList（封面图、名称、难度、评分、制作人数）→ 下拉刷新 + 无限滚动；`RecipeDetailScreen`：封面大图、配方名、作者、描述、配料列表、制作步骤预览、ABV/标准杯、评论区入口、跟做按钮
  3. Refactor: 配方卡片抽取为 `RecipeCard` 组件；API 调用使用 React Query 缓存
  4. Verify: 组件测试通过；模拟器浏览配方列表和详情页功能正常
  5. Document: 在 screen 组件注释说明数据流和状态管理
- **接口**: Consumes `IRecipeSummary`, 通过 `recipeApi.ts` 封装后端 API
- **依赖**: Task 3.3, 3.4

---

### Batch 4: 家庭酒柜
**依赖**: Batch 3
**产出**: 用户可搜索/扫码/拍照添加酒品到酒柜，管理库存


- [x] Task 4.1: 创建酒柜实体与迁移
- **路径**: `apps/server/src/home-bar/home-bar.entity.ts`, `apps/server/migrations/004_create_home_bar.sql`
- **TDD 阶段**:
  1. Red: 编写实体测试：同一用户+同一配料重复添加抛出唯一约束错误
  2. Green: HomeBarItem 实体：id, userId (FK→User, INDEX), ingredientName (VARCHAR, 关联 Alias 体系), category (enum), status (enum: available/used_up), addedAt, source (enum: search/scan/photo)；联合唯一约束 (userId, ingredientName)
  3. Refactor: 无
  4. Verify: 迁移运行成功，唯一约束生效
  5. Document: 在实体注释说明 status 状态机
- **接口**: Produces `HomeBarItem` 实体类型


- [x] Task 4.2: 实现酒柜 CRUD API
- **路径**: `apps/server/src/home-bar/home-bar.controller.ts`, `apps/server/src/home-bar/home-bar.service.ts`
- **TDD 阶段**:
  1. Red: 编写 e2e 测试：添加配料 → 200；查看酒柜 → 200 含所有条目；标记用尽 → 状态变为 used_up；删除条目 → 200
  2. Green: GET `/home-bar` 返回当前用户酒柜；POST `/home-bar/items` { ingredientName, source } 添加（含别名解析）；PATCH `/home-bar/items/:id` 更新状态；DELETE `/home-bar/items/:id` 删除
  3. Refactor: 别名解析复用 `recipe-search.service` 的逻辑，抽取为独立 `alias-resolver.service`
  4. Verify: e2e 测试全部通过
  5. Document: Swagger 注解
- **接口**: Consumes `Alias` (from Batch 3); Produces `IHomeBarInventory`
- **依赖**: Task 4.1, 3.2


- [x] Task 4.3: 实现条码查询服务
- **路径**: `apps/server/src/home-bar/barcode.service.ts`
- **TDD 阶段**:
  1. Red: 编写单元测试：已知条码 → 返回品牌映射信息；未知条码 → 返回 null
  2. Green: `lookupBarcode(barcode: string)` 查询 Brand 表；命中返回 `{ ingredientName, brandName, category }`；未命中返回 null；命中结果缓存至 Redis (TTL: 7d)
  3. Refactor: 无
  4. Verify: 单元测试通过
  5. Document: 注释说明缓存策略
- **接口**: GET `/home-bar/barcode/:barcode` → { ingredientName, brandName, category } | null
- **依赖**: Task 3.2


- [x] Task 4.4: 实现拍照识别服务
- **路径**: `apps/server/src/home-bar/image-recognition.service.ts`
- **TDD 阶段**:
  1. Red: 编写单元测试：模拟云端 API 返回 → 服务正确解析并查询本地品牌库；云端 API 失败 → 返回空数组不抛异常
  2. Green: `recognizeBottle(imageBase64)` → 调用云端视觉 API（如 Google Cloud Vision 或阿里云视觉智能）→ 提取标签文本 → 在 Alias + Brand 表中模糊匹配 → 返回候选列表（最多 5 个，含置信度）；结果缓存至 Redis (key: image_hash, TTL: 30d)；返回空数组时提示用户手动搜索
  3. Refactor: 抽象 `IImageRecognitionProvider` 接口，支持切换不同云服务商
  4. Verify: 单元测试通过；手动测试 10+ 张酒瓶照片验证识别效果
  5. Document: 记录识别服务配置与切换方法
- **接口**: POST `/home-bar/recognize` { imageBase64: string } → Array<{ ingredientName, brandName, confidence }>
- **依赖**: Task 3.2


- [x] Task 4.5: 实现前端酒柜页面
- **路径**: `apps/mobile/src/screens/HomeBar/HomeBarScreen.tsx`, `apps/mobile/src/screens/HomeBar/AddItemScreen.tsx`, `apps/mobile/src/components/BarcodeScanner.tsx`, `apps/mobile/src/components/PhotoRecognizer.tsx`, `apps/mobile/src/services/homeBarApi.ts`
- **TDD 阶段**:
  1. Red: 编写组件测试：HomeBarScreen 空状态显示引导文案；AddItemScreen 搜索输入触发 API；BarcodeScanner 权限未授予显示提示
  2. Green: `HomeBarScreen`：分类展示酒柜库存（基酒/利口酒/混合饮料/装饰），每项显示名称、图标、状态（可用/用尽）、添加日期，支持长按删除；`AddItemScreen`：顶部搜索栏（复用别名解析）→ 底部三个入口（搜索/扫码/拍照）；`BarcodeScanner`：expo-camera 实现条码扫描 → 调用条码 API → 确认添加；`PhotoRecognizer`：拍照或选图 → 上传 → 展示候选列表 → 选择确认添加
  3. Refactor: 酒柜卡片抽取为 `BarItemCard` 组件
  4. Verify: 组件测试通过；模拟器/真机完成搜索添加+扫码添加流程
  5. Document: 在组件注释说明相机权限处理逻辑
- **接口**: Consumes `IHomeBarInventory`
- **依赖**: Task 4.2, 4.3, 4.4

---

### Batch 5: 可做酒单 + 受约束推荐
**依赖**: Batch 4
**产出**: 自动匹配可做配方、购买推荐、多维度筛选推荐


- [x] Task 5.1: 实现库存-配方匹配引擎
- **路径**: `apps/server/src/makeable/makeable.service.ts`
- **TDD 阶段**:
  1. Red: 编写单元测试：库存含 Gin+Lemon+Sugar → 匹配 Gin Fizz (全匹配)；库存仅 Gin+Lemon → Gin Fizz 标记 missing_one 含 Sugar；库存为空 → 所有配方 missing_multi
  2. Green: `computeMakeable(userId)`：① 获取用户酒柜 available 条目 → ingredientName 集合 ② 遍历所有配方，比较所需配料与库存 ③ 计算缺失项数 + 缺失项列表 ④ 分类：full (缺失0)、missing_one (缺失1)、missing_multi (缺失≥2)；结果缓存 Redis (TTL: 5min)，酒柜变更时失效
  3. Refactor: 使用 Set 交集计算提升大批量配方匹配性能
  4. Verify: 单元测试通过；1k+ 配方匹配 < 200ms
  5. Document: 注释匹配算法复杂度 O(R*I)
- **接口**: GET `/makeable` → { full: RecipeSummary[], missingOne: RecipeSummary[], missingMulti: RecipeSummary[] }
- **依赖**: Task 4.2, 3.3


- [x] Task 5.2: 实现购买推荐排序
- **路径**: `apps/server/src/makeable/makeable.service.ts` (扩展)
- **TDD 阶段**:
  1. Red: 编写单元测试：3 个 missing_one 配方分别缺 A、A、B → A 排第一 (解锁 2 个)、B 排第二 (解锁 1 个)
  2. Green: `computePurchaseRecommendation(userId)`：① 获取所有 missing_one 配方 ② 统计每个缺失配料被多少个 missing_one 配方依赖 ③ 按依赖数降序 + 同名配料合并 → `Array<{ ingredientName, unlockCount, recipeNames[] }>`
  3. Refactor: 购买推荐独立方法，支持 limit 参数控制返回数量
  4. Verify: 单元测试通过
  5. Document: 注释推荐排序依据
- **接口**: GET `/makeable/purchase-recommendations?limit=10` → Array<{ ingredientName, unlockCount, recipeNames }>
- **依赖**: Task 5.1


- [x] Task 5.3: 实现约束推荐引擎
- **路径**: `apps/server/src/recommend/recommend-rule.engine.ts`, `apps/server/src/recommend/recommend.service.ts`
- **TDD 阶段**:
  1. Red: 编写单元测试：筛选 sour+sweet → 返回酸甜配方；筛选 abv_10_20 → 筛选 ABV 在 10-20% 的配方；筛选 party → 返回派对场景配方；筛选 budget_low → 返回低成本配方；组合筛选 sour+sweet+abv_10_20 → 返回同时满足的配方
  2. Green: 规则引擎 `applyFilters(recipes, filters)`：① taste 维度 (sour/sweet/bitter) → 配方 tasteProfile JSONB 字段匹配 ② alcohol_feel (light/medium/strong) → 酒感标签匹配 ③ abv_range (no_alcohol/low/medium/high) → ABV 数值范围匹配 ④ budget (low/medium/high) → 配料成本范围匹配 ⑤ scene → 场景标签匹配；所有匹配均为 AND 组合；结果按匹配维度数降序排列
  3. Refactor: 每个维度为独立 Filter 类实现 `IFilter` 接口，便于扩展新维度
  4. Verify: 所有维度单独+组合测试通过
  5. Document: 注释说明各维度的匹配规则和阈值
- **接口**: POST `/recommend/filter` { tastes, alcoholFeel, abvRange, budget, scene } → RecipeSummary[]
- **依赖**: Task 3.3


- [x] Task 5.4: 实现前端可做酒单与推荐页面
- **路径**: `apps/mobile/src/screens/Makeable/MakeableScreen.tsx`, `apps/mobile/src/screens/Recommend/RecommendScreen.tsx`, `apps/mobile/src/components/FilterPanel.tsx`
- **TDD 阶段**:
  1. Red: 编写组件测试：MakeableScreen 加载显示三栏（能做的/差一项/差多项）；FilterPanel 选择 sour 后选中态正确
  2. Green: `MakeableScreen`：三栏切换（全部/能做的/差一项/差多项），每项配方卡片含状态标签 + 缺失提示，底部固定「购买推荐」入口；`RecommendScreen`：六维筛选面板（酸甜苦勾选/酒感滑块/度数区间/预算档位/场景标签），筛选结果列表；`FilterPanel`：复用的可折叠筛选面板组件，每维支持展开/收起，选中态高亮
  3. Refactor: 筛选状态使用 `useReducer` 管理复杂筛选组合
  4. Verify: 组件测试通过；模拟器走通可做酒单浏览 → 筛选推荐流程
  5. Document: 在 FilterPanel 注释说明筛选维度和交互设计
- **接口**: Consumes `IMatchResult`, `IRecipeSummary`
- **依赖**: Task 5.1, 5.3

---

### Batch 6: 分步制作
**依赖**: Batch 5
**产出**: 分步制作引导、单位换算、计时器、ABV 展示


- [x] Task 6.1: 创建制作步骤实体与迁移
- **路径**: `apps/server/src/recipe/step.entity.ts`, `apps/server/migrations/005_create_steps.sql`
- **TDD 阶段**:
  1. Red: 编写实体测试：Step 缺少 stepNumber 抛出验证错误
  2. Green: Step 实体：id, recipeId (FK), stepNumber (INT), instruction (TEXT), imageUrl, durationSeconds (INT NULLABLE), equipmentNeeded (VARCHAR[]), equipmentSubstitute (VARCHAR NULLABLE), failurePoints (TEXT NULLABLE), isOptional (BOOL DEFAULT false)
  3. Refactor: 无
  4. Verify: 迁移运行成功
  5. Document: 注释说明各字段用途
- **接口**: Produces `Step` 实体类型
- **依赖**: Task 3.1


- [x] Task 6.2: 实现单位换算与 ABV 计算逻辑
- **路径**: `packages/shared/src/validators/unit-converter.ts`, `packages/shared/src/validators/abv-calculator.ts`
- **TDD 阶段**:
  1. Red: 编写单元测试：30ml → 1.0oz；1oz → 30ml；1 tsp → 5ml；1 dash → 0.9ml；ABV 计算 (30ml 40% + 20ml 15%) / 200ml → 7.5%；标准杯 200ml*7.5% → 1.2 标准杯
  2. Green: `convertVolume(value, from, to)` 支持 ml/oz/cl/tsp/tbsp/dash/cup；`calculateAbv(ingredients: {volumeMl, abvPercent}[], totalVolumeMl)`；`calculateStandardDrinks(volumeMl, abvPercent)` 按中国标准杯 10g 纯酒精 ≈ 12.7ml 计算
  3. Refactor: 换算表提取为常量 `CONVERSION_TABLE`
  4. Verify: 所有换算组合测试通过；边界值（0、极大值）正确
  5. Document: 注释标注换算来源和标准杯定义
- **接口**: `convertVolume`, `calculateAbv`, `calculateStandardDrinks`
- **依赖**: 无（纯逻辑，无外部依赖）


- [x] Task 6.3: 实现前端分步制作页面
- **路径**: `apps/mobile/src/screens/Making/MakingScreen.tsx`, `apps/mobile/src/components/Making/StepCard.tsx`, `apps/mobile/src/components/Making/UnitConverter.tsx`, `apps/mobile/src/components/Making/TimerButton.tsx`, `apps/mobile/src/components/Making/SubstitutionTip.tsx`, `apps/mobile/src/components/Making/FailureWarning.tsx`, `apps/mobile/src/components/Making/AbvDisplay.tsx`
- **TDD 阶段**:
  1. Red: 编写组件测试：StepCard 渲染步骤描述和图片；TimerButton 点击启动倒计时；UnitConverter 切换 oz/ml 后显示更新
  2. Green: `MakingScreen`：顶部进度条（步骤 N/M）+ 图名，中间步骤图文卡片（可左右滑动切换步骤），底部操作栏（上一步/下一步/完成）；`StepCard`：展示 instruction + imageUrl + 配料用量；`UnitConverter`：单位切换开关（oz↔ml 全局或页面级）；`TimerButton`：点击启动震动+声音倒计时，支持暂停/重置；`SubstitutionTip`：器具替代折叠提示条；`FailureWarning`：⚠ 图标点击展开失败点详情；`AbvDisplay`：页面顶部固定 ABV 值 + 标准杯数 + 信息图标
  3. Refactor: 制作状态使用 `useReducer` 管理 (currentStep, timer, unitSystem)
  4. Verify: 组件测试通过；模拟器走通完整制作流程
  5. Document: 在 MakingScreen 注释状态管理数据流
- **接口**: Consumes `Step` 实体, `IMakingContext`; Uses `convertVolume`, `calculateAbv`, `calculateStandardDrinks` from shared
- **依赖**: Task 6.1, 6.2

---

### Batch 7: 记录与分享
**依赖**: Batch 6
**产出**: 跟做记录、评分、实拍、分享卡、个人档案


- [x] Task 7.1: 创建跟做记录实体与迁移
- **路径**: `apps/server/src/record/record.entity.ts`, `apps/server/migrations/006_create_records.sql`
- **TDD 阶段**:
  1. Red: 编写实体测试：rating 超出 1-5 范围抛出验证错误
  2. Green: MakeRecord 实体：id, userId (FK), recipeId (FK), rating (INT CHECK 1-5), photosJson (JSONB), substitutionsJson (JSONB), notes (TEXT), isPublic (BOOL DEFAULT true), createdAt；唯一约束 (userId, recipeId, createdAt) 允许同天多次跟做
  3. Refactor: 无
  4. Verify: 迁移运行成功，约束生效
  5. Document: 注释 JSONB 字段结构
- **接口**: Produces `MakeRecord` 实体类型


- [x] Task 7.2: 实现记录 CRUD 与照片上传 API
- **路径**: `apps/server/src/record/record.controller.ts`, `apps/server/src/record/record.service.ts`, `apps/server/src/record/photo.service.ts`
- **TDD 阶段**:
  1. Red: 编写 e2e 测试：创建跟做记录（含评分）→ 200 返回记录详情；上传照片 → 200 返回照片 URL；查看个人档案 → 200 含统计
  2. Green: POST `/records` { recipeId, rating, substitutions, notes, isPublic } 创建记录；POST `/records/:id/photos` (multipart) 上传照片至 OSS，限制单张 ≤10MB、最多 9 张；GET `/users/:id/records?type=made|want&sort=time|rating` 个人档案；PATCH `/records/:id` 编辑记录
  3. Refactor: 照片上传使用 `multer` 中间件 + 图片压缩 (sharp) 生成缩略图
  4. Verify: e2e 测试通过
  5. Document: Swagger + 注释照片尺寸限制
- **接口**: Consumes `IMakingContext`; Produces `IMakeRecord`; Uses OSS service
- **依赖**: Task 7.1


- [x] Task 7.3: 实现分享卡生成服务
- **路径**: `apps/server/src/record/share-card.service.ts`
- **TDD 阶段**:
  1. Red: 编写单元测试：分享卡生成含配方名、评分星级、用户昵称、实拍图
  2. Green: `generateShareCard(recordId)`：① 获取配方名、用户实拍（优先）或配方默认图、评分、用户昵称头像 ② 使用 `sharp` 合成 1080×1920 竖版卡片：顶部实拍图、中部配方名+评分、底部用户信息+二维码（App 下载链接）③ 上传至 OSS 返回 URL
  3. Refactor: 卡片模板支持多套配色方案
  4. Verify: 单元测试通过；手动查看生成的分享卡效果
  5. Document: 注释分享卡布局尺寸
- **接口**: POST `/records/:id/share-card` → { shareCardUrl: string }
- **依赖**: Task 7.2


- [x] Task 7.4: 实现前端记录与分享页面
- **路径**: `apps/mobile/src/screens/Record/MakeRecordScreen.tsx`, `apps/mobile/src/screens/Profile/ArchiveScreen.tsx`, `apps/mobile/src/components/ShareCard.tsx`, `apps/mobile/src/services/recordApi.ts`
- **TDD 阶段**:
  1. Red: 编写组件测试：MakeRecordScreen 提交评分 < 1 或 > 5 显示错误；ArchiveScreen 「做过」列表含评分和日期
  2. Green: `MakeRecordScreen`：跟做确认→星级评分→替代项标注（文本输入，自动补全酒柜配料）→实拍上传（相机/相册）→备注→公开/私密开关→提交；`ArchiveScreen`：个人档案顶部「做过 X 款」「喝过 Y 款」统计 → 筛选栏（全部/做过/想喝）→ FlatList 展示记录卡片（实拍封面、配方名、评分、日期）；`ShareCard`：分享前预览 → 保存图片或分享到微信/朋友圈
  3. Refactor: 评分组件 `StarRating` 抽取为公共组件
  4. Verify: 组件测试通过；模拟器走通跟做→评分→实拍→分享卡流程
  5. Document: 注释数据流和权限处理
- **接口**: Consumes `IMakeRecord`
- **依赖**: Task 7.2, 7.3

---

### Batch 8: 轻社区
**依赖**: Batch 7
**产出**: 关注、动态流、评论、挑战、排行榜


- [x] Task 8.1: 创建社交实体与迁移
- **路径**: `apps/server/src/social/follow.entity.ts`, `apps/server/src/social/comment.entity.ts`, `apps/server/src/social/challenge.entity.ts`, `apps/server/migrations/007_create_social.sql`
- **TDD 阶段**:
  1. Red: 编写实体测试：Follow 自引用抛出错误；Comment 缺少 content 抛出错误
  2. Green: Follow 实体：(followerId, followingId) 联合 PK + 唯一索引；Comment 实体：id, recipeId (FK), userId (FK), content (TEXT), imageUrl NULLABLE, parentId NULLABLE (自引用 FK)，isHidden BOOL DEFAULT false, reportCount INT DEFAULT 0；Challenge 实体：id, title, description, coverImageUrl, startDate, endDate, recipeIds (JSONB), status (upcoming/active/ended)；ChallengeEntry 实体：id, challengeId, userId, recordId, createdAt
  3. Refactor: 无
  4. Verify: 迁移运行成功
  5. Document: 注释说明各实体关系和自引用结构
- **接口**: Produces `Follow`, `Comment`, `Challenge`, `ChallengeEntry` 实体
- **依赖**: Task 7.1


- [x] Task 8.2: 实现关注与动态流 API
- **路径**: `apps/server/src/social/follow.service.ts`, `apps/server/src/social/feed.service.ts`, `apps/server/src/social/feed.controller.ts`
- **TDD 阶段**:
  1. Red: 编写 e2e 测试：关注用户 → 200；动态流含关注用户的公开跟做记录；取关 → 动态流中移除
  2. Green: POST/DELETE `/follow/:userId` 关注/取关；GET `/feed?cursor&limit=20` 聚合关注用户的公开跟做记录 + 热门配方（非关注用户的公开热门记录），时间线降序，游标分页
  3. Refactor: Feed 聚合使用数据库视图 `v_feed` 优化查询
  4. Verify: e2e 测试通过
  5. Document: 注释 feed 混合算法
- **接口**: GET `/feed` → { items: FeedItem[], nextCursor }
- **依赖**: Task 8.1


- [x] Task 8.3: 实现评论区 API
- **路径**: `apps/server/src/social/comment.service.ts`
- **TDD 阶段**:
  1. Red: 编写 e2e 测试：发表文字评论 → 200；发表含图片评论 → 200；回复评论 → 200 含 parentId；举报评论 → reportCount+1；reportCount ≥5 自动隐藏
  2. Green: POST `/recipes/:id/comments` { content, imageUrl?, parentId? } 发表评论/回复；GET `/recipes/:id/comments?page&limit` 分页获取评论列表（树形结构，parentId null 为根）；POST `/comments/:id/report` 举报，阈值 5 自动 isHidden=true；GET `/comments/:id/replies` 获取子回复
  3. Refactor: 评论树构建在后端完成，前端直接渲染
  4. Verify: e2e 测试通过
  5. Document: 注释评论审核阈值与隐藏逻辑
- **接口**: Consumes User; Produces Comment tree
- **依赖**: Task 8.1


- [x] Task 8.4: 实现主题挑战 API
- **路径**: `apps/server/src/social/challenge.service.ts`
- **TDD 阶段**:
  1. Red: 编写 e2e 测试：创建挑战 → 200 (仅管理员)；参与挑战 → 200 关联 recordId；排行榜 → 含参人数和均分
  2. Green: POST `/challenges` (admin) 创建挑战；POST `/challenges/:id/join` { recordId } 提交作品参与；GET `/challenges?status=active` 列表；GET `/challenges/:id` 详情含参与作品列表；GET `/challenges/:id/leaderboard` 排行榜（参与数降序 + 均分降序）
  3. Refactor: 排行榜计算加入 Redis Sorted Set 缓存
  4. Verify: e2e 测试通过
  5. Document: 注释挑战状态机和权限
- **接口**: Consumes `IMakeRecord`
- **依赖**: Task 8.1, 7.2


- [x] Task 8.5: 实现复做排行榜与创作者标识
- **路径**: `apps/server/src/social/leaderboard.service.ts`
- **TDD 阶段**:
  1. Red: 编写单元测试：配方 A 用户 X 跟做 3 次排第 1，用户 Y 2 次排第 2
  2. Green: `getRemakeLeaderboard(recipeId)`：GROUP BY userId 按 count 降序取 Top 20；`getCreatorBadge(userId)`：发布 ≥10 个公开配方 → isVerifiedCreator=true，在用户实体中标记 creatorVerified 字段
  3. Refactor: 排行查询使用物化视图定期刷新
  4. Verify: 单元测试通过
  5. Document: 注释创作者认证条件和排行更新策略
- **接口**: GET `/recipes/:id/leaderboard` → Array<{ userId, nickname, avatarUrl, count }>
- **依赖**: Task 8.1, 7.1


- [x] Task 8.6: 实现前端社区页面
- **路径**: `apps/mobile/src/screens/Community/FeedScreen.tsx`, `apps/mobile/src/screens/Community/ChallengeScreen.tsx`, `apps/mobile/src/components/CommentSection.tsx`, `apps/mobile/src/components/CreatorBadge.tsx`
- **TDD 阶段**:
  1. Red: 编写组件测试：FeedScreen 加载显示动态卡片；CommentSection 输入内容为空时禁用发送按钮；发送后评论出现
  2. Green: `FeedScreen`：首页动态流 FlatList（关注用户的跟做记录 + 热门推荐），每项含用户头像/昵称、配方信息、实拍图、评分、评论数、时间；`ChallengeScreen`：进行中挑战列表 → 挑战详情（介绍、参与作品墙、排行榜）→ 一键参与按钮；`CommentSection`：评论区（文字+图片输入、回复嵌套展开、举报按钮、长按回复）；`CreatorBadge`：专业创作者标识徽章，显示在创作者头像旁
  3. Refactor: 动态卡片提取 `FeedCard` 组件；关注按钮提取 `FollowButton` 组件
  4. Verify: 组件测试通过；模拟器走通浏览动态→评论→参与挑战→查看排行榜流程
  5. Document: 注释社区模块的交互设计
- **接口**: Consumes `IMakeRecord`, `FeedItem`
- **依赖**: Task 8.2, 8.3, 8.4, 8.5

---

### Batch 9: 安全合规集成
**依赖**: Batch 2, 3, 6, 7, 8（跨模块集成）
**产出**: 全应用安全合规提示覆盖


- [x] Task 9.1: 创建过敏原实体与种子数据
- **路径**: `apps/server/src/safety/allergen.entity.ts`, `apps/server/migrations/008_create_allergens.sql`
- **TDD 阶段**:
  1. Red: 编写单元测试：查询过敏原列表返回 8+ 常见类别
  2. Green: Allergen 实体：id, name (鸡蛋/奶制品/坚果/花生/海鲜/麸质/大豆/亚硫酸盐), icon；配方-过敏原关联表 recipe_allergens (recipeId, allergenId)；种子数据写入常见过敏原；为现有配方标注过敏原
  3. Refactor: 无
  4. Verify: 迁移运行成功，种子数据存在
  5. Document: 注释过敏原分类依据
- **接口**: Produces `Allergen` 实体
- **依赖**: Task 3.1


- [x] Task 9.2: 实现安全提示服务
- **路径**: `apps/server/src/safety/safety.service.ts`
- **TDD 阶段**:
  1. Red: 编写单元测试：含酒精配方返回完整提示集；无酒精配方不含酒驾提醒
  2. Green: `getSafetyNotices(recipeId, userId?)`：① 含酒精 → 添加适量饮酒提示 + 酒驾提醒 ② 检查用户过敏原设置 vs 配方过敏原 → 匹配时返回过敏警告 ③ 检查用户性别（可选）→ 女性年龄段内触发孕期警示入口 ④ 返回无酒精替代方案（若配方中有定义）；`getNonAlcoholicVersion(recipeId)` 返回替换后的配方步骤和配料
  3. Refactor: 安全提示按优先级排序（过敏原 > 孕期 > 酒驾 > 适量饮酒）
  4. Verify: 单元测试通过
  5. Document: 注释提示优先级和展示规则
- **接口**: GET `/safety/notices/:recipeId` → { notices: SafetyNotice[], nonAlcoholicAvailable: boolean }
- **依赖**: Task 9.1


- [x] Task 9.3: 实现前端安全合规组件全覆盖
- **路径**: `apps/mobile/src/components/Safety/AgeGate.tsx`, `apps/mobile/src/components/Safety/AlcoholWarning.tsx`, `apps/mobile/src/components/Safety/DuiReminder.tsx`, `apps/mobile/src/components/Safety/HealthWarning.tsx`, `apps/mobile/src/components/Safety/AllergenBadge.tsx`, `apps/mobile/src/components/Safety/NonAlcoholicSwitch.tsx`, `apps/mobile/src/screens/Settings/AllergenSettingsScreen.tsx`
- **TDD 阶段**:
  1. Red: 编写组件测试：AgeGate 输入 < 18 岁生日显示拒绝提示；DuiReminder 在跟做后弹出；AllergenBadge 在含过敏原配方中显示
  2. Green: 按 Task 10.1 文件清单实现所有组件：`AgeGate` 嵌入注册流程 (Batch 2)；`AlcoholWarning` 固定在配方详情/制作页底部 (Batch 3, 6)；`DuiReminder` 在「跟做了」确认后弹出 (Batch 7)；`HealthWarning` 在含酒精配方页固定入口 (Batch 3)；`AllergenBadge` 在配方卡片/详情配料表展示 (Batch 3, 5)；`NonAlcoholicSwitch` 在配方详情页顶部切换 (Batch 3)；`AllergenSettingsScreen` 在设置页让用户标记过敏原
  3. Refactor: 安全组件集中导出 `components/Safety/index.ts`
  4. Verify: 各组件测试通过；集成到对应页面后功能正常
  5. Document: 每个组件注释使用位置和触发条件
- **接口**: Consumes `SafetyNotice[]`
- **依赖**: Task 9.2, 及前序各页面组件

---

## Batch 依赖图

```
Batch 1 (脚手架)
  └─ Batch 2 (认证)
       └─ Batch 3 (配方)
            ├─ Batch 4 (酒柜)
            │    └─ Batch 5 (酒单+推荐)
            │         └─ Batch 6 (分步制作)
            │              └─ Batch 7 (记录分享)
            │                   └─ Batch 8 (轻社区)
            └─ Batch 9 (安全合规，横切集成)
```

## 映射: 需求 → Task

每个 spec 需求均有对应 Task：

| Spec | 需求数 | 覆盖 Task |
|------|--------|----------|
| home-bar (HB-001~006) | 6 | 4.1, 4.2, 4.3, 4.4, 4.5 |
| makeable-list (ML-001~004) | 4 | 5.1, 5.2, 5.4 |
| constrained-recommend (CR-001~004) | 4 | 5.3, 5.4 |
| step-making (SM-001~006) | 6 | 6.1, 6.2, 6.3 |
| record-share (RS-001~005) | 5 | 7.1, 7.2, 7.3, 7.4 |
| light-community (LC-001~006) | 6 | 8.1~8.6 |
| safety-compliance (SC-001~006) | 6 | 2.5, 9.1, 9.2, 9.3 |

**合计**: 37 需求 → 9 Batches / 48 Tasks

---

## Completion Status (2026-07-27)

| Batch | Tasks | Status |
|-------|-------|--------|
| Batch 1: 项目脚手架与基础设施 | 1.1–1.6 | ✅ Complete | [x]
| Batch 2: 用户认证系统 | 2.1–2.6 | ✅ Complete | [x]
| Batch 3: 配方数据模型 | 3.1–3.5 | ✅ Complete | [x]
| Batch 4: 家庭酒柜 | 4.1–4.5 | ✅ Complete | [x]
| Batch 5: 可做酒单 + 推荐 | 5.1–5.4 | ✅ Complete | [x]
| Batch 6: 分步制作 | 6.1–6.3 | ✅ Complete | [x]
| Batch 7: 记录与分享 | 7.1–7.4 | ✅ Complete | [x]
| Batch 8: 轻社区 | 8.1–8.6 | ✅ Complete | [x]
| Batch 9: 安全合规 | 9.1–9.3 | ✅ Complete | [x]
