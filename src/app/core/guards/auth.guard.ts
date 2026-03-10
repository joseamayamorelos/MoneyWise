import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { SessionFacade } from '../state/session.facade';

@Injectable({
    providedIn: 'root'
})
export class AuthGuard implements CanActivate {
    constructor(
        private sessionFacade: SessionFacade,
        private router: Router
    ) { }

    async canActivate(): Promise<boolean> {
        await this.sessionFacade.ensureSessionHydrated();

        if (this.sessionFacade.isAuthenticatedSnapshot) {
            return true;
        }

        this.router.navigateByUrl('/auth/login', { replaceUrl: true });
        return false;
    }
}
