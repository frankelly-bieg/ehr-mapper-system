import { Injectable } from '@nestjs/common';
import type { Client as PrismaClientModel } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ClientService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(): Promise<PrismaClientModel[]> {
    return this.prisma.client.findMany({
      orderBy: { id: 'asc' },
    });
  }
}
