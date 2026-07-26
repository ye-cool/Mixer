// @mixer/shared — 共享类型定义
// 前后端协商接口契约

// ============== 用户相关 ==============
export interface IUser {
  id: string;
  phone?: string;
  wechatUnionId?: string | null;
  appleUserId?: string | null;
  nickname: string;
  avatarUrl: string | null;
  birthDate: string; // ISO 8601 date
  isCreatorVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface IAuthContext {
  user: Pick<IUser, 'id' | 'nickname' | 'avatarUrl' | 'birthDate'>;
  accessToken: string;
  isAuthenticated: boolean;
}

// ============== 配方相关 ==============
export type Difficulty = 'easy' | 'medium' | 'hard';
export type RecipeStatus = 'draft' | 'published';
export type IngredientCategory = 'base_spirit' | 'liqueur' | 'mixer' | 'garnish' | 'other';
export type TasteProfile = 'sour' | 'sweet' | 'bitter' | 'umami' | 'salty';
export type AlcoholFeel = 'light' | 'medium' | 'strong';
export type SceneTag = 'party' | 'solo' | 'date' | 'summer_cool' | 'winter_warm';
export type BudgetLevel = 'low' | 'medium' | 'high';
export type UnitSystem = 'metric' | 'imperial';

export interface IIngredient {
  id: string;
  recipeId: string;
  name: string;
  category: IngredientCategory;
  amountMl: number;
  unit: string;
  isOptional: boolean;
  allergenTags: string[];
  nonAlcoholicSubstitute: string | null;
  abvPercent?: number;
}

export interface IRecipeStep {
  id: string;
  recipeId: string;
  stepNumber: number;
  instruction: string;
  imageUrl: string | null;
  durationSeconds: number | null;
  equipmentNeeded: string[];
  equipmentSubstitute: string | null;
  failurePoints: string | null;
  isOptional: boolean;
}

export interface IRecipeSummary {
  id: string;
  name: string;
  imageUrl: string | null;
  difficulty: Difficulty;
  abv: number;
  standardDrinks: number;
  makeCount: number;
  avgRating: number;
  allergens: string[];
  tasteProfile: TasteProfile[];
  alcoholFeel: AlcoholFeel;
  sceneTags: SceneTag[];
  budgetLevel: BudgetLevel;
  creatorNickname: string;
  creatorAvatarUrl: string | null;
}

export interface IRecipeDetail extends IRecipeSummary {
  description: string;
  glassType: string;
  ingredients: IIngredient[];
  steps: IRecipeStep[];
  status: RecipeStatus;
  creatorId: string;
  createdAt: string;
  updatedAt: string;
}

// ============== 酒柜相关 ==============
export type ItemSource = 'search' | 'scan' | 'photo';
export type ItemStatus = 'available' | 'used_up';

export interface IHomeBarItem {
  id: string;
  userId: string;
  ingredientName: string;
  category: IngredientCategory;
  status: ItemStatus;
  source: ItemSource;
  addedAt: string;
}

export interface IHomeBarInventory {
  userId: string;
  items: IHomeBarItem[];
}

// ============== 匹配与推荐 ==============
export type MatchStatus = 'full' | 'missing_one' | 'missing_multi';

export interface IMatchResult {
  recipeId: string;
  recipe: IRecipeSummary;
  matchStatus: MatchStatus;
  missingItems: Array<{ ingredientName: string; category: IngredientCategory }>;
  unlockCount: number;
}

export interface IPurchaseRecommendation {
  ingredientName: string;
  category: IngredientCategory;
  unlockCount: number;
  recipeNames: string[];
}

export interface IRecommendFilter {
  tastes?: TasteProfile[];
  alcoholFeel?: AlcoholFeel;
  abvRange?: 'no_alcohol' | 'low' | 'medium' | 'high';
  budget?: BudgetLevel;
  scene?: SceneTag;
}

// ============== 制作相关 ==============
export interface IMakingContext {
  recipeId: string;
  currentStep: number;
  totalSteps: number;
  unitSystem: UnitSystem;
  substitutions: Record<string, string>;
  adjustments: Record<string, number>;
}

// ============== 记录相关 ==============
export interface IMakeRecord {
  id: string;
  userId: string;
  recipeId: string;
  rating: number;
  photos: string[];
  substitutions: Array<{ original: string; used: string }>;
  notes: string;
  isPublic: boolean;
  createdAt: string;
  user?: {
    nickname: string;
    avatarUrl: string | null;
  };
  recipe?: IRecipeSummary;
}

export interface IUserArchive {
  userId: string;
  madeCount: number;
  wantCount: number;
  records: IMakeRecord[];
}

// ============== 社交相关 ==============
export interface IComment {
  id: string;
  recipeId: string;
  userId: string;
  content: string;
  imageUrl: string | null;
  parentId: string | null;
  isHidden: boolean;
  reportCount: number;
  createdAt: string;
  user: {
    nickname: string;
    avatarUrl: string | null;
    isCreatorVerified: boolean;
  };
  replies?: IComment[];
}

export interface IChallenge {
  id: string;
  title: string;
  description: string;
  coverImageUrl: string | null;
  startDate: string;
  endDate: string;
  status: 'upcoming' | 'active' | 'ended';
  entryCount: number;
}

export interface IChallengeEntry {
  id: string;
  challengeId: string;
  userId: string;
  recordId: string;
  record: IMakeRecord;
  createdAt: string;
}

export interface IFeedItem {
  id: string;
  type: 'make_record' | 'challenge_entry' | 'popular_recipe';
  user: {
    id: string;
    nickname: string;
    avatarUrl: string | null;
    isCreatorVerified: boolean;
  };
  record?: IMakeRecord;
  challenge?: IChallenge;
  recipe?: IRecipeSummary;
  createdAt: string;
}

// ============== 安全合规 ==============
export interface ISafetyNotice {
  type: 'alcohol_info' | 'moderate_drinking' | 'dui_reminder' | 'pregnancy_warning' | 'medication_warning' | 'allergen_warning';
  priority: number;
  message: string;
  detailUrl?: string;
}

export interface IAllergen {
  id: string;
  name: string;
  icon: string;
}

export interface INonAlcoholicAlternative {
  recipeId: string;
  substitutions: Array<{
    original: string;
    substitute: string;
    flavorNote: string;
  }>;
  adjustedAbv: number;
  adjustedStandardDrinks: number;
}
