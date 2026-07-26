export class SendCodeDto {
  phone: string;
}

export class LoginByPhoneDto {
  phone: string;
  code: string;
  birthDate: string;
}

export class LoginByWechatDto {
  code: string;
  birthDate: string;
}

export class LoginByAppleDto {
  identityToken: string;
  birthDate: string;
}

export class RefreshTokenDto {
  refreshToken: string;
}
