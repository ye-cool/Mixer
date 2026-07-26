import { IsArray, IsString } from 'class-validator';

export class SetAllergensDto {
  @IsArray()
  @IsString({ each: true })
  allergens: string[];
}
