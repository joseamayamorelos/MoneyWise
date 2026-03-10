import { Injectable } from '@angular/core';
import { LocalStorageRepository } from '../data-access/local-storage.repository';

/**
 * StorageService (capa de compatibilidad)
 *
 * Conserva el nombre y la forma general requeridos, pero
 * internamente utiliza `LocalStorageRepository` como única
 * implementación de acceso a datos.
 */
@Injectable({
    providedIn: 'root'
})
export class StorageService {
    constructor(private readonly repository: LocalStorageRepository) { }

    async init(): Promise<void> {
        // La inicialización es perezosa en LocalStorageRepository;
        // este método se conserva sólo por compatibilidad.
        await this.repository.read('__probe__');
    }

    async get<T>(key: string): Promise<T | null> {
        return this.repository.read<T>(key);
    }

    async set<T>(key: string, value: T): Promise<void> {
        await this.repository.write(key, value);
    }

    async remove(key: string): Promise<void> {
        await this.repository.delete(key);
    }

    async clear(): Promise<void> {
        await this.repository.wipe();
    }
}

