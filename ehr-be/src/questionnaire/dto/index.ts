import { IsNotEmpty } from 'class-validator';

export class QuestionnaireDto {
  @IsNotEmpty()
  name: string;

  @IsNotEmpty()
  ehr_mapping_key: string;

  @IsNotEmpty()
  data: Record<string, string>;
}
