import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { SessionFacade, AuthOperationResult } from '../state/session.facade';
import { User } from '../models';

/**
 * AuthService (capa de compatibilidad)
 *
 * Proporciona la API solicitada en los requisitos del proyecto,
 * delegando toda la lógica real de autenticación en `SessionFacade`.
 */
@Injectable({
    providedIn: 'root'
})
export class AuthService {
    constructor(private readonly session: SessionFacade) { }

    get user(): Observable<User | null> {
        return this.session.activeUser$;
    }

    get authenticated(): Observable<boolean> {
        return this.session.isAuthenticated$;
    }

    get currentUserValue(): User | null {
        return this.session.currentUserSnapshot;
    }

    get isAuthenticatedValue(): boolean {
        return this.session.isAuthenticatedSnapshot;
    }

    async loadSession(): Promise<void> {
        await this.session.ensureSessionHydrated();
    }

    async login(email: string, password: string): Promise<AuthOperationResult> {
        return this.session.authenticate(email, password);
    }

    async register(name: string, email: string, password: string): Promise<AuthOperationResult> {
        return this.session.registerAccount(name, email, password);
    }

    async logout(): Promise<void> {
        await this.session.endSession();
    }
}

