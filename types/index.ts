export interface ItemRecord {
  id: string;
  name: string;
  quantity: number;
  price: number;
  total: number;
  date: string; // ISO string
  createdAt: number; // timestamp
}

export interface Person {
  id: string;
  name: string;
  balance: number;
  createdAt: number;
}

export type TransactionType = "add" | "take";

export interface Transaction {
  id: string;
  personId: string;
  amount: number;
  type: TransactionType;
  date: string; // ISO string
  createdAt: number;
  note: string;
}
