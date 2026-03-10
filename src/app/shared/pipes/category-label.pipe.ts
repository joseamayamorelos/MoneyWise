import { Pipe, PipeTransform } from '@angular/core';
import { Category } from '../../core/models';
import { CATEGORIES } from '../../core/constants/categories.constants';

@Pipe({
    name: 'categoryLabel',
    standalone: false
})
export class CategoryLabelPipe implements PipeTransform {
    transform(category: Category): string {
        const found = CATEGORIES.find(c => c.value === category);
        return found?.label || category;
    }
}
