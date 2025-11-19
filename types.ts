export enum Category {
  BURGER = 'Burgers',
  SIDES = 'Sides',
  DRINKS = 'Drinks'
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  image: string;
  calories: number;
  spicy?: boolean;
  vegetarian?: boolean;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface AIRecommendation {
  recommendedItemIds: string[];
  reasoning: string;
}
