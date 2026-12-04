import { Order } from "../components/OrderCard";

export interface DeliveredOrder extends Order {
  deliveredAt: Date;
  paymentMethod: "cash" | "card" | "debt";
  paidAmount: number;
  notes?: string;
}
