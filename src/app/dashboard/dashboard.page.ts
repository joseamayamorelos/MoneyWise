import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { Router } from '@angular/router';
import { FinancialSummary, Transaction } from '../core/models';
import { TransactionStore } from '../core/state/transaction.store';
import { FinancialAnalyticsService } from '../core/domain/financial-analytics.service';
import { SessionFacade } from '../core/state/session.facade';

@Component({
    selector: 'app-dashboard',
    templateUrl: './dashboard.page.html',
    styleUrls: ['./dashboard.page.scss'],
    standalone: false,
})
export class DashboardPage implements OnInit, OnDestroy {
    summary: FinancialSummary = {
        currentBalance: 0,
        totalMonthlyExpenses: 0,
        totalMonthlyIncome: 0,
        expensesByCategory: []
    };
    userName: string = '';
    currentMonth: number = new Date().getMonth();
    currentYear: number = new Date().getFullYear();
    hasTransactions: boolean = false;

    private subscriptions = new Subscription();

    constructor(
        private transactionStore: TransactionStore,
        private analyticsService: FinancialAnalyticsService,
        private sessionFacade: SessionFacade,
        private router: Router
    ) { }

    ngOnInit(): void {
        this.userName = this.sessionFacade.currentUserSnapshot?.name || '';

        const sub = this.transactionStore.transactions$.subscribe((transactions: Transaction[]) => {
            this.hasTransactions = transactions.length > 0;
            this.summary = this.analyticsService.buildMonthlySnapshot(
                transactions,
                this.currentMonth,
                this.currentYear
            );
        });
        this.subscriptions.add(sub);
    }

    ngOnDestroy(): void {
        this.subscriptions.unsubscribe();
    }

    ionViewWillEnter(): void {
        this.transactionStore.refresh();
    }

    async doRefresh(event: any): Promise<void> {
        await this.transactionStore.refresh();
        event.target.complete();
    }

    goToAddTransaction(): void {
        this.router.navigateByUrl('/tabs/transacciones');
    }

    async logout(): Promise<void> {
        await this.sessionFacade.endSession();
    }
}
