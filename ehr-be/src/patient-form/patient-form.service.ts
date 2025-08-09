import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePatientFormDto } from './dto';

export interface MappingFieldObject {
  [key: string]: null | string | MappingFieldObject;
}

@Injectable()
export class PatientFormService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreatePatientFormDto) {
    const questionnaire = await this.prisma.questionnaire.findUnique({
      where: { id: dto.questionnaire_id },
    });

    if (!questionnaire) {
      throw new NotFoundException(
        `Questionnaire #${dto.questionnaire_id} not found`,
      );
    }

    const ehrMapping = await this.prisma.ehrMapping.findFirst({
      where: { mapping_key: questionnaire.ehr_mapping_key },
      orderBy: { document_version: 'desc' },
    });

    if (!ehrMapping) {
      throw new NotFoundException(
        `EHR Mapping with key "${questionnaire.ehr_mapping_key}" not found`,
      );
    }

    const mappingData = ehrMapping.data as MappingFieldObject;

    const merged = this.mapDataRecursively(mappingData, dto.data);

    return merged;
  }

  private mapDataRecursively(
    mapping: MappingFieldObject,
    submitted: Record<string, string>,
  ): MappingFieldObject {
    const result: MappingFieldObject = {};

    for (const [outputKey, mappingValue] of Object.entries(mapping)) {
      if (typeof mappingValue === 'string') {
        result[outputKey] = submitted[mappingValue] || null;
      } else if (typeof mappingValue === 'object' && mappingValue !== null) {
        result[outputKey] = this.mapDataRecursively(mappingValue, submitted);
      } else {
        result[outputKey] = null;
      }
    }

    return result;
  }
}
