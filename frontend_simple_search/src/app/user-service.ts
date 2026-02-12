import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private apiUrl = "http://localhost:5000/api/user";

  constructor(private http: HttpClient) { }

  create(data: any) {
    return this.http.post(`${this.apiUrl}/create`, data);
  }

  getUser() {
    return this.http.get(`${this.apiUrl}/getUser`);
  }

  searchUser(keyword: string) {
    return this.http.get(`${this.apiUrl}/search?keyword=${keyword}`)
  }
}
