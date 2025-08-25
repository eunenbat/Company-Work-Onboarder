import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ButtonModule  } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { Header } from "./header/header";
import { Login } from "./login/login";


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ButtonModule, CardModule, Header, Login],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('final-frontend');
}
