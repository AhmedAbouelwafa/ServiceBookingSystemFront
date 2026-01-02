import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiResponse } from '../models/api-response.model';
import { ServiceModel, ServiceCreateRequest } from '../models/service.model';

@Injectable({
  providedIn: 'root'
})
export class ServiceService {
  private http = inject(HttpClient);
  private apiUrl = 'https://localhost:7010/api/Service';

  getAll(): Observable<ApiResponse<ServiceModel[]>> {
    return this.http.get<ApiResponse<ServiceModel[]>>(this.apiUrl);
  }

  getById(id: number): Observable<ApiResponse<ServiceModel>> {
    return this.http.get<ApiResponse<ServiceModel>>(`${this.apiUrl}/${id}`);
  }

  create(data: ServiceCreateRequest): Observable<ApiResponse<ServiceModel>> {
    return this.http.post<ApiResponse<ServiceModel>>(this.apiUrl, data);
  }

  update(id: number, data: ServiceCreateRequest): Observable<ApiResponse<ServiceModel>> {
    return this.http.put<ApiResponse<ServiceModel>>(`${this.apiUrl}/${id}`, data);
  }

  delete(id: number): Observable<ApiResponse<any>> {
    return this.http.delete<ApiResponse<any>>(`${this.apiUrl}/${id}`);
  }
}
