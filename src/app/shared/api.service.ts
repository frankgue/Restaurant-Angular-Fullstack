import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  baseUrl = 'http://localhost:3000/';
  postEndPoint = 'posts';

  constructor(private http: HttpClient) {}


  postRestaurant(data: any): Observable<any> {
    // data.id = crypto
    //   .randomUUID()
    //   .replace(/-/g, '')
    //   .split('')
    //   .reduce((acc, v) => acc + parseInt(v, 16).toString(), '');

    return this.http
      .post<any>(`${this.baseUrl}${this.postEndPoint}`, data)
      .pipe(
        map((res: any) => {
          return res;
        })
      );
  }

  getRestaurants(): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}${this.postEndPoint}`).pipe(
      map((res: any) => {
        return res;
      })
    );
  }

  getRestaurant(id: any): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}${this.postEndPoint}/${id}`).pipe(
      map((res: any) => {
        return res;
      })
    );
  }

  updateRestaurant(data: any, id: any): Observable<any> {
    return this.http
      .put<any>(`${this.baseUrl}${this.postEndPoint}/${id}`, data)
      .pipe(
        map((res: any) => {
          return res;
        })
      );
  }

  deleteRestaurant(id: any): Observable<any> {
    return this.http
      .delete<any>(`${this.baseUrl}${this.postEndPoint}/${id}`)
      .pipe(
        map((res: any) => {
          return res;
        })
      );
  }
}
