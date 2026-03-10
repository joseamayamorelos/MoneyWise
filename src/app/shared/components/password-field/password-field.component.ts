import { Component, Input } from '@angular/core';
import { FormGroup } from '@angular/forms';

@Component({
    selector: 'app-password-field',
    templateUrl: './password-field.component.html',
    styleUrls: ['./password-field.component.scss'],
    standalone: false,
})
export class PasswordFieldComponent {
    @Input() formGroup!: FormGroup;
    @Input() controlName!: string;
    @Input() placeholder: string = 'Contraseña';
    @Input() icon: string = 'lock-closed-outline';
    @Input() errors: { [key: string]: string } = {};

    showPassword = false;

    togglePassword(): void {
        this.showPassword = !this.showPassword;
    }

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
