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
import type { Role } from "../users/user.entity.js";
import { AuthGuard } from "../guards/auth.guard.js";
import type { AuthenticatedRequest } from "../guards/auth.guard.js";
import { AuthService } from "./auth.service.js";

@Controller("api/auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post("login")
  @HttpCode(200)
  login(@Body("code") code?: string) {
    return this.authService.login(code);
  }

  @Put("add-role")
  @UseGuards(AuthGuard)
  addRole(@Req() req: AuthenticatedRequest, @Body("role") role: Role) {
    return this.authService.addRole(req.user.sub, role);
  }

  @Get("me")
  @UseGuards(AuthGuard)
  me(@Req() req: AuthenticatedRequest) {
    return this.authService.me(req.user.sub);
  }
}
