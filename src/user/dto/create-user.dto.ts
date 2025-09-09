import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class CreateUserDto {
  @IsString({ message: 'O nome tem que ser uma string.' })
  @IsNotEmpty({ message: 'O nome não pode está vazio.' })
  name: string;

  @IsEmail({}, { message: 'O e-mail precisa ser válido.' })
  email: string;

  @IsString({ message: 'A senha precisa ser uma string.' })
  @IsNotEmpty({ message: 'A senha não pode está vazia.' })
  @MinLength(6, { message: 'A senha precisa ter no mínimo 6 caracteres.' })
  password: string;
}
