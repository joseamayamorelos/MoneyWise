import { Component, Input } from '@angular/core';
import { TransactionType } from '../../../core/models';

@Component({
    selector: 'app-amount-display',
    templateUrl: './amount-display.component.html',
    styleUrls: ['./amount-display.component.scss'],
    standalone: false
})
export class AmountDisplayComponent {
    @Input() amount: number = 0;
    @Input() type: TransactionType = 'expense';
    @Input() size: 'sm' | 'md' | 'lg' = 'md';
    @Input() showSign: boolean = true;

    get sign(): string {
        if (!this.showSign) return '';
        return this.type === 'income' ? '+' : '-';
    }
}
