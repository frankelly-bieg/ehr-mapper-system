import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { EhrMappingModule } from './ehr-mapping/ehr-mapping.module';
import { QuestionnaireModule } from './questionnaire/questionnaire.module';
import { PatientFormModule } from './patient-form/patient-form.module';
import { ClientModule } from './client/client.module';

@Module({
  imports: [
    PrismaModule,
    EhrMappingModule,
    QuestionnaireModule,
    PatientFormModule,
    ClientModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
