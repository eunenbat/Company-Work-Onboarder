import { Component } from '@angular/core';
import { Button } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { PasswordModule } from 'primeng/password';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { FloatLabelModule } from 'primeng/floatlabel';
import { MessageModule } from 'primeng/message';
import { CommonModule } from '@angular/common';
import { RequestService } from '../request.service';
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
        email: 'admin@example.com',
        password: 'admin123'
    };

    constructor(
        private requestService: RequestService,
        private userService: UserService,
        private router: Router
    ) { }

    ngOnInit() {

        this.userService.currentUser.subscribe(
            user => this.existingUser = user
        )

        // this.requestService.request('http://localhost:8080/users/login')
        //     .then(resp => resp.json())
        //     .then(json => {
        //         console.log('Backend responded with', json);
        //     })
        //     .catch(() => {
        //         console.log('fire');
        //     });
    }

    saveData() {
        console.log('clicked login')
        const url = 'http://localhost:8080/users/login'; // Replace with your actual API endpoint

        return this.http.post(url, this.user, {
            reportProgress: true,
            observe: 'events',
        }).subscribe(event => {
            
            if (event.type === 4 && 'body' in event) {
                this.userService.updateUser((event as any).body as User);
                this.router.navigate(['/select-company']);
            }
            console.log('event', event);
        });

    }


}
