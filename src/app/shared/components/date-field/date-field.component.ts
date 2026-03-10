import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
    selector: 'app-date-field',
    templateUrl: './date-field.component.html',
    styleUrls: ['./date-field.component.scss'],
    standalone: false
})
export class DateFieldComponent {
    @Input() label: string = 'Fecha';
    @Input() value: string = new Date().toISOString();
    @Input() error: string = '';
    @Output() valueChange = new EventEmitter<string>();

    readonly dateId = `date-field-${Math.random().toString(36).slice(2)}`;

    onChange(event: any): void {
        this.valueChange.emit(event.detail.value);
    }
}
