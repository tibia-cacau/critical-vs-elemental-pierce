import {
  DamageComparisonRequest,
  DamageComparisonResponse,
  Monster,
} from '../models/damage-calculator.model';
import { HttpClient, HttpHeaders } from '@angular/common/http';

import { ConfigService } from './config.service';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class DamageCalculatorApiService {
  private apiUrl: string;

  constructor(
    private http: HttpClient,
    private configService: ConfigService,
  ) {
    this.apiUrl = `${this.configService.getApiUrl()}/calculator`;
  }

  compareBuilds(
    request: DamageComparisonRequest,
  ): Observable<DamageComparisonResponse> {
    return this.http.post<DamageComparisonResponse>(
      `${this.apiUrl}/compare`,
      request,
      {
        headers: new HttpHeaders({
          'Content-Type': 'application/json',
        }),
      },
    );
  }

  getAllMonsters(): Observable<Monster[]> {
    return this.http.get<Monster[]>(`${this.apiUrl}/monsters`);
  }

  searchMonsters(name: string): Observable<Monster[]> {
    return this.http.get<Monster[]>(`${this.apiUrl}/monsters/search`, {
      params: { name },
    });
  }

  getMonsterById(id: number): Observable<Monster> {
    return this.http.get<Monster>(`${this.apiUrl}/monsters/${id}`);
  }

  getMonstersByNames(names: string[]): Observable<Monster[]> {
    return this.http.post<Monster[]>(
      `${this.apiUrl}/monsters/by-names`,
      names,
      {
        headers: new HttpHeaders({
          'Content-Type': 'application/json',
        }),
      },
    );
  }
}
