import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Transaction } from '../models';
import { TransactionStore } from '../state/transaction.store';

/**
 * TransactionService (capa de compatibilidad)
 *
 * Mantiene el contrato público esperado en los requisitos del
 * proyecto pero delega toda la lógica en `TransactionStore`.
 */
@Injectable({
    providedIn: 'root'
})
export class TransactionService {
    constructor(private readonly store: TransactionStore) { }

    get transactions(): Observable<Transaction[]> {
        return this.store.transactions$;
    }

    get currentTransactions(): Transaction[] {
        return this.store.snapshot;
    }

    async loadTransactions(): Promise<void> {
        await this.store.refresh();
    }

    async add(transaction: Omit<Transaction, 'id' | 'userId'>): Promise<void> {
        await this.store.create(transaction);
    }

    async update(transaction: Transaction): Promise<void> {
        await this.store.update(transaction);
    }

    async delete(id: string): Promise<void> {
        await this.store.remove(id);
    }

    getById(id: string): Transaction | undefined {
        return this.store.findById(id);
    }
}

