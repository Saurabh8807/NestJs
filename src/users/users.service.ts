import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDTO } from './dto/create-user.dto';
import { UpdateUserDTO } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  private user: any = [
    {
      id: '101',
      name: 'Saurabh Jagtap',
      email: 'saurabh.jagtap@example.com',
      role: 'INTERN',
      isActive: true,
    },
    {
      id: '102',
      name: 'Rahul Sharma',
      email: 'rahul.sharma@example.com',
      role: 'ENGINEER',
      isActive: true,
    },
    {
      id: '103',
      name: 'Priya Patel',
      email: 'priya.patel@example.com',
      role: 'SALES',
      isActive: false,
    },
    {
      id: '104',
      name: 'Amit Verma',
      email: 'amit.verma@example.com',
      role: 'INTERN',
      isActive: true,
    },
  ];

  findAll(role?: 'INTERN' | 'ENGINEER' | 'SALES') {
    if (role) {
      return this.user.filter((item) => item.role === role);
    }
    return this.user;
  }

  findOne(id: number) {
    const user = this.user.find((item) => item.id === id);
    if (!user) {
      throw new NotFoundException('User Not Found');
    }
    return user;
  }

  create(createUserDTO: CreateUserDTO) {
    const usersByHighestId = [...this.user].sort((a, b) => b.id - a.id);
    const newUser = {
      id: Number(usersByHighestId[0].id) + 1,
      ...createUserDTO,
    };
    this.user.push(newUser);
    return newUser;
  }

  updateOne(id: number, updateUserDTO: UpdateUserDTO) {
    this.user.map((user) => {
      if (user.id === id) {
        return { ...user, ...updateUserDTO };
      }

      return user;
    });

    return this.findOne(id);
  }

  deleteOne(id) {
    this.user.filter((user) => user.id !== id);

    return this.findOne(id);
  }
}
