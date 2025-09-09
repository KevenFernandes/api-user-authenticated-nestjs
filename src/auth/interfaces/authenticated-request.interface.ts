import { User } from 'src/user/entities/user.entity';

export interface AuthenticatedRequest extends Request {
  // user: {
  //   id: string;
  //   email: string;
  // };
  user: User;
}
