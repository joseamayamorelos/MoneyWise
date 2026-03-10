export interface FinancialSummary {
    currentBalance: number;
    totalMonthlyExpenses: number;
    totalMonthlyIncome: number;
    expensesByCategory: { category: string; amount: number; percentage: number; color: string }[];
}
