import { Module } from '@nestjs/common';
import { ArmadaController } from './armada.controller';
import { ArmadaService } from './armada.service';

@Module({
  controllers: [ArmadaController],
  providers: [ArmadaService],
})
export class ArmadaModule {}
