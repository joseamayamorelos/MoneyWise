import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { LoadingController, ModalController, ToastController } from '@ionic/angular';
import { Transaction, TransactionType, Category } from '../../core/models';
import { TransactionStore } from '../../core/state/transaction.store';
import { CATEGORIES, TRANSACTION_TYPES, CategoryInfo } from '../../core/constants/categories.constants';

@Component({
    selector: 'app-transaction-form',
    templateUrl: './transaction-form.component.html',
    styleUrls: ['./transaction-form.component.scss'],
    standalone: false
})
export class TransactionFormComponent implements OnInit {
    @Input() mode: 'create' | 'edit' = 'create';
    @Input() transaction?: Transaction;

    form!: FormGroup;
    categories: CategoryInfo[] = CATEGORIES;
    transactionTypes = TRANSACTION_TYPES;
    displayAmount: string = '';

    constructor(
        private fb: FormBuilder,
        private modalCtrl: ModalController,
        private transactionStore: TransactionStore,
        private loadingCtrl: LoadingController,
        private toastCtrl: ToastController
    ) { }

    ngOnInit(): void {
        this.initForm();
    }

    get isEdit(): boolean {
        return this.mode === 'edit';
    }

    get title(): string {
        return this.isEdit ? 'Editar Transacción' : 'Nueva Transacción';
    }

    private initForm(): void {
        const now = new Date().toISOString();
        let initialAmount = this.transaction?.amount || null;

        if (initialAmount) {
             const parts = initialAmount.toString().split('.');
             parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
             this.displayAmount = parts.join('.');
        }

        this.form = this.fb.group({
            type: [this.transaction?.type || 'expense', [Validators.required]],
            category: [this.transaction?.category || 'food', [Validators.required]],
            amount: [initialAmount, [Validators.required, Validators.min(0.01)]],
            description: [this.transaction?.description || ''],
            date: [this.transaction?.date || now, [Validators.required]],
            receipt: [this.transaction?.receipt || null]
        });
    }

    onTypeChange(event: any): void {
        this.form.patchValue({ type: event.detail.value });
    }

    onAmountInput(event: any): void {
        const input = event.target;
        let val = input.value;
        
        if (!val) {
             this.form.patchValue({ amount: null });
             this.displayAmount = '';
             input.value = '';
             return;
        }

        // Clean value to keep only numbers and one dot
        let cleanText = val.toString().replace(/[^0-9.]/g, '');
        const dotIndex = cleanText.indexOf('.');
        if (dotIndex !== -1) {
             cleanText = cleanText.substring(0, dotIndex + 1) + cleanText.substring(dotIndex + 1).replace(/\./g, '');
             const parts = cleanText.split('.');
             cleanText = parts[0] + '.' + parts[1].substring(0, 2);
        }

        // Format with commas
        const parts = cleanText.split('.');
        parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
        const formatted = parts.join('.');

        this.displayAmount = formatted;
        input.value = formatted;
        
        const numValue = parseFloat(cleanText);
        this.form.patchValue({ amount: isNaN(numValue) ? null : numValue }, { emitEvent: false });
        this.form.get('amount')?.markAsTouched();
    }

    onPhotoSelected(dataUrl: string | null): void {
        this.form.patchValue({ receipt: dataUrl });
    }

    get receiptValue(): string | null {
        return this.form.get('receipt')?.value || null;
    }

    async save(): Promise<void> {
        if (this.form.invalid) {
            this.form.markAllAsTouched();
            return;
        }

        const loading = await this.loadingCtrl.create({ message: 'Guardando...' });
        await loading.present();

        const formValue = this.form.value;

        try {
            if (this.isEdit && this.transaction) {
                const updated: Transaction = {
                    ...this.transaction,
                    type: formValue.type as TransactionType,
                    category: formValue.category as Category,
                    amount: Number(formValue.amount),
                    description: formValue.description || undefined,
                    date: formValue.date,
                    receipt: formValue.receipt || undefined
                };
                await this.transactionStore.update(updated);
            } else {
                await this.transactionStore.create({
                    type: formValue.type as TransactionType,
                    category: formValue.category as Category,
                    amount: Number(formValue.amount),
                    description: formValue.description || undefined,
                    date: formValue.date,
                    receipt: formValue.receipt || undefined
                });
            }

            await loading.dismiss();

            const toast = await this.toastCtrl.create({
                message: this.isEdit ? 'Transacción actualizada.' : 'Transacción guardada.',
                duration: 2000,
                color: 'success',
                position: 'bottom',
                icon: 'checkmark-circle-outline'
            });
            toast.present();

            this.modalCtrl.dismiss({ saved: true });
        } catch {
            await loading.dismiss();
        }
    }

    cancel(): void {
        this.modalCtrl.dismiss();
    }

    hasError(controlName: string, errorName: string): boolean {
        const control = this.form.get(controlName);
        return !!control && control.hasError(errorName) && control.touched;
    }
}
