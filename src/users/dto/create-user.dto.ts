import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString, Length } from 'class-validator';

export class CreateUserDto {
  @ApiProperty({
    example: 'John Doe',
    description: 'Full name',
    minLength: 1,
    maxLength: 128,
  })
  @IsString()
  @IsNotEmpty()
  @Length(1, 128)
  name: string;

  @ApiProperty({
    example: 'john@example.com',
    description: 'Email address',
    maxLength: 128,
  })
  @IsEmail()
  @IsNotEmpty()
  @Length(5, 128)
  email: string;
};
