export interface ServiceModel {
  id: number;
  name: string;
  description: string;
  category: number;
  price: number;
  duration: number;
  imageUrl: string;
}

export interface ServiceCreateRequest {
  name: string;
  description: string;
  category: number;
  price: number;
  duration: number;
  imageUrl: string;
}
