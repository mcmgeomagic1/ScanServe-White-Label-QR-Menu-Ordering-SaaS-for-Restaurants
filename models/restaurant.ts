export interface Restaurant {
  id?: string;

  name: string;
  ownerId: string;

  address?: {
    street?: string;
    city?: string;
    country?: string;
  };

  theme?: {
    primaryColor?: string;
    font?: string;
  };

  createdAt: number;
  isActive: boolean;
}