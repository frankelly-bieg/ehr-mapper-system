import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Patch,
  ParseIntPipe,
} from '@nestjs/common';
import { QuestionnaireService } from './questionnaire.service';
import { QuestionnaireDto } from './dto';

@Controller('questionnaires')
export class QuestionnaireController {
  constructor(private readonly questionnaireService: QuestionnaireService) {}

  @Post()
  create(@Body() dto: QuestionnaireDto) {
    return this.questionnaireService.create(dto);
  }

  @Get()
  findAll() {
    return this.questionnaireService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.questionnaireService.findOne(id);
  }

  @Get('/form/:key')
  findByKey(@Param('key') key: string) {
    return this.questionnaireService.findOneByKey(key);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: QuestionnaireDto) {
    return this.questionnaireService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.questionnaireService.remove(id);
  }
}
