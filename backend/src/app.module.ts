import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { WealthModule } from './wealth/wealth.module';
import { AiModule } from './ai/ai.module';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), WealthModule, AiModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
