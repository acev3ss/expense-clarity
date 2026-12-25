export interface Expense {
  id: string;
  date: string;
  cents: number;
  category: string;
  note: string;
}

export interface Data {
  expenses: Expense[];
  categories: string[];
}

export type Change = (update: (data: Data) => Data) => void;
