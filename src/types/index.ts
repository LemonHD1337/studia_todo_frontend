export interface Category {
  id: string;
  name: string;
  createdAt: string;
  updatedAt?: string;
}

export interface CategoryWithColor extends Category {
  color: string;
}

export interface CreateCategoryDto {
  name: string;
}

export interface CategoryColorMapping {
  [categoryId: string]: string;
}

