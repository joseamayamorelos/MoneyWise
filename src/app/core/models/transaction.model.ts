export type TransactionType = 'expense' | 'income';

export type Category =
    | 'food'
    | 'transport'
    | 'housing'
    | 'health'
    | 'entertainment'
    | 'salary'
    | 'other';

export interface Transaction {
    id: string;
    type: TransactionType;
    category: Category;
    date: string;
    amount: number;
    description?: string;
    receipt?: string;
    userId: string;
}
