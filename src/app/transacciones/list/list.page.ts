import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { ModalController } from '@ionic/angular';
import { Subscription } from 'rxjs';
import { Transaction, TransactionType, Category } from '../../core/models';
import { TransactionStore } from '../../core/state/transaction.store';
import { TransactionFormComponent } from '../form/transaction-form.component';
import { FilterState } from '../../shared/components/filter-bar/filter-bar.component';

@Component({
    selector: 'app-transaction-list',
    templateUrl: './list.page.html',
    styleUrls: ['./list.page.scss'],
    standalone: false
})
export class TransactionListPage implements OnInit, OnDestroy {
    transactions: Transaction[] = [];
    filterState: FilterState = {
        searchText: '',
        type: 'all',
        category: 'all'
    };

    private subscription!: Subscription;

    constructor(
        private transactionStore: TransactionStore,
        private router: Router,
        private modalCtrl: ModalController
    ) { }

    ngOnInit(): void {
        this.subscription = this.transactionStore.transactions$.subscribe(txns => {
            this.transactions = txns.sort(
                (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
            );
        });
    }

    ionViewWillEnter(): void {
        this.transactionStore.refresh();
    }

    ngOnDestroy(): void {
        this.subscription?.unsubscribe();
    }

    get hasTransactions(): boolean {
        return this.transactions.length > 0;
    }

    get activeSearchText(): string {
        return this.filterState.searchText;
    }

    get activeType(): TransactionType | 'all' {
        return this.filterState.type;
    }

    get activeCategory(): Category | 'all' {
        return this.filterState.category;
    }

    onFilterChange(state: FilterState): void {
        this.filterState = state;
    }

    viewDetail(transaction: Transaction): void {
        this.router.navigate(['/tabs/transacciones/detail', transaction.id]);
    }

    async openAddModal(): Promise<void> {
        const modal = await this.modalCtrl.create({
            component: TransactionFormComponent,
            componentProps: { mode: 'create' }
        });

        await modal.present();
        const { data } = await modal.onDidDismiss();
        if (data?.saved) {
            await this.transactionStore.refresh();
        }
    }

    async doRefresh(event: any): Promise<void> {
        await this.transactionStore.refresh();
        event.target.complete();
    }
}
