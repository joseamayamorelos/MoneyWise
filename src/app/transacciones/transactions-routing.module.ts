import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TransactionListPage } from './list/list.page';
import { TransactionDetailPage } from './detail/detail.page';

const routes: Routes = [
    {
        path: '',
        component: TransactionListPage
    },
    {
        path: 'detail/:id',
        component: TransactionDetailPage
    }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class TransactionsRoutingModule { }
