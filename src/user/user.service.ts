import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { HashingService } from '../common/hashing/hashing.service';
import { UpdatePasswordDto } from './dto/update-password.dto';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly hashingService: HashingService,
  ) {}

  async failExistEmail(email: string) {
    const exist = await this.userRepository.existsBy({ email });

    if (exist) {
      throw new ConflictException('E-mail já existe no nosso banco de dados.');
    }
  }

  async failFindOneUser(id: string) {
    const user = await this.userRepository.findOneBy({ id });
    if (!user) {
      throw new NotFoundException('Usuário não encontrado');
    }
    return user;
  }

  async findOneByEmail(email: string) {
    return await this.userRepository.findOneBy({ email });
  }

  async findOneById(id: string) {
    return await this.userRepository.findOneBy({ id });
  }

  async create(createUserDto: CreateUserDto) {
    await this.failExistEmail(createUserDto.email);

    const hash = await this.hashingService.hash(createUserDto.password);

    const newUser: CreateUserDto = {
      name: createUserDto.name,
      email: createUserDto.email,
      password: hash,
    };

    const created = await this.userRepository.save(newUser);
    return created;
  }

  async update(id: string, updateUserDto: UpdateUserDto) {
    if (!updateUserDto.name && !updateUserDto.email) {
      throw new BadRequestException('Dados insuficientes');
    }

    const user = await this.failFindOneUser(id);

    user.name = updateUserDto.name ?? user.name;

    if (updateUserDto.email && user.email !== updateUserDto) {
      await this.failExistEmail(updateUserDto.email);
      user.email = updateUserDto.email;
    }

    return this.save(user);
  }

  async updatePassword(id: string, updatePasswordDto: UpdatePasswordDto) {
    const user = await this.failFindOneUser(id);

    const isCurrentMatch = await this.hashingService.compare(
      updatePasswordDto.currentPassword,
      user.password,
    );

    if (!isCurrentMatch) {
      throw new UnauthorizedException('Senha atual inválida');
    }

    user.password = await this.hashingService.hash(
      updatePasswordDto.newPassword,
    );

    return this.save(user);
  }

  async remove(id: string) {
    const user = await this.failFindOneUser(id);
    await this.userRepository.delete({ id });
    return user;
  }

  async save(user: User) {
    return this.userRepository.save(user);
  }
}
