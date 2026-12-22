import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { Request } from 'express';

@Injectable()
export class InternalKeyGuard implements CanActivate {
  constructor(private readonly config: ConfigService) {}

  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest<Request>();
    if (
      req.headers['x-internal-key'] !==
      this.config.getOrThrow<string>('INTERNAL_SERVICE_KEY')
    ) {
      throw new ForbiddenException('Forbidden');
    }

    return true;
  }
}
