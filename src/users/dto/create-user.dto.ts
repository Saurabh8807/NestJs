import {
  IsEmail,
  IsString,
  IsEnum,
  IsBoolean,
  IsNotEmpty,
} from 'class-validator';

export class CreateUserDTO {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsEmail()
  email: string;

  @IsEnum(['INTERN', 'ENGINEER', 'SALES'], {
    message: 'Valid role required',
  })
  role: 'INTERN' | 'ENGINEER' | 'SALES';

  @IsBoolean()
  isActive: boolean;
}
