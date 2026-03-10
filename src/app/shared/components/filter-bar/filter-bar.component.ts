import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { TransactionType, Category } from '../../../core/models';
import { CATEGORIES } from '../../../core/constants/categories.constants';

export interface FilterState {
    searchText: string;
    type: TransactionType | 'all';
    category: Category | 'all';
}

@Component({
    selector: 'app-filter-bar',
    templateUrl: './filter-bar.component.html',
    styleUrls: ['./filter-bar.component.scss'],
    standalone: false
})
export class FilterBarComponent implements OnInit {
    @Input() showCategoryFilter: boolean = true;
    @Output() filterChange = new EventEmitter<FilterState>();

    searchText: string = '';
    selectedType: TransactionType | 'all' = 'all';
    selectedCategory: Category | 'all' = 'all';

    categories = CATEGORIES;

    readonly typeOptions = [
        { value: 'all', label: 'Todos' },
        { value: 'income', label: 'Ingresos' },
        { value: 'expense', label: 'Gastos' }
    ];

    ngOnInit(): void {
        this.emitFilter();
    }

    onSearchChange(event: any): void {
        this.searchText = event.detail.value ?? '';
        this.emitFilter();
    }

    onTypeChange(event: any): void {
        this.selectedType = event.detail.value;
        this.emitFilter();
    }

    onCategoryChange(event: any): void {
        this.selectedCategory = event.detail.value;
        this.emitFilter();
    }

    clearFilters(): void {
        this.searchText = '';
        this.selectedType = 'all';
        this.selectedCategory = 'all';
        this.emitFilter();
    }

    get hasActiveFilters(): boolean {
        return this.searchText.trim() !== '' ||
            this.selectedType !== 'all' ||
            this.selectedCategory !== 'all';
    }

    private emitFilter(): void {
        this.filterChange.emit({
            searchText: this.searchText,
            type: this.selectedType,
            category: this.selectedCategory
        });
    }
}
