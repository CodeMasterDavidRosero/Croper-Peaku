import { HttpClient } from '@angular/common/http';
import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';
import { API_URL } from '../config/api.config';

export interface LoginPayload {
  email: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  tokenType: string;
  expiresIn: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly tokenKey = 'accessToken';
  private readonly authState = new BehaviorSubject<boolean>(!!this.token);

  authState$ = this.authState.asObservable();

  constructor(
    private readonly http: HttpClient,
    @Inject(PLATFORM_ID) private readonly platformId: Object,
  ) {}

  login(payload: LoginPayload): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${API_URL}/auth/login`, payload).pipe(
      tap(res => {
        if (res?.accessToken) {
          this.storage?.setItem(this.tokenKey, res.accessToken);
          this.authState.next(true);
        }
      }),
    );
  }

  logout(): void {
    this.storage?.removeItem(this.tokenKey);
    this.authState.next(false);
  }

  isAuthenticated(): boolean {
    return !!this.token;
  }

  get token(): string | null {
    return this.storage?.getItem(this.tokenKey) ?? null;
  }

  private get storage(): Storage | null {
    return isPlatformBrowser(this.platformId) ? localStorage : null;
  }
}


