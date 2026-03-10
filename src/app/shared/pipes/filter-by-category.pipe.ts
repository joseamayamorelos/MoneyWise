import { Pipe, PipeTransform } from '@angular/core';
import { Transaction, Category } from '../../core/models';

@Pipe({
    name: 'filterByCategory',
    standalone: false
})
export class FilterByCategoryPipe implements PipeTransform {
    transform(transactions: Transaction[], category: Category | 'all'): Transaction[] {
        if (!transactions || category === 'all') return transactions;
        return transactions.filter(t => t.category === category);
    }
}
