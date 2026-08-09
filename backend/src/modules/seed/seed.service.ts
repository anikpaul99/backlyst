import { Injectable, Logger, OnApplicationBootstrap } from '@nestjs/common';
import { disconnectSeedPrisma, runSeed } from '../../../prisma/seed';

@Injectable()
export class SeedService implements OnApplicationBootstrap {
  private readonly logger = new Logger(SeedService.name);
  private hasRun = false;

  async onApplicationBootstrap() {
    if (this.hasRun) {
      return;
    }

    this.hasRun = true;
    this.logger.log('Running startup seed...');

    try {
      await runSeed();
      this.logger.log('Startup seed completed.');
    } catch (error) {
      this.logger.error(
        `Startup seed failed: ${error instanceof Error ? error.message : String(error)}`,
      );
      throw error;
    } finally {
      await disconnectSeedPrisma();
    }
  }

}
