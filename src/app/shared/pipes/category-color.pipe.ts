import { Pipe, PipeTransform } from '@angular/core';
import { CATEGORIES } from '../../core/constants';

@Pipe({
    name: 'categoryColor',
    standalone: false,
})
export class CategoryColorPipe implements PipeTransform {
    transform(value: string | null | undefined): string {
        if (!value) return '#A8A8A8';
        const cat = CATEGORIES.find(c => c.value === value);
        return cat?.color || '#A8A8A8';
    }
}
