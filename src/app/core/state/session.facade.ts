import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Router } from '@angular/router';
import { LocalStorageRepository } from '../data-access/local-storage.repository';
import { User } from '../models';

const USERS_STORAGE_KEY = 'moneywise_users';
const SESSION_STORAGE_KEY = 'moneywise_session';

export interface AuthOperationResult {
    success: boolean;
    error?: string;
}

/**
 * SessionFacade
 *
 * Orquesta la sesión actual del usuario: autenticación,
 * persistencia en almacenamiento local y stream reactivo del
 * estado de sesión.
 */
@Injectable({
    providedIn: 'root'
})
export class SessionFacade {
    private readonly activeUserSubject = new BehaviorSubject<User | null>(null);
    private readonly authenticatedSubject = new BehaviorSubject<boolean>(false);

    readonly activeUser$: Observable<User | null> = this.activeUserSubject.asObservable();
    readonly isAuthenticated$: Observable<boolean> = this.authenticatedSubject.asObservable();

    constructor(
        private readonly storage: LocalStorageRepository,
        private readonly router: Router
    ) {
        // No esperamos al constructor en componentes; la restauración
        // se dispara al instanciar la fachada.
        void this.restorePersistedSession();
    }

    get currentUserSnapshot(): User | null {
        return this.activeUserSubject.value;
    }

    get isAuthenticatedSnapshot(): boolean {
        return this.authenticatedSubject.value;
    }

    async ensureSessionHydrated(): Promise<void> {
        if (this.activeUserSubject.value) {
            return;
        }
        await this.restorePersistedSession();
    }

    async authenticate(email: string, password: string): Promise<AuthOperationResult> {
        const validationError = this.validateCredentials(email, password);
        if (validationError) {
            return { success: false, error: validationError };
        }

        const users = await this.fetchAllUsers();
        const matchedUser = users.find(u => u.email === email && u.password === password);

        if (!matchedUser) {
            return { success: false, error: 'Correo o contraseña incorrectos.' };
        }

        await this.persistSession(matchedUser);
        return { success: true };
    }

    async registerAccount(name: string, email: string, password: string): Promise<AuthOperationResult> {
        const error = this.validateRegistrationPayload(name, email, password);
        if (error) {
            return { success: false, error };
        }

        const users = await this.fetchAllUsers();
        const alreadyExists = users.some(u => u.email === email);

        if (alreadyExists) {
            return { success: false, error: 'Ya existe una cuenta con este correo.' };
        }

        const newUser: User = {
            id: this.createUserId(),
            name,
            email,
            password
        };

        const updatedUsers = [...users, newUser];
        await this.storage.write(USERS_STORAGE_KEY, updatedUsers);
        await this.persistSession(newUser);

        return { success: true };
    }

    async endSession(): Promise<void> {
        await this.storage.delete(SESSION_STORAGE_KEY);
        this.activeUserSubject.next(null);
        this.authenticatedSubject.next(false);
        this.router.navigateByUrl('/auth/login', { replaceUrl: true });
    }

    private async restorePersistedSession(): Promise<void> {
        const existing = await this.storage.read<User>(SESSION_STORAGE_KEY);
        if (!existing) {
            return;
        }

        this.activeUserSubject.next(existing);
        this.authenticatedSubject.next(true);
    }

    private async persistSession(user: User): Promise<void> {
        await this.storage.write(SESSION_STORAGE_KEY, user);
        this.activeUserSubject.next(user);
        this.authenticatedSubject.next(true);
    }

    private async fetchAllUsers(): Promise<User[]> {
        const stored = await this.storage.read<User[]>(USERS_STORAGE_KEY);
        return stored ?? [];
    }

    private validateCredentials(email: string, password: string): string | null {
        if (!email || !password) {
            return 'El correo y la contraseña son obligatorios.';
        }

        if (!this.isValidEmail(email)) {
            return 'El formato del correo no es válido.';
        }

        if (password.length < 6) {
            return 'La contraseña debe tener al menos 6 caracteres.';
        }

        return null;
    }

    private validateRegistrationPayload(name: string, email: string, password: string): string | null {
        if (!name || !email || !password) {
            return 'Todos los campos son obligatorios.';
        }

        if (!this.isValidEmail(email)) {
            return 'El formato del correo no es válido.';
        }

        if (password.length < 6) {
            return 'La contraseña debe tener al menos 6 caracteres.';
        }

        return null;
    }

    private isValidEmail(email: string): boolean {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }

    private createUserId(): string {
        return `${Date.now().toString(36)}${Math.random().toString(36).slice(2)}`;
    }
}

