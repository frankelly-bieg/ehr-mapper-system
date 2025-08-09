import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { QuestionnaireDto } from './dto';

@Injectable()
export class QuestionnaireService {
  constructor(private prisma: PrismaService) {}

  async create(dto: QuestionnaireDto) {
    return this.prisma.questionnaire.create({
      data: {
        ...dto,
        document_version: 1,
        api_version: 'v1',
        questionnaire_key: `questionnaire_${Date.now()}`,
      },
    });
  }

  async findAll() {
    return this.prisma.$queryRaw`
      SELECT DISTINCT ON (questionnaire_key) *
      FROM questionnaires
      ORDER BY questionnaire_key, document_version DESC
  `;
  }

  async findOne(id: number) {
    const questionnaire = await this.prisma.questionnaire.findUnique({
      where: { id },
    });
    if (!questionnaire) {
      throw new NotFoundException(`Questionnaire #${id} not found`);
    }
    return questionnaire;
  }

  async findOneByKey(key: string) {
    const questionnaire = await this.prisma.questionnaire.findFirst({
      where: { questionnaire_key: key },
      orderBy: { document_version: 'desc' },
    });

    if (!questionnaire) {
      throw new NotFoundException(`Questionnaire with key ${key} not found`);
    }

    return questionnaire;
  }

  async update(id: number, dto: QuestionnaireDto) {
    const old = await this.findOne(id);

    if (!old) {
      throw new NotFoundException(`Questionnaire #${id} not found`);
    }

    const questionnaireToUpdate = {
      ...old,
      ...dto,
      document_version: old.document_version + 1,
    };

    return this.prisma.questionnaire.create({
      data: {
        ...questionnaireToUpdate,
        id: undefined,
      },
    });
  }

  async remove(id: number) {
    // Optional: implement soft delete if you want to hide questionnaires
    return this.prisma.questionnaire.delete({
      where: { id },
    });
  }
}
