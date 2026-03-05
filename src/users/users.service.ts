import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {

  private users = [
    {
      userId: 1,
      username: 'lokesh',
      password: '123456'
    }
  ];

  findOne(username: string) {
    return this.users.find(user => user.username === username);
  }

}