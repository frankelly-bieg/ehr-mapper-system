import { Module } from '@nestjs/common';
import { PatientFormController } from './patient-form.controller';
import { PatientFormService } from './patient-form.service';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  controllers: [PatientFormController],
  providers: [PatientFormService],
  imports: [PrismaModule],
})
export class PatientFormModule {}
