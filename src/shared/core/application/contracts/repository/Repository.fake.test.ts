import type { RepositoryContract } from "./Repository.contract";

export class FakeRepository<
    T extends {
        id: string;
    },
> implements RepositoryContract<T> {
    protected readonly items: T[] = [];

    async findOne(query: Partial<T>): Promise<T | null> {
        return (
            this.items.find((item) =>
                Object.entries(query).every(([key, value]) => item[key as keyof T] === value),
            ) ?? null
        );
    }

    async findById(id: string): Promise<T | null> {
        return this.findOne({ id } as Partial<T>);
    }

    async save(entity: T): Promise<void> {
        this.items.push(entity);
    }

    async update(id: string, entity: T): Promise<void> {
        const index = this.items.findIndex((item) => item.id === id);

        if (index === -1) {
            throw new Error(`Item with id "${id}" not found.`);
        }

        this.items[index] = entity;
    }

    async delete(id: string): Promise<void> {
        const index = this.items.findIndex((item) => item.id === id);

        if (index === -1) {
            throw new Error(`Item with id "${id}" not found.`);
        }

        this.items.splice(index, 1);
    }
}
