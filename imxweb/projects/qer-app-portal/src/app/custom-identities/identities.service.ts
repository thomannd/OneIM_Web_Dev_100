import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Identity {
  DisplayName: string;
  Department: string;
  UID_Person: string;
}

@Injectable({ providedIn: 'root' })
export class IdentitiesService {

  private apiBase = environment.clientUrl;

  constructor(private http: HttpClient) {}

  getIdentities(): Observable<{ TotalCount: number; Entities: Identity[] }> {
    // The standard OneIM portal endpoint for Person entities
    return this.http.get<any>(
      `${this.apiBase}/api/v2/portal/person?PageSize=100&OrderBy=DisplayName`
    );
  }
}