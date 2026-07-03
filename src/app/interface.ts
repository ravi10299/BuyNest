export interface SellerData {
  id?: number;
  name: string;
  email: string;
  password: string;
}

export interface Login {
  email: string;
  password: string;
}

export interface ProductsData {
  id?: number;
  name: string;
  price: number;
  description: string;
  category: string;
  imageUrl: string;
  quantity: undefined | number;
}

export interface userData {
  id?: number;
  name: string;
  email: string;
  password: string;
}
