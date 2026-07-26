import { NestFactory } from '@nestjs/core';
import { SeedModule } from '../src/recipe/seed.module';
import { SeedService } from '../src/recipe/seed.service';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(SeedModule);
  const seeder = app.get(SeedService);
  await seeder.seed();
  await app.close();
  console.log('[Seed] Done.');
}

bootstrap().catch((err) => {
  console.error(err);
  process.exit(1);
});
