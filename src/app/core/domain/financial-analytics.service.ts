import { Injectable } from '@angular/core';
import { Transaction, FinancialSummary } from '../models';
import { CATEGORIES } from '../constants';

/**
 * FinancialAnalyticsService
 *
 * Servicio de dominio encargado de derivar métricas financieras
 * (saldos, totales mensuales, distribución por categorías) a partir
 * de la lista de transacciones crudas.
 */
@Injectable({
    providedIn: 'root'
})
export class FinancialAnalyticsService {

    buildMonthlySnapshot(
        source: Transaction[],
        month?: number,
        year?: number
    ): FinancialSummary {
        const today = new Date();
        const targetMonth = month ?? today.getMonth();
        const targetYear = year ?? today.getFullYear();

        const scopedTransactions = source.filter(transaction => {
            const txDate = new Date(transaction.date);
            return txDate.getMonth() === targetMonth && txDate.getFullYear() === targetYear;
        });

        const monthIncome = this.sumByType(scopedTransactions, 'income');
        const monthExpenses = this.sumByType(scopedTransactions, 'expense');

        const accumulatedIncome = this.sumByType(source, 'income');
        const accumulatedExpenses = this.sumByType(source, 'expense');

        const runningBalance = accumulatedIncome - accumulatedExpenses;
        const expensesBreakdown = this.mapExpensesByCategory(scopedTransactions, monthExpenses);

        return {
            currentBalance: runningBalance,
            totalMonthlyExpenses: monthExpenses,
            totalMonthlyIncome: monthIncome,
            expensesByCategory: expensesBreakdown
        };
    }

    private sumByType(transactions: Transaction[], type: Transaction['type']): number {
        return transactions
            .filter(tx => tx.type === type)
            .reduce((total, tx) => total + tx.amount, 0);
    }

    private mapExpensesByCategory(
        transactions: Transaction[],
        totalExpenses: number
    ): FinancialSummary['expensesByCategory'] {
        const onlyExpenses = transactions.filter(tx => tx.type === 'expense');

        const aggregated = onlyExpenses.reduce<Record<string, number>>((accumulator, tx) => {
            const current = accumulator[tx.category] ?? 0;
            accumulator[tx.category] = current + tx.amount;
            return accumulator;
        }, {});

        return Object.entries(aggregated)
            .map(([categoryKey, amount]) => {
                const definition = CATEGORIES.find(category => category.value === categoryKey);
                const ratio = totalExpenses > 0 ? (amount / totalExpenses) * 100 : 0;

                return {
                    category: definition?.label ?? categoryKey,
                    amount,
                    percentage: ratio,
                    color: definition?.color ?? '#A8A8A8'
                };
            })
            .sort((left, right) => right.amount - left.amount);
    }
}

