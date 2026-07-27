import { IsString, IsNotEmpty } from 'class-validator';

export class SendCodeDto {
  @IsString()
  @IsNotEmpty()
  phone: string;
}

export class LoginByPhoneDto {
  @IsString() @IsNotEmpty()
  phone: string;

  @IsString() @IsNotEmpty()
  code: string;

  @IsString() @IsNotEmpty()
  birthDate: string;
}

export class LoginByWechatDto {
  @IsString() @IsNotEmpty()
  code: string;

  @IsString() @IsNotEmpty()
  birthDate: string;
}

export class LoginByAppleDto {
  @IsString() @IsNotEmpty()
  identityToken: string;

  @IsString() @IsNotEmpty()
  birthDate: string;
}

export class RefreshTokenDto {
  @IsString() @IsNotEmpty()
  refreshToken: string;
}
