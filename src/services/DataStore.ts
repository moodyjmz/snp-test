import type { CreateDataStoreCard, DataStoreCard } from '../types/data-store';

// to better simulate real async behavior
// forcing the rest of the app to handle promises by default
// in this instance, we don't make this optional
// in other uses this would be configurable
const simulatedDelay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
const defaultDelay: number = 200;

export class DataStoreService {
    // use a map to simplify actions
    private data: Map<string, DataStoreCard>;

    constructor() {
        this.data = new Map<string, DataStoreCard>();
    }

    async setItem(value: CreateDataStoreCard): Promise<void> {
        await simulatedDelay(defaultDelay);
        const id = crypto.randomUUID(); // to keep this in a central place
        this.data.set(id, { ...value, id });
    }

    async getItem(key: string): Promise<DataStoreCard | undefined> {
        await simulatedDelay(defaultDelay);
        return this.data.get(key);
    }

    async updateItem(key: string, value: CreateDataStoreCard): Promise<DataStoreCard | null> {
        await simulatedDelay(defaultDelay);
        
        const existingItem = this.data.get(key);
        if (!existingItem) return null;
        
        const updatedItem: DataStoreCard = {
            ...value,
            id: key, 
        };
        
        this.data.set(key, updatedItem);
        return updatedItem;
    }

    async removeItem(key: string): Promise<void> {
        await simulatedDelay(defaultDelay);
        this.data.delete(key);
    }

    async clear(): Promise<void> {
        await simulatedDelay(defaultDelay);
        this.data.clear();
    }

    async getAll(): Promise<DataStoreCard[]> {
        await simulatedDelay(defaultDelay);
        return Array.from(this.data.values());
    }
}
