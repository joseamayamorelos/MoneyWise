import { Injectable } from '@angular/core';
import { FinancialAnalyticsService } from '../domain/financial-analytics.service';
import { Transaction, FinancialSummary } from '../models';

/**
 * AnalyticsService (capa de compatibilidad)
 *
 * Reexpone la API de cálculo de resúmenes financieros utilizando
 * internamente `FinancialAnalyticsService`.
 */
@Injectable({
    providedIn: 'root'
})
export class AnalyticsService {
    constructor(private readonly analytics: FinancialAnalyticsService) { }

    calculateSummary(
        transactions: Transaction[],
        month?: number,
        year?: number
    ): FinancialSummary {
        return this.analytics.buildMonthlySnapshot(transactions, month, year);
    }
}

