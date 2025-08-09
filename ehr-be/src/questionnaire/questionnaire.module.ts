import { Module } from '@nestjs/common';
import { QuestionnaireController } from './questionnaire.controller';
import { QuestionnaireService } from './questionnaire.service';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  controllers: [QuestionnaireController],
  providers: [QuestionnaireService],
  imports: [PrismaModule],
})
export class QuestionnaireModule {}
