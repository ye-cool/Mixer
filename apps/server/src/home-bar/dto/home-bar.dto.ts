export class AddItemDto {
  ingredientName: string;
  category?: string;
  source?: 'search' | 'scan' | 'photo';
}

export class UpdateStatusDto {
  status: 'available' | 'used_up';
}
