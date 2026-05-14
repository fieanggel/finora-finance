export type AuthUser = {
  id: number;
  name: string;
  email: string;
};

export type AuthResponse = {
  token: string;
  user: AuthUser;
};

export type Transaction = {
  id: number;
  title: string;
  amount: number;
  type: "income" | "expense";
  category: string;
  created_at: string;
  user_id: number;
};

export type DashboardSummary = {
  total_income: number;
  total_expense: number;
  total_balance: number;
};
