import type { AccountData } from "./AccountData";

export class Account {
    private readonly data: AccountData;

    constructor(data: AccountData) {
        this.data = data;
    }

    get id(): string {
        return this.data.id;
    }

    get username(): string {
        return this.data.username;
    }

    get bio(): string {
        return this.data.bio;
    }

    static createEmpty(id: string, username: string): Account {
        return new Account({
            id,
            username,
            bio: "",
        });
    }
}
