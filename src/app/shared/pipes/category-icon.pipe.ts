import { Pipe, PipeTransform } from '@angular/core';
import { CATEGORIES } from '../../core/constants';

@Pipe({
    name: 'categoryIcon',
    standalone: false,
})
export class CategoryIconPipe implements PipeTransform {
    transform(value: string | null | undefined): string {
        if (!value) return 'ellipsis-horizontal-outline';
        const cat = CATEGORIES.find(c => c.value === value);
        return cat?.icon || 'ellipsis-horizontal-outline';
    }
}
