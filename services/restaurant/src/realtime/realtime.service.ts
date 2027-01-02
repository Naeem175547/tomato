import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class RealtimeService {
  private readonly logger = new Logger(RealtimeService.name);
  constructor(private readonly config: ConfigService) {}
  async emitToUser(userId: number, event: string, payload: unknown) {
    try {
      const response = await fetch(
        `${this.config.getOrThrow<string>('REALTIME_SERVICE')}/internal/emit`,
        {
          method: 'POST',
          headers: {
            'content-type': 'application/json',
            'x-internal-key': this.config.getOrThrow<string>(
              'INTERNAL_SERVICE_KEY',
            ),
          },
          body: JSON.stringify({ room: `user:${userId}`, event, payload }),
        },
      );

      if (!response.ok) {
        this.logger.warn(
          `Emit ${event} to user ${userId} failed: ${response.status}`,
        );
      }
    } catch {
      this.logger.warn(
        `Emit ${event} to user ${userId} failed: realtime is down`,
      );
    }
  }
}
