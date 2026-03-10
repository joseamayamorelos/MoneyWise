import { Component, Input } from '@angular/core';
import { FormGroup } from '@angular/forms';

@Component({
    selector: 'app-input-field',
    templateUrl: './input-field.component.html',
    styleUrls: ['./input-field.component.scss'],
    standalone: false,
})
export class InputFieldComponent {
    @Input() formGroup!: FormGroup;
    @Input() controlName!: string;
    @Input() type: string = 'text';
    @Input() placeholder: string = '';
    @Input() icon: string = '';
    @Input() autocomplete: string = 'off';
    @Input() errors: { [key: string]: string } = {};

    get control() {
        return this.formGroup.get(this.controlName);
    }

    get showErrors(): boolean {
        return !!(this.control?.touched && this.control?.invalid);
    }

    get activeError(): string | null {
        if (!this.control?.errors) return null;
        const firstKey = Object.keys(this.control.errors)[0];
        return this.errors[firstKey] || null;
    }
}
