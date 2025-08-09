import { Module } from '@nestjs/common';
import { EhrMappingController } from './ehr-mapping.controller';
import { EhrMappingService } from './ehr-mapping.service';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  controllers: [EhrMappingController],
  providers: [EhrMappingService],
  imports: [PrismaModule],
})
export class EhrMappingModule {}
