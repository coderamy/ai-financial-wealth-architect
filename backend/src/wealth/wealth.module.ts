import { Module } from '@nestjs/common';
import { WealthController } from './wealth.controller';
import { WealthService } from './wealth.service';
import { AiModule } from '../ai/ai.module';

@Module({
    imports: [AiModule],
    controllers: [WealthController],
    providers: [WealthService],
    exports: [WealthService],
})
export class WealthModule { }
