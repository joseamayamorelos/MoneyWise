import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AlertController, ModalController, ToastController } from '@ionic/angular';
import { Transaction } from '../../core/models';
import { TransactionStore } from '../../core/state/transaction.store';
import { CATEGORIES } from '../../core/constants/categories.constants';
import { TransactionFormComponent } from '../form/transaction-form.component';

@Component({
    selector: 'app-transaction-detail-page',
    templateUrl: './detail.page.html',
    styleUrls: ['./detail.page.scss'],
    standalone: false
})
export class TransactionDetailPage implements OnInit {
    transaction: Transaction | undefined;

    constructor(
        private route: ActivatedRoute,
        private router: Router,
        private transactionStore: TransactionStore,
        private alertCtrl: AlertController,
        private modalCtrl: ModalController,
        private toastCtrl: ToastController
    ) { }

    ngOnInit(): void {
        this.loadTransaction();
    }

    ionViewWillEnter(): void {
        this.loadTransaction();
    }

    private loadTransaction(): void {
        const id = this.route.snapshot.paramMap.get('id');
        if (id) {
            this.transaction = this.transactionStore.findById(id);
        }
        if (!this.transaction) {
            this.router.navigate(['/tabs/transacciones']);
        }
    }

    get categoryLabel(): string {
        if (!this.transaction) return '';
        const cat = CATEGORIES.find(c => c.value === this.transaction!.category);
        return cat?.label || this.transaction.category;
    }

    get typeLabel(): string {
        if (!this.transaction) return '';
        return this.transaction.type === 'income' ? 'Ingreso' : 'Gasto';
    }

    get toolbarColor(): string {
        return this.transaction?.type === 'income' ? 'success' : 'danger';
    }

    async openEditModal(): Promise<void> {
        if (!this.transaction) return;

        const modal = await this.modalCtrl.create({
            component: TransactionFormComponent,
            componentProps: {
                mode: 'edit',
                transaction: this.transaction
            }
        });

        await modal.present();
        const { data } = await modal.onDidDismiss();
        if (data?.saved) {
            this.transaction = this.transactionStore.findById(this.transaction!.id);
        }
    }

    async confirmDelete(): Promise<void> {
        if (!this.transaction) return;

        const alert = await this.alertCtrl.create({
            header: 'Eliminar Transacción',
            message: '¿Estás seguro de que deseas eliminar esta transacción? Esta acción no se puede deshacer.',
            buttons: [
                {
                    text: 'Cancelar',
                    role: 'cancel'
                },
                {
                    text: 'Eliminar',
                    role: 'destructive',
                    handler: async () => {
                        await this.transactionStore.remove(this.transaction!.id);
                        const toast = await this.toastCtrl.create({
                            message: 'Transacción eliminada.',
                            duration: 2000,
                            color: 'danger',
                            position: 'bottom',
                            icon: 'trash-outline'
                        });
                        toast.present();
                        this.router.navigate(['/tabs/transacciones']);
                    }
                }
            ]
        });

        await alert.present();
    }
}
