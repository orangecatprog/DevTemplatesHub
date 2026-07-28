export interface RepositoryContract<T> {
    findById(id: string): Promise<T | null>;
    save(entity: T): Promise<void>;
    delete(id: string): Promise<void>;
    update(id: string, entity: T): Promise<void>;
    findOne(filter: Partial<T>): Promise<T | null>;
}
