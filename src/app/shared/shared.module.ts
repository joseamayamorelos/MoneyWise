import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { InputFieldComponent } from './components/input-field/input-field.component';
import { PasswordFieldComponent } from './components/password-field/password-field.component';
import { DashboardCardComponent } from './components/dashboard-card/dashboard-card.component';
import { ProgressBarCategoryComponent } from './components/progress-bar-category/progress-bar-category.component';
import { EmptyStateComponent } from './components/empty-state/empty-state.component';
import { TransactionItemComponent } from './components/transaction-item/transaction-item.component';
import { TransactionDetailComponent } from './components/transaction-detail/transaction-detail.component';
import { AmountDisplayComponent } from './components/amount-display/amount-display.component';
import { CategoryBadgeComponent } from './components/category-badge/category-badge.component';
import { CategoryIconComponent } from './components/category-icon/category-icon.component';
import { SelectFieldComponent } from './components/select-field/select-field.component';
import { DateFieldComponent } from './components/date-field/date-field.component';
import { PhotoPreviewComponent } from './components/photo-preview/photo-preview.component';
import { PhotoGalleryModalComponent } from './components/photo-gallery-modal/photo-gallery-modal.component';
import { CurrencyFormatPipe } from './pipes/currency-format.pipe';
import { MonthNamePipe } from './pipes/month-name.pipe';
import { DateFormatPipe } from './pipes/date-format.pipe';
import { CategoryIconPipe } from './pipes/category-icon.pipe';
import { CategoryColorPipe } from './pipes/category-color.pipe';
import { CategoryLabelPipe } from './pipes/category-label.pipe';
import { FilterBarComponent } from './components/filter-bar/filter-bar.component';
import { FilterByTypePipe } from './pipes/filter-by-type.pipe';
import { FilterByCategoryPipe } from './pipes/filter-by-category.pipe';
import { SearchByTextPipe } from './pipes/search-by-text.pipe';
import { PhotoSelectorComponent } from './components/photo-selector/photo-selector.component';

@NgModule({
    declarations: [
        InputFieldComponent,
        PasswordFieldComponent,
        DashboardCardComponent,
        ProgressBarCategoryComponent,
        EmptyStateComponent,
        TransactionItemComponent,
        TransactionDetailComponent,
        AmountDisplayComponent,
        CategoryBadgeComponent,
        CategoryIconComponent,
        SelectFieldComponent,
        DateFieldComponent,
        PhotoPreviewComponent,
        PhotoGalleryModalComponent,
        CurrencyFormatPipe,
        MonthNamePipe,
        DateFormatPipe,
        CategoryIconPipe,
        CategoryColorPipe,
        CategoryLabelPipe,
        FilterBarComponent,
        FilterByTypePipe,
        FilterByCategoryPipe,
        SearchByTextPipe,
        PhotoSelectorComponent
    ],
    imports: [
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        IonicModule
    ],
    exports: [
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        IonicModule,
        InputFieldComponent,
        PasswordFieldComponent,
        DashboardCardComponent,
        ProgressBarCategoryComponent,
        EmptyStateComponent,
        TransactionItemComponent,
        TransactionDetailComponent,
        AmountDisplayComponent,
        CategoryBadgeComponent,
        CategoryIconComponent,
        SelectFieldComponent,
        DateFieldComponent,
        PhotoPreviewComponent,
        PhotoGalleryModalComponent,
        CurrencyFormatPipe,
        MonthNamePipe,
        DateFormatPipe,
        CategoryIconPipe,
        CategoryColorPipe,
        CategoryLabelPipe,
        FilterBarComponent,
        FilterByTypePipe,
        FilterByCategoryPipe,
        SearchByTextPipe,
        PhotoSelectorComponent
    ]
})
export class SharedModule { }

