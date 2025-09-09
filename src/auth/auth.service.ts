import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserService } from 'src/user/user.service';
import { LoginAuthDto } from './dto/login-auth.dto';
import { HashingService } from 'src/common/hashing/hashing.service';
import { JwtPayload } from './interfaces/jwt-payload.types';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
    private readonly hashingService: HashingService,
  ) {}

  async login(loginAuthDto: LoginAuthDto) {
    const user = await this.userService.findOneByEmail(loginAuthDto.email);
    const error = new UnauthorizedException('Usuário ou senha inválidos.');

    if (!user) {
      return error;
    }

    const isPasswordValid = await this.hashingService.compare(
      loginAuthDto.password,
      user?.password,
    );

    if (!isPasswordValid) {
      return error;
    }

    const jwtPayload: JwtPayload = {
      sub: user.id,
      email: user.email,
    };

    const JWTtoken = await this.jwtService.signAsync(jwtPayload);
    return { JWTtoken };
  }
}
