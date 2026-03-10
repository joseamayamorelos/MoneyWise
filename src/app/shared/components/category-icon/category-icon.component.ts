import { Component, Input } from '@angular/core';
import { Category } from '../../../core/models';

@Component({
    selector: 'app-category-icon',
    templateUrl: './category-icon.component.html',
    styleUrls: ['./category-icon.component.scss'],
    standalone: false
})
export class CategoryIconComponent {
    @Input() category!: Category;
    @Input() size: 'small' | 'medium' = 'medium';
}
