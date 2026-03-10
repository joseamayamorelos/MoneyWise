import { NgModule } from '@angular/core';
import { SharedModule } from '../shared/shared.module';
import { TransactionsRoutingModule } from './transactions-routing.module';
import { TransactionListPage } from './list/list.page';
import { TransactionDetailPage } from './detail/detail.page';
import { TransactionFormComponent } from './form/transaction-form.component';

@NgModule({
    declarations: [
        TransactionListPage,
        TransactionDetailPage,
        TransactionFormComponent
    ],
    imports: [
        SharedModule,
        TransactionsRoutingModule
    ]
})
export class TransactionsPageModule { }
