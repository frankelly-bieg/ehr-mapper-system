import { IsString, IsNotEmpty, Length } from 'class-validator';

export class ClientDto {
  @IsString()
  @IsNotEmpty()
  @Length(1, 255)
  name!: string;

  @IsString()
  @IsNotEmpty()
  @Length(1, 255)
  client_key!: string;
}
