# 执行合同

## Intent Lock

- **变更名称**：start
- **要解决的问题**：缺少将调酒文化与社交体验深度融合的移动应用。现有调酒 App 偏工具属性，社交平台内容分散且非结构化。
- **范围内**：
  1. 家庭酒柜 — 搜索/扫码/拍照添加，中文别名+品牌映射
  2. 可做酒单 — 库存匹配、只差1项、购买推荐排序
  3. 受约束推荐 — 多维筛选（酸甜苦/酒感/度数/预算/场景），禁止AI自由生成
  4. 分步制作 — 成品图引导、单位换算、器具替代、计时器、失败提醒、ABV/标准杯
  5. 记录与分享 — 跟做/评分/实拍/分享卡/「喝过做过」档案
  6. 轻社区 — 关注/挑战/复做榜/创作者/评论含图含替代问答
  7. 安全合规 — 18+/饮酒提示/酒驾/孕期用药/过敏原/无酒精替代
- **范围外**：Web端、电商购买、IM、视频发布、多语言国际化（首期仅中文）、AI自由生成配方

## Approved Behavior

- **已批准需求摘要**：7 大能力 × 37 条需求，全部使用 SHALL/MUST 声明，每条含 WHEN/THEN Scenario
- **关键场景**：

| 能力 | 核心场景数 | 代表性场景 |
|------|-----------|----------|
| home-bar | 8 | 中文别名搜索命中、扫码识别入库/未入库商品、拍照候选列表、品牌去重合并、用尽标记 |
| makeable-list | 4 | 库存完全匹配、只差1项过滤、购买推荐按解锁数排序、状态标签三态展示 |
| constrained-recommend | 4 | 多维组合筛选、无匹配时放宽建议、场景预设选择、禁止自由生成路径 |
| step-making | 7 | 分步滑动引导、oz↔ml实时切换、器具替代折叠提示、计时器倒计时、失败点展开、ABV/标准杯展示 |
| record-share | 6 | 跟做记录+重复计数、评分替代标注、实拍≤9张、分享卡生成、档案统计与分筛选 |
| light-community | 7 | 关注取关、评论含图+替代问答嵌套、挑战参与排行、复做榜、举报隐藏阈值 |
| safety-compliance | 7 | 18+注册拦截、过敏原图标标注、酒驾跟做提醒、无酒精切换版本 |

- **验收检查**：
  - [ ] 所有 37 条需求在对应 batch review receipt 中标记为 pass
  - [ ] 双端（iOS + Android）核心流程可走通：注册→添加酒品→匹配配方→跟做→分享
  - [ ] 18+ 年龄验证生效，未成年无法注册
  - [ ] 推荐引擎无自由生成路径，所有结果来自配方库
  - [ ] 搜索支持 ≥200 个中文别名正确映射

## Design Constraints

- **架构约束**：
  - 移动端：React Native + Expo（一套 TS 代码覆盖 iOS+Android）
  - 后端：Node.js + TypeScript + NestJS（模块化，7 大能力独立模块）
  - 数据库：PostgreSQL（主存储 + 全文搜索 + JSONB）+ Redis（缓存/会话）
  - 图像识别：云端 API 优先，结果缓存；条码优先，图像兜底
  - 推荐引擎：规则引擎 + 约束求解，不做 ML 或 LLM 自由生成

- **接口约束**：
  - 前后端通过 RESTful JSON API 通信
  - JWT（access 15min + refresh 7d）认证
  - 7 个跨 Batch 接口契约（IAuthContext, IRecipeSummary, IHomeBarInventory, IMatchResult, IMakingContext, IMakeRecord, FeedItem）
  - `packages/shared/` 共享类型与校验逻辑（ABV 计算、单位换算）

- **依赖约束**：
  - Batch 2（认证）→ Batch 3（配方）→ Batch 4（酒柜）→ Batch 5（推荐）→ Batch 6（制作）→ Batch 7（记录）→ Batch 8（社区）
  - Batch 9（安全合规）横切集成至 Batch 2/3/6/7/8
  - 每 Batch 完成后需 review receipt 为 pass 方可进入下一 Batch

- **数据约束**：
  - 配方库初始种子 ≥ 50 个经典配方
  - 别名库初始覆盖 Top 200 常见酒款
  - 过敏原覆盖 8 大类别（鸡蛋/奶制品/坚果/花生/海鲜/麸质/大豆/亚硫酸盐）
  - 18+ 验证存储出生日期但不做身份证实名

## Execution Plan

full workflow — 先运行 `ssf execution recommend`，按任务量和 wave 策略列出可用执行方式（SDD/Inline/Batch Inline）并推荐一种。用户通过 `--confirm` 选择后执行 `ssf execution plan` 持久化计划。执行计划 JSON 存入 `<change>/.superpowers/sdd/execution-plan.json`，不在本合同中存储。

## Execution Waves

### Wave 1: 项目脚手架与基础设施
- **Wave ID**：w1-scaffold
- **任务**：Task 1.1–1.6（Expo 初始化、NestJS 初始化、共享类型包、Docker Compose、CI 流水线、数据库连接与迁移框架）
- **依赖 wave**：无
- **策略**：serial
- **目标**：可运行的空项目骨架，前后端能启动，数据库可连接
- **输入**：无
- **输出**：`apps/mobile/`、`apps/server/`、`packages/shared/` 目录就绪，`docker-compose.yml` 可启动 PG+Redis，CI 可通过
- **完成标准**：`npx expo start` 成功、`npm run start:dev` 成功、DB 连接成功、CI green
- **Review gate**：`ssf execution review <change-dir> --wave w1 --base <init-sha> --head <wave1-sha> --report <path> --verdict pass|fail`

### Wave 2: 用户认证系统
- **Wave ID**：w2-auth
- **任务**：Task 2.1–2.6（User 实体+迁移、手机号验证码登录、微信 OAuth、Apple ID 登录、18+ 验证、前端登录/注册页）
- **依赖 wave**：w1
- **策略**：serial
- **目标**：用户可注册/登录，18+ 验证生效，JWT 令牌可用
- **输入**：w1 的项目骨架
- **输出**：完整认证链路（手机号+微信+Apple ID），18+ 拦截，前端登录注册页可用
- **完成标准**：全部注册/登录 e2e 测试通过，未成年生日被拒绝，JWT 签发+刷新+守卫正常
- **Review gate**：`ssf execution review <change-dir> --wave w2 --base <wave1-sha> --head <wave2-sha> --report <path> --verdict pass|fail`

### Wave 3: 配方数据模型与基础 CRUD
- **Wave ID**：w3-recipes
- **任务**：Task 3.1–3.5（Recipe/Ingredient 实体+迁移、Alias/Brand 实体+种子、配方 CRUD API、搜索+别名解析、前端配方浏览页）
- **依赖 wave**：w2
- **策略**：serial
- **目标**：配方可创建、浏览、搜索，中文别名可解析
- **输入**：w2 的认证体系
- **输出**：配方 CRUD API 完整可用，拼音/别名搜索命中，≥200 别名种子入库，前端列表+详情页可用
- **完成标准**：CRUD e2e 测试通过，别名搜索单元测试全部通过，种子数据写入验证
- **Review gate**：`ssf execution review <change-dir> --wave w3 --base <wave2-sha> --head <wave3-sha> --report <path> --verdict pass|fail`

### Wave 4: 家庭酒柜
- **Wave ID**：w4-homebar
- **任务**：Task 4.1–4.5（HomeBar 实体+迁移、酒柜 CRUD API、条码查询服务、拍照识别服务、前端酒柜页面）
- **依赖 wave**：w3
- **策略**：serial
- **目标**：用户可搜索/扫码/拍照添加酒品到酒柜，管理库存
- **输入**：w3 的配方+别名数据，w2 的认证
- **输出**：酒柜 CRUD API 可用，条码+拍照识别可用，前端酒柜页面（含扫码/拍照组件）
- **完成标准**：酒柜 CRUD e2e 测试通过，条码查询单测通过，拍照识别单测通过，前端组件测试通过
- **Review gate**：`ssf execution review <change-dir> --wave w4 --base <wave3-sha> --head <wave4-sha> --report <path> --verdict pass|fail`

### Wave 5: 可做酒单 + 受约束推荐
- **Wave ID**：w5-match-recommend
- **任务**：Task 5.1–5.4（库存-配方匹配引擎、购买推荐排序、约束推荐引擎、前端酒单+推荐页）
- **依赖 wave**：w4
- **策略**：serial
- **目标**：自动匹配可做配方、购买推荐、多维度筛选推荐
- **输入**：w4 的酒柜数据，w3 的配方库
- **输出**：匹配引擎 API（full/missing_one/missing_multi）、购买推荐 API、推荐引擎 API（5维度筛选）、前端酒单+推荐页
- **完成标准**：匹配 <200ms（1k配方）、购买推荐排序准确、5维度单独+组合筛选通过、前端组件测试通过
- **Review gate**：`ssf execution review <change-dir> --wave w5 --base <wave4-sha> --head <wave5-sha> --report <path> --verdict pass|fail`

### Wave 6: 分步制作
- **Wave ID**：w6-making
- **任务**：Task 6.1–6.3（Step 实体+迁移、单位换算+ABV 计算逻辑、前端分步制作页面+全部子组件）
- **依赖 wave**：w5
- **策略**：serial
- **目标**：分步制作引导、单位换算、计时器、ABV 展示
- **输入**：w3 的配方+步骤数据
- **输出**：ABV/单位换算核心库，分步制作页面（进度条+步骤卡片+换算+计时+替代+失败+ABV）
- **完成标准**：所有换算组合测试通过、ABV 计算边界值正确、前端全部子组件测试通过
- **Review gate**：`ssf execution review <change-dir> --wave w6 --base <wave5-sha> --head <wave6-sha> --report <path> --verdict pass|fail`

### Wave 7: 记录与分享
- **Wave ID**：w7-record
- **任务**：Task 7.1–7.4（MakeRecord 实体+迁移、记录CRUD+照片上传 API、分享卡生成服务、前端记录+档案+分享卡页面）
- **依赖 wave**：w6
- **策略**：serial
- **目标**：跟做记录、评分、实拍、分享卡、个人档案
- **输入**：w6 的制作上下文，w2 的用户系统
- **输出**：记录 CRUD API、照片上传(OSS)+压缩、分享卡生成、前端跟做记录+档案页
- **完成标准**：记录 e2e 测试通过、照片上传限制生效、分享卡生成视觉正确、前端组件测试通过
- **Review gate**：`ssf execution review <change-dir> --wave w7 --base <wave6-sha> --head <wave7-sha> --report <path> --verdict pass|fail`

### Wave 8: 轻社区
- **Wave ID**：w8-community
- **任务**：Task 8.1–8.6（社交实体+迁移、关注+动态流 API、评论区 API、主题挑战 API、复做榜+创作者、前端社区页面）
- **依赖 wave**：w7
- **策略**：serial
- **目标**：关注、动态流、评论、挑战、排行榜
- **输入**：w7 的跟做记录，w2 的用户系统
- **输出**：关注/取关/动态流/评论（含图+嵌套）/挑战/复做榜 API，前端 Feed+评论+挑战页面
- **完成标准**：社交 e2e 测试通过、评论举报阈值自动隐藏、挑战排行 Sorted Set 正确、前端组件测试通过
- **Review gate**：`ssf execution review <change-dir> --wave w8 --base <wave7-sha> --head <wave8-sha> --report <path> --verdict pass|fail`

### Wave 9: 安全合规集成
- **Wave ID**：w9-safety
- **任务**：Task 9.1–9.3（过敏原实体+种子、安全提示服务、前端安全组件全覆盖）
- **依赖 wave**：w2, w3, w6, w7, w8
- **策略**：serial
- **目标**：全应用安全合规提示覆盖
- **输入**：w3 的配方过敏原数据，用户过敏原设置
- **输出**：过敏原标注、安全提示 API、前端 7 个安全组件集成到对应页面
- **完成标准**：安全提示优先级正确、前端每个安全组件在对应页面渲染且测试通过
- **Review gate**：`ssf execution review <change-dir> --wave w9 --base <wave8-sha> --head <wave9-sha> --report <path> --verdict pass|fail`

## Test Obligations

- **必须先从失败测试开始的行为**：
  - 用户注册（18- 拒绝、无效验证码、重复手机号）
  - 配方搜索（别名命中、拼音不命中、空结果）
  - 库存匹配（full/missing_one/missing_multi 三类）
  - ABV 计算（边界：0%、纯酒精、多基酒混合）
  - 单位换算（30ml↔1oz、1 tsp↔5ml、1 dash↔0.9ml）
  - 评论举报阈值（reportCount ≥5 自动隐藏）

- **必需的边界情况**：
  - 空酒柜时推荐返回全部配方并提示添加酒品
  - 搜索无结果时提示放宽条件
  - 扫码未识别商品时提供手动输入入口
  - 拍照识别置信度低时返回候选列表
  - 无匹配筛选条件时建议放宽
  - 无酒精配方不展示酒驾提醒和饮酒提示
  - 关注用户无新动态时展示热门推荐
  - 过敏原设置为空时不过滤配方

- **回归敏感区域**：
  - 别名解析（新增别名不破坏现有映射）
  - 库存匹配引擎（酒柜变更后缓存失效）
  - ABV 计算（用户调整用量实时重算）
  - 推荐结果（配方库新增/删除后推荐不重复不遗漏）
  - Feed 聚合（取关后动态移除、新记录正常出现）

## Execution Mode

- **可用方式与推荐**：执行时运行 `ssf execution recommend <change-dir> --wave w1:serial:1.1,1.2,1.3,1.4,1.5,1.6 ...` 获取推荐
- **用户确认的模式**：待 DP-4 确认
- **推荐理由 / 项目事实**：9 waves × 48 tasks，建议按 wave 粒度的 Serial 或 Batch Inline 模式
- **非推荐选择的风险确认**：待记录
- **执行计划命令**：`ssf execution plan <change-dir> --mode <selected> --confirm --reason <text> --wave ...`
- **允许的修订**：保留/升级为 SDD，禁止降级
- **计划 revision / artifact hash**：待 `ssf execution plan` 写入

## Verification Dimensions

| 维度 | 状态 | 发现 |
|------|------|------|
| Completeness | Pending | — |
| Correctness | Pending | — |
| Coherence | Pending | — |

**总体结论**：Pending

## Review Gates

- **强制审查点**：每个 Execution Wave 完成后记录 `ssf execution review` 的 review receipt
- **阻塞类别**：前一 wave review receipt 为 fail 或缺失时，后续 wave 不可开始；所有 9 个 wave review receipt 均为 pass 方可 closing
- **收口条件**：每个 wave 的推荐模式（SDD/Inline/Batch Inline）差异不影响 review gate 要求

## Escalation Rules

- **何时回退到 `specifying`**：proposal 范围扩大超出当前 execution-contract 边界、新增 spec 需求现有 contract 未覆盖、用户提出 scope 变更需要重新规划
- **何时回退到 `bridging`**：design 约束变化（如技术栈切换、数据库替换）、contract 引用已不存在的 capabilities、3+ 个 wave 连续 fail
- **何时不得继续实现**：
  - 计划 artifacts 与 contract 不一致（stale）
  - 前一 wave review receipt 缺失或为 fail
  - 执行计划缺失或过期
  - DP-3 未批准
  - 需求未映射（37 条需求与 tasks.md 的映射断裂）
  - 发现推荐引擎有自由生成路径
  - 安全合规链路缺失（18+ 未拦截、酒驾提醒未触发、过敏原未展示）
