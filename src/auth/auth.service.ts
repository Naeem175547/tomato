import {
  BadRequestException,
  Injectable,
  Logger,
  NotFoundException,
  UnauthorizedException,
} from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { JwtService } from "@nestjs/jwt";
import { OAuth2Client } from "google-auth-library";
import type { JwtPayload } from "../common/types/auth.types.js";
import type { Role } from "../users/types/user.types.js";
import { User } from "../users/user.entity.js";
import { UsersService } from "../users/users.service.js";

// admin is not here: nobody can make themselves admin
const allowedRoles: Role[] = ["customer", "rider", "seller"];

@Injectable()
export class AuthService {
  private readonly google: OAuth2Client;
  private readonly logger = new Logger(AuthService.name);

  constructor(
    config: ConfigService,
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {
    this.google = new OAuth2Client(
      config.get<string>("GOOGLE_CLIENT_ID"),
      config.get<string>("GOOGLE_CLIENT_SECRET"),
      "postmessage",
    );
  }

  async login(code: string | undefined) {
    if (!code) {
      throw new BadRequestException("Authorization code is required");
    }

    // 1. trade the code from the frontend for Google tokens
    let tokens;
    try {
      ({ tokens } = await this.google.getToken(code));
    } catch (err: any) {
      this.logger.warn(`Google login failed: ${err.message}`);
      throw new UnauthorizedException("Invalid Google authorization code");
    }
    if (!tokens.id_token) {
      throw new UnauthorizedException("Google did not return an id token");
    }

    // 2. id_token already holds email, name, picture; verify it is real
    const ticket = await this.google.verifyIdToken({
      idToken: tokens.id_token,
    });
    const profile = ticket.getPayload();
    if (!profile?.email) {
      throw new UnauthorizedException("Google account has no email");
    }

    // 3. find the user, or create them on first login
    let user = await this.usersService.findByEmail(profile.email);
    if (!user) {
      user = await this.usersService.create({
        name: profile.name ?? profile.email,
        email: profile.email,
        image: profile.picture ?? "",
      });
    }

    return { message: "Logged Success", token: this.signToken(user), user };
  }

  async addRole(userId: string, role: Role) {
    if (!allowedRoles.includes(role)) {
      throw new BadRequestException("Invalid role");
    }

    const user = await this.usersService.setRole(userId, role);
    if (!user) {
      throw new NotFoundException("User not found");
    }

    return { user, token: this.signToken(user) };
  }

  async me(userId: string) {
    const user = await this.usersService.findById(userId);
    if (!user) {
      throw new NotFoundException("User not found");
    }
    return user;
  }

  private signToken(user: User) {
    const payload: JwtPayload = { user_id: user.id };
    return this.jwtService.sign(payload);
  }
}
