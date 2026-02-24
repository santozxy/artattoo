export interface Expense {
  id: string;
  name: string;
  description: string;
  amount: number;
  date: Date;
  type: "fixed" | "variable";
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateExpense {
  name: string;
  description: string;
  amount: number;
  date: Date;
  type: "fixed" | "variable";
}

export interface UpdateExpense {
  id: string;
  name?: string;
  description?: string;
  amount?: number;
  date?: Date;
  type?: "fixed" | "variable";
}
