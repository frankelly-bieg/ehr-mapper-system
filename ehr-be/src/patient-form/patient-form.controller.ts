import { Body, Controller, Post } from '@nestjs/common';
import { PatientFormService } from './patient-form.service';
import { CreatePatientFormDto } from './dto';

@Controller('patient-forms')
export class PatientFormController {
  constructor(private readonly patientFormService: PatientFormService) {}

  @Post()
  create(@Body() dto: CreatePatientFormDto) {
    return this.patientFormService.create(dto);
  }
}
