import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private BASE_URL = 'http://localhost:5000/api/v1';
  private http =  inject(HttpClient);
  constructor() { }

  getBootcamps():Observable<any>{
    const url = `${this.BASE_URL}/bootcamps`;
    return this.http.get<any>(url);
  }

  saveBootcamp(camp:any):Observable<any>{
    const url = `${this.BASE_URL}/bootcamps`;
    return this.http.post<any>(url, camp);
  }

  updateBootcamp(camp:any, id:any):Observable<any>{
    const url = `${this.BASE_URL}/bootcamps/${id}`;
    return this.http.put<any>(url, camp);
  }

  deleteBootcamp(id:any):Observable<any>{
    const url = `${this.BASE_URL}/bootcamps/${id}`;
    return this.http.delete<any>(url);
  }
}
