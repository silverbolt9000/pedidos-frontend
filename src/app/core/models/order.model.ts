export interface OrderItem {
  product: string;
  productName?: string;
  unitPrice?: number;
  quantity: number;
  subtotal?: number;
}

export interface Order {
  _id?: string;
  orderNumber?: string;
  customerName: string;
  items: OrderItem[];
  total?: number;
  status?: string;
  createdAt?: Date;
}
