import { Pipe, PipeTransform } from '@angular/core';
import { Transaction, TransactionType } from '../../core/models';

@Pipe({
    name: 'filterByType',
    standalone: false
})
export class FilterByTypePipe implements PipeTransform {
    transform(transactions: Transaction[], type: TransactionType | 'all'): Transaction[] {
        if (!transactions || type === 'all') return transactions;
        return transactions.filter(t => t.type === type);
    }
}
