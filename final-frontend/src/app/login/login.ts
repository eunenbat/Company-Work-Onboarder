import { Component } from '@angular/core';
import { Button } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { PasswordModule } from 'primeng/password';
import { FormsModule, FormControl, FormGroup, Validators } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { FloatLabelModule } from 'primeng/floatlabel';
import { MessageModule } from 'primeng/message';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { UserService } from '../user.service';
import User from '../models/user.model';
import { Router } from '@angular/router';

@Component({
    selector: 'app-login',
    imports: [CardModule, Button, PasswordModule, FormsModule, FloatLabelModule, InputTextModule, MessageModule, CommonModule],
    templateUrl: './login.html',
    styleUrl: './login.scss'
})
export class Login {
    private http = inject(HttpClient);
    loading: boolean = true;
    existingUser: User | null = null;
    user = {
        email: '', //'admin@example.com',
        password: '', //'admin123'
    };
    formError = "";

    // validate form
    loginForm = new FormGroup({
        email: new FormControl('', [Validators.required, Validators.email]),
        password: new FormControl('', [Validators.required, Validators.minLength(6)])
    });


    constructor(
        private userService: UserService,
        private router: Router
    ) { }

    ngOnInit() {
        this.userService.currentUser.subscribe(
            user => this.existingUser = user
        )
    }

    loginUser() {
        const url = 'http://localhost:8080/users/login';

        return this.http.post(url, this.user)
            .subscribe({
                next: (data) => {
                    console.log('data', data);
                    this.formError = "";
                    this.userService.updateUser(data as User);
                    this.router.navigate(['/select-company']);
                },
                error: (err) => {
                    if(this.user.email == '' || this.user.password == '') {
                        this.formError = "Please fill in all fields";
                        return;
                    }
                    this.formError = err.error;
                }
            })
    }

}
