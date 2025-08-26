import { Component } from '@angular/core';
import { Button } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { PasswordModule } from 'primeng/password';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { FloatLabelModule } from 'primeng/floatlabel';
import { MessageModule } from 'primeng/message';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-login',
    imports: [CardModule, Button, PasswordModule, FormsModule, FloatLabelModule, InputTextModule, MessageModule, CommonModule],
    templateUrl: './login.html',
    styleUrl: './login.scss'
})
export class Login {
    email!: string;
    pass!: string;
}
