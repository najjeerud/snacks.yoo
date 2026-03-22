export interface Product {
  id: number;
  name: string;
  price: number;
  displayPrice: string;
  tag: string;
  img: string;
  fallback: string;
}

export interface CartItem extends Product {
  quantity: number;
}
