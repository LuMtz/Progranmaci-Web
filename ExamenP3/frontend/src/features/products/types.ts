export interface Product {
  id: number
  name: string
  description: string
  price: number
  stock: number
  imageUrl: string | null
}

export interface ProductsResponse {
  data: Product[]
  page: number
  limit: number
  count: number
}

export interface Offer {
  id: number;
  name: string;
  code: string;
  discountPercentage: number;
  isUsed: boolean;
}
