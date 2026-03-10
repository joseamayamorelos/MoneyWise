import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AlertController, LoadingController } from '@ionic/angular';
import { SessionFacade } from '../../core/state/session.facade';

@Component({
    selector: 'app-login',
    templateUrl: './login.page.html',
    styleUrls: ['./login.page.scss'],
    standalone: false,
})
export class LoginPage {
    loginForm: FormGroup;

    constructor(
        private fb: FormBuilder,
        private router: Router,
        private alertCtrl: AlertController,
        private loadingCtrl: LoadingController,
        private sessionFacade: SessionFacade
    ) {
        this.loginForm = this.fb.group({
            email: ['', [Validators.required, Validators.email]],
            password: ['', [Validators.required, Validators.minLength(6)]]
        });
    }

    async onLogin(): Promise<void> {
        if (this.loginForm.invalid) {
            this.loginForm.markAllAsTouched();
            return;
        }

        const loading = await this.loadingCtrl.create({ message: 'Iniciando sesión...' });
        await loading.present();

        const { email, password } = this.loginForm.value;
        const result = await this.sessionFacade.authenticate(email, password);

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

    goToRegister(): void {
        this.router.navigateByUrl('/auth/register');
    }
}
