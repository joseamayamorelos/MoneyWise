import { Component, Input } from '@angular/core';

@Component({
    selector: 'app-dashboard-card',
    templateUrl: './dashboard-card.component.html',
    styleUrls: ['./dashboard-card.component.scss'],
    standalone: false,
})
export class DashboardCardComponent {
    @Input() title: string = '';
    @Input() amount: number = 0;
    @Input() type: 'income' | 'expense' | 'balance' = 'balance';
    @Input() icon: string = 'cash-outline';
    @Input() layout: 'row' | 'column' = 'row';

    get colorClass(): string {
        return `mw-text-${this.type}`;
    }

    get bgClass(): string {
        return `mw-bg-${this.type}`;
    }
}
