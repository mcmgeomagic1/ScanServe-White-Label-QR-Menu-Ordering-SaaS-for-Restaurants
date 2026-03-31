export interface Table {
  id?: string;

  restaurantId: string;

  name: string; // "Table 1", "VIP 2"
  number: number;

  qrCode: string; // unique code for scanning

  isActive: boolean;

  createdAt: number;
  updatedAt?: number;
}