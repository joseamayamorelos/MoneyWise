import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { LocalStorageRepository } from '../data-access/local-storage.repository';
import { SessionFacade } from './session.facade';
import { Transaction } from '../models';

const TRANSACTIONS_STORAGE_KEY = 'moneywise_transactions';

/**
 * TransactionStore
 *
 * Mantiene en memoria la colección de transacciones del usuario actual
 * y coordina su persistencia en el almacenamiento local.
 */
@Injectable({
    providedIn: 'root'
})
export class TransactionStore {
    private readonly transactionsSubject = new BehaviorSubject<Transaction[]>([]);

    readonly transactions$: Observable<Transaction[]> = this.transactionsSubject.asObservable();

    constructor(
        private readonly storage: LocalStorageRepository,
        private readonly session: SessionFacade
    ) {
        void this.refresh();
    }

    get snapshot(): Transaction[] {
        return this.transactionsSubject.value;
    }

    async refresh(): Promise<void> {
        const userId = this.session.currentUserSnapshot?.id;
        if (!userId) {
            this.transactionsSubject.next([]);
            return;
        }

        const allTransactions = await this.readAllTransactions();
        const userTransactions = allTransactions.filter(tx => tx.userId === userId);
        this.transactionsSubject.next(userTransactions);
    }

    async create(transaction: Omit<Transaction, 'id' | 'userId'>): Promise<void> {
        const userId = this.session.currentUserSnapshot?.id;
        if (!userId) {
            return;
        }

        const newTransaction: Transaction = {
            ...transaction,
            id: this.buildId(),
            userId
        };

        const all = await this.readAllTransactions();
        all.push(newTransaction);
        await this.storage.write(TRANSACTIONS_STORAGE_KEY, all);
        await this.refresh();
    }

    async update(transaction: Transaction): Promise<void> {
        const all = await this.readAllTransactions();
        const index = all.findIndex(t => t.id === transaction.id);
        if (index === -1) {
            return;
        }

        const updated = [...all];
        updated[index] = transaction;
        await this.storage.write(TRANSACTIONS_STORAGE_KEY, updated);
        await this.refresh();
    }

    async remove(id: string): Promise<void> {
        const all = await this.readAllTransactions();
        const remaining = all.filter(t => t.id !== id);
        await this.storage.write(TRANSACTIONS_STORAGE_KEY, remaining);
        await this.refresh();
    }

    findById(id: string): Transaction | undefined {
        return this.snapshot.find(t => t.id === id);
    }

    private async readAllTransactions(): Promise<Transaction[]> {
        const stored = await this.storage.read<Transaction[]>(TRANSACTIONS_STORAGE_KEY);
        return stored ?? [];
    }

    private buildId(): string {
        return `${Date.now().toString(36)}${Math.random().toString(36).slice(2)}`;
    }
}

