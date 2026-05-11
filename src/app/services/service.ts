import { HttpClient } from '@angular/common/http';
import { HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { User } from './user';

@Injectable({
  providedIn: 'root',
})
export class Service {

  constructor(private http: HttpClient) { }

  public getData() {
    return this.http.get('/employee');
  }

  public addUser(user: User) {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });
    return this.http.post('/employee', user, { headers });
  }

  public deleteUser(userId: any) {
    return this.http.delete(`/employee/${userId}`);
  }

  public updateUser(userId: any, user: User) {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });
    return this.http.put(`/employee/${userId}`, user, { headers });
  }

}
