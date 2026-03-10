import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage-angular';


@Injectable({
    providedIn: 'root'
})
export class LocalStorageRepository {
    private storageInstance: Storage | null = null;

    constructor(private readonly storage: Storage) { }

    private async ensureStorage(): Promise<Storage> {
        if (!this.storageInstance) {
            this.storageInstance = await this.storage.create();
        }
        return this.storageInstance;
    }

    async read<T>(key: string): Promise<T | null> {
        const engine = await this.ensureStorage();
        const value = await engine.get(key);
        return (value ?? null) as T | null;
    }

    async write<T>(key: string, payload: T): Promise<void> {
        const engine = await this.ensureStorage();
        await engine.set(key, payload);
    }

    async delete(key: string): Promise<void> {
        const engine = await this.ensureStorage();
        await engine.remove(key);
    }

    async wipe(): Promise<void> {
        const engine = await this.ensureStorage();
        await engine.clear();
    }
}

