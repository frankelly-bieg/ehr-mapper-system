import { IsNotEmpty } from 'class-validator';

export class CreatePatientFormDto {
  @IsNotEmpty()
  questionnaire_id: number;

  @IsNotEmpty()
  data: Record<string, string>; // JSON
}
