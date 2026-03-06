import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto';
import { LoginResponseDto } from './dto/login-response.dto';

export interface JwtPayload {
  sub: string;
  email: string;
  role: string;
}

@Injectable()
export class AuthService {
  private readonly adminEmail = process.env.ADMIN_EMAIL ?? 'admin@example.com';
  private readonly adminPassword = process.env.ADMIN_PASSWORD ?? 'changeme';

  constructor(private readonly jwtService: JwtService) {}

  async login(credentials: LoginDto): Promise<LoginResponseDto> {
    const isValid = this.validateCredentials(credentials.email, credentials.password);

    if (!isValid) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    const payload: JwtPayload = {
      sub: credentials.email,
      email: credentials.email,
      role: 'admin',
    };

    return {
      accessToken: this.jwtService.sign(payload),
      tokenType: 'Bearer',
      expiresIn: process.env.JWT_EXPIRES_IN ?? '1h',
    };
  }

  private validateCredentials(email: string, password: string): boolean {
    return email === this.adminEmail && password === this.adminPassword;
  }
}
