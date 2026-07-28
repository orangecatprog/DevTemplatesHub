import type { User } from "../User";
import type { UserRepositoryContract } from "./UserRepository.contract";
import { FakeRepository } from "@/shared/core/application/contracts/repository/Repository.fake.test";

export class UserRepositoryFake extends FakeRepository<User> implements UserRepositoryContract {
    async findByEmail(email: string): Promise<User | null> {
        return this.findOne({ email });
    }
}
