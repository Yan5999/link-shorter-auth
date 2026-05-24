import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsNotEmpty,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class RegisterRequest {
  @ApiProperty({
    description: 'Name',
    example: 'John Doe',
    maxLength: 50,
  })
  @IsString({ message: 'Name must be string' })
  @IsNotEmpty({ message: 'Must not be empty' })
  @MaxLength(50, { message: 'Max lenght 50' })
  name: string;

  @ApiProperty({
    description: 'Email',
    example: 'example@email.com',
  })
  @IsString({ message: 'Email must be string' })
  @IsNotEmpty({ message: 'Must not be empty' })
  @IsEmail({}, { message: 'Invalid email' })
  email: string;

  @ApiProperty({
    description: 'Password',
    minLength: 6,
    maxLength: 128,
  })
  @IsString({ message: 'Password must be string' })
  @IsNotEmpty({ message: 'Must not be empty' })
  @MinLength(6, { message: 'Min lenght 6' })
  @MaxLength(128, { message: 'Max lenght 128' })
  password: string;
}
