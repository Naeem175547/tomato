import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import type { Role } from "./types/user.types.js";
import { User } from "./user.entity.js";

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly usersRepo: Repository<User>,
  ) {}

  findById(id: number) {
    return this.usersRepo.findOneBy({ id });
  }

  findByEmail(email: string) {
    return this.usersRepo.findOneBy({ email });
  }

  create(data: { name: string; email: string; image: string }) {
    const user = this.usersRepo.create(data);
    return this.usersRepo.save(user);
  }

  async setRole(id: number, role: Role) {
    await this.usersRepo.update({ id }, { role });
    return this.findById(id);
  }
}
