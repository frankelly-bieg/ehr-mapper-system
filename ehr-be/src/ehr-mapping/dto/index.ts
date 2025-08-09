import { IsString, IsNotEmpty, IsObject } from 'class-validator';

export interface MappingFieldObject {
  [key: string]: string | MappingFieldObject;
}

export class EhrMappingDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsObject()
  @IsNotEmpty()
  data: MappingFieldObject;

  @IsNotEmpty()
  client_id: number;
}
