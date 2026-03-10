import { Pipe, PipeTransform } from '@angular/core';
import { Transaction } from '../../core/models';
import { CATEGORIES } from '../../core/constants/categories.constants';

@Pipe({
    name: 'searchByText',
    standalone: false
})
export class SearchByTextPipe implements PipeTransform {
    transform(transactions: Transaction[], query: string): Transaction[] {
        if (!transactions || !query?.trim()) return transactions;

        const term = query.toLowerCase().trim();
        return transactions.filter(t => {
            const descriptionMatch = t.description?.toLowerCase().includes(term);
            const categoryInfo = CATEGORIES.find(c => c.value === t.category);
            const categoryMatch = categoryInfo?.label.toLowerCase().includes(term);
            return descriptionMatch || categoryMatch;
        });
    }
}
