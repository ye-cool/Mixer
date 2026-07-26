import {
  IsString, IsOptional, IsArray, IsBoolean, IsEnum, MaxLength,
  ValidateNested, IsNumber, Min,
} from 'class-validator';
import { Type } from 'class-transformer';

export class IngredientDto {
  @IsString() @MaxLength(100)
  name: string;

  @IsString() @IsOptional()
  category?: string;

  @IsNumber() @Min(0)
  amountMl: number;

  @IsString() @IsOptional()
  unit?: string;

  @IsNumber() @IsOptional() @Min(0)
  abvPercent?: number;

  @IsBoolean() @IsOptional()
  isOptional?: boolean;

  @IsArray() @IsOptional()
  allergenTags?: string[];

  @IsString() @IsOptional()
  nonAlcoholicSubstitute?: string;
}

export class StepDto {
  @IsString()
  instruction: string;

  @IsString() @IsOptional()
  imageUrl?: string;

  @IsNumber() @IsOptional()
  durationSeconds?: number;

  @IsArray() @IsOptional()
  equipmentNeeded?: string[];

  @IsString() @IsOptional()
  equipmentSubstitute?: string;

  @IsString() @IsOptional()
  failurePoints?: string;

  @IsBoolean() @IsOptional()
  isOptional?: boolean;
}

export class CreateRecipeDto {
  @IsString() @MaxLength(100)
  name: string;

  @IsString() @IsOptional()
  description?: string;

  @IsString() @IsOptional()
  imageUrl?: string;

  @IsString() @IsOptional()
  difficulty?: string;

  @IsString() @IsOptional()
  glassType?: string;

  @IsArray() @IsOptional()
  tasteProfile?: string[];

  @IsString() @IsOptional()
  alcoholFeel?: string;

  @IsArray() @IsOptional()
  sceneTags?: string[];

  @IsString() @IsOptional()
  budgetLevel?: string;

  @IsString() @IsOptional()
  status?: string;

  @IsBoolean() @IsOptional()
  isPublic?: boolean;

  @IsArray() @ValidateNested({ each: true }) @Type(() => IngredientDto) @IsOptional()
  ingredients?: IngredientDto[];

  @IsArray() @ValidateNested({ each: true }) @Type(() => StepDto) @IsOptional()
  steps?: StepDto[];
}
