import { Component, Input } from '@angular/core';

@Component({
    selector: 'app-progress-bar-category',
    templateUrl: './progress-bar-category.component.html',
    styleUrls: ['./progress-bar-category.component.scss'],
    standalone: false,
})
export class ProgressBarCategoryComponent {
    @Input() category: string = '';
    @Input() percentage: number = 0;
    @Input() color: string = '#A8A8A8';
    @Input() amount: number = 0;

    get progressValue(): number {
        return Math.min(this.percentage / 100, 1);
    }
}
