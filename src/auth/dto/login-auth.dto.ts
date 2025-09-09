import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class LoginAuthDto {
  @IsEmail({}, { message: 'Precisa ser um e-mail válido.' })
  email: string;

  @IsString({ message: 'A senha precisa ser um string' })
  @IsNotEmpty({ message: 'A senha não pode está vazia' })
  password: string;
}
