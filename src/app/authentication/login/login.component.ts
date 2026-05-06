import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent implements OnInit {

  loginForm!: FormGroup

  constructor(
    private route: Router,
    private auth: AuthService

  ) { }

  ngOnInit(): void {
    this.formControl();
  }
  formControl() {
    this.loginForm = new FormGroup({
      email: new FormControl(null, [Validators.required]),
      password: new FormControl(null, [Validators.required])
    })
  }

  onLogin() {

    if (this.loginForm.invalid) return
    const value = this.loginForm.value

    this.auth.login(value).subscribe({
      next: (resp: any) => {
        console.log("My resposne are =>", resp);
        // localStorage.setItem('access_token', resp.access_token);
        // localStorage.setItem('refresh_token', resp.refresh_token);

        this.auth.storeToken(resp.access_token);
        this.route.navigateByUrl("/dashboard")
        this.loginForm.reset()

      },
      error: (err) => {
        console.error(err);
        if (err.status === 403) {
          // alert("username/passowrd incorrect")
          Swal.fire({
            title: "Drag me!",
            icon: "success",
            draggable: true
          });
        }
        // alert("Connection errors")
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: "Wrong username or password",
        });
        this.loginForm.reset()
      }
    })

  }


}
