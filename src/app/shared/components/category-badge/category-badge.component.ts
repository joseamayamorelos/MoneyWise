import { Component, Input } from '@angular/core';
import { Category } from '../../../core/models';

@Component({
    selector: 'app-category-badge',
    templateUrl: './category-badge.component.html',
    styleUrls: ['./category-badge.component.scss'],
    standalone: false
})
export class CategoryBadgeComponent {
    @Input() category!: Category;
    @Input() showLabel: boolean = true;
    @Input() size: 'sm' | 'md' | 'lg' = 'md';
}
