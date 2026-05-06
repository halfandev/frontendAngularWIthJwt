import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

    constructor(private http:HttpClient) { }

  private apiUrl:string="http://localhost:8080/api/v1/auth";


  login(body:any){
    const url=`${this.apiUrl}/${'authenticate'}`
    return this.http.post(url,body)
  }

  logout(){
    return this.http.post(`${this.apiUrl}/logout`,{})
  }

  storeToken(tokenValue:string){
    localStorage.setItem('token',tokenValue)
  }

  getToken(){
    return localStorage.getItem('token');
  }

  isLoggedIn():boolean{
    return !!localStorage.getItem('token')
  }

  signup(){}

}
