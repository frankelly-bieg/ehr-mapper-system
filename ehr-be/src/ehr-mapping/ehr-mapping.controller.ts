import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Patch,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';
import { EhrMappingService } from './ehr-mapping.service';
import { EhrMappingDto } from './dto';

@Controller('ehr-mappings')
export class EhrMappingController {
  constructor(private readonly ehrMappingService: EhrMappingService) {}

  @Post()
  create(@Body() createDto: EhrMappingDto) {
    return this.ehrMappingService.create(createDto);
  }

  @Get()
  findAll() {
    return this.ehrMappingService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.ehrMappingService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: EhrMappingDto,
  ) {
    return this.ehrMappingService.update(id, updateDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.ehrMappingService.remove(id);
  }
}
