import { Component, Input, Output, EventEmitter } from '@angular/core';

export interface SelectOption {
    value: any;
    label: string;
}

@Component({
    selector: 'app-select-field',
    templateUrl: './select-field.component.html',
    styleUrls: ['./select-field.component.scss'],
    standalone: false
})
export class SelectFieldComponent {
    @Input() label: string = '';
    @Input() options: SelectOption[] = [];
    @Input() value: any = null;
    @Input() error: string = '';
    @Input() disabled: boolean = false;
    @Output() valueChange = new EventEmitter<any>();

    onChange(event: any): void {
        this.valueChange.emit(event.detail.value);
    }
}
