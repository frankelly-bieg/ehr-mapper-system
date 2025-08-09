import { Controller, Get } from '@nestjs/common';
import { ClientService } from './client.service';
import type { Client as PrismaClientModel } from '@prisma/client';

@Controller('clients')
export class ClientController {
  constructor(private readonly clientService: ClientService) {}

  @Get()
  findAll(): Promise<PrismaClientModel[]> {
    return this.clientService.findAll();
  }
}
