import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { EhrMappingDto, MappingFieldObject } from './dto';

@Injectable()
export class EhrMappingService {
  constructor(private prisma: PrismaService) {}

  async create(createDto: EhrMappingDto) {
    const variables = this.extractStrings(createDto.data);

    return this.prisma.ehrMapping.create({
      data: {
        ...createDto,
        variables,
        api_version: 'v1',
        document_version: 1,
        mapping_key: `mapping_${Date.now()}`,
      },
    });
  }

  async findAll() {
    return this.prisma.$queryRaw`
      SELECT DISTINCT ON (mapping_key) *
      FROM ehr_mappings
      WHERE hidden = false
      ORDER BY mapping_key, document_version DESC
  `;
  }

  async findOne(id: number) {
    const ehrMapping = await this.prisma.ehrMapping.findUnique({
      where: { id },
    });
    if (!ehrMapping || ehrMapping.hidden) {
      throw new NotFoundException(`EHR Mapping #${id} not found`);
    }
    return ehrMapping;
  }

  async update(id: number, updateDto: EhrMappingDto) {
    const old = (await this.findOne(id)) || {};

    if (!old) {
      throw new NotFoundException(`EHR Mapping #${id} not found`);
    }

    const newVersion = old.document_version + 1;

    const mappingToCreate = {
      ...old,
      ...updateDto,
    };

    const variables = this.extractStrings(mappingToCreate.data);

    return this.prisma.ehrMapping.create({
      data: {
        ...mappingToCreate,
        document_version: newVersion,
        variables,
        id: undefined, // excluding id on purpose to create new
      },
    });
  }

  async remove(id: number) {
    return this.prisma.ehrMapping.update({
      where: { id },
      data: { hidden: true },
    });
  }

  /**
   * Recursively extracts all string values from a MappingFieldObject.
   * @param obj The mapping field object to search.
   * @returns An array of all string values found at any depth.
   */
  extractStrings(obj: MappingFieldObject): string[] {
    const result: string[] = [];

    const walk = (current: MappingFieldObject) => {
      for (const value of Object.values(current)) {
        if (typeof value === 'string') {
          result.push(value);
        } else if (value && typeof value === 'object') {
          walk(value);
        }
      }
    };

    walk(obj);

    if (result.length === 0) {
      throw new Error('Mapping data must contain at least one variable string');
    }
    return result;
  }
}
