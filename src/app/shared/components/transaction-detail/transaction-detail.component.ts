import { Component, Input, Output, EventEmitter } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { Transaction } from '../../../core/models';
import { CATEGORIES } from '../../../core/constants/categories.constants';
import { PhotoGalleryModalComponent } from '../photo-gallery-modal/photo-gallery-modal.component';

@Component({
    selector: 'app-transaction-detail',
    templateUrl: './transaction-detail.component.html',
    styleUrls: ['./transaction-detail.component.scss'],
    standalone: false
})
export class TransactionDetailComponent {
    @Input() transaction!: Transaction;
    @Output() onEdit = new EventEmitter<Transaction>();
    @Output() onDelete = new EventEmitter<Transaction>();

    constructor(private modalCtrl: ModalController) { }

    get categoryLabel(): string {
        const cat = CATEGORIES.find(c => c.value === this.transaction?.category);
        return cat?.label || this.transaction?.category || '';
    }

    get typeLabel(): string {
        return this.transaction?.type === 'income' ? 'Ingreso' : 'Gasto';
    }

    editTransaction(): void {
        this.onEdit.emit(this.transaction);
    }

    deleteTransaction(): void {
        this.onDelete.emit(this.transaction);
    }

    async openPhoto(): Promise<void> {
        if (!this.transaction?.receipt) return;
        const modal = await this.modalCtrl.create({
            component: PhotoGalleryModalComponent,
            componentProps: {
                fotos: [this.transaction.receipt],
                fotoInicial: 0
            }
        });
        await modal.present();
    }
}
