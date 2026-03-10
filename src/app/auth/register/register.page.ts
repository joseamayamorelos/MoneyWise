import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AlertController, LoadingController } from '@ionic/angular';
import { SessionFacade } from '../../core/state/session.facade';

@Component({
    selector: 'app-register',
    templateUrl: './register.page.html',
    styleUrls: ['./register.page.scss'],
    standalone: false,
})
export class RegisterPage {
    registerForm: FormGroup;

    constructor(
        private fb: FormBuilder,
        private router: Router,
        private alertCtrl: AlertController,
        private loadingCtrl: LoadingController,
        private sessionFacade: SessionFacade
    ) {
        this.registerForm = this.fb.group({
            name: ['', [Validators.required, Validators.minLength(2)]],
            email: ['', [Validators.required, Validators.email]],
            password: ['', [Validators.required, Validators.minLength(6)]]
        });
    }

    async onRegister(): Promise<void> {
        if (this.registerForm.invalid) {
            this.registerForm.markAllAsTouched();
            return;
        }

        const loading = await this.loadingCtrl.create({ message: 'Creando cuenta...' });
        await loading.present();

        const { name, email, password } = this.registerForm.value;
        const result = await this.sessionFacade.registerAccount(name, email, password);

        await loading.dismiss();

        if (result.success) {
            this.router.navigateByUrl('/tabs/dashboard', { replaceUrl: true });
        } else {
            const alert = await this.alertCtrl.create({
                header: 'Error',
                message: result.error,
                buttons: ['Aceptar']
            });
            await alert.present();
        }
    }

    goToLogin(): void {
        this.router.navigateByUrl('/auth/login');
    }
}
