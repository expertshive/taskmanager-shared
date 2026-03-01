import { Permission, Role } from './enums';

export interface JwtPayload {
  sub: string;
  email: string;
  roles: Role[];
  permissions: Permission[];
  iat?: number;
  exp?: number;
}

export interface RefreshTokenPayload {
  sub: string;
  tokenId: string;
  iat?: number;
  exp?: number;
}

export interface RequestWithUser {
  user: JwtPayload;
}
