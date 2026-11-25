import {
  Body,
  Controller,
  Get,
  HttpCode,
  Post,
  Put,
  Req,
  UseGuards,
} from "@nestjs/common";
import { AuthGuard } from "../common/guards/auth.guard.js";
import type { AuthenticatedRequest } from "../common/types/auth.types.js";
import type { Role } from "../users/types/user.types.js";
import { AuthService } from "./auth.service.js";

@Controller("api/auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  // POST /api/auth/login   body: { code }
  @Post("login")
  @HttpCode(200)
  login(@Body("code") code?: string) {
    return this.authService.login(code);
  }

  // PUT /api/auth/add/role   body: { role }   needs token
  @Put("add/role")
  @UseGuards(AuthGuard)
  addRole(@Req() req: AuthenticatedRequest, @Body("role") role: Role) {
    return this.authService.addRole(req.user.user_id, role);
  }

  // GET /api/auth/me   needs token
  @Get("me")
  @UseGuards(AuthGuard)
  me(@Req() req: AuthenticatedRequest) {
    return this.authService.me(req.user.user_id);
  }
}
