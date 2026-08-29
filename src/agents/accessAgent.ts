import { EmergencyCardPayload } from '../types';

export class AccessAgent {
  static generateToken(): string {
    const chars = 'abcdefghjkmnpqrstuvwxyz23456789';
    let token = '';
    for (let i = 0; i < 8; i++) {
      token += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return `cr-${token}`;
  }

  static calculateExpiration(durationMinutes: number): { createdAt: string; expiresAt: string } {
    const now = new Date();
    const expiry = new Date(now.getTime() + durationMinutes * 60 * 1000);
    return {
      createdAt: now.toISOString(),
      expiresAt: expiry.toISOString()
    };
  }

  static isTokenExpired(expiresAt: string): boolean {
    const now = new Date().getTime();
    const expiry = new Date(expiresAt).getTime();
    return now > expiry;
  }

  static getRemainingSeconds(expiresAt: string): number {
    const now = new Date().getTime();
    const expiry = new Date(expiresAt).getTime();
    return Math.max(0, Math.floor((expiry - now) / 1000));
  }
}
