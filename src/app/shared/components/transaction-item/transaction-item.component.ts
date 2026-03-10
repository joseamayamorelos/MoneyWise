import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Transaction } from '../../../core/models';

@Component({
    selector: 'app-transaction-item',
    templateUrl: './transaction-item.component.html',
    styleUrls: ['./transaction-item.component.scss'],
    standalone: false
})
export class TransactionItemComponent {
    @Input() transaction!: Transaction;
    @Output() itemClick = new EventEmitter<Transaction>();

    onClick(): void {
        this.itemClick.emit(this.transaction);
    }
}
