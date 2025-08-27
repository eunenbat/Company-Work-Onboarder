import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MenubarModule } from 'primeng/menubar';
import { MenuItem, MessageService } from 'primeng/api';
import { Toast } from 'primeng/toast';
import User from '../models/user.model';
import { UserService } from '../user.service';
import { Router } from '@angular/router';
import Company from '../models/company.model';
import { ChipModule } from 'primeng/chip';


@Component({
    selector: 'app-header',
    imports: [CommonModule, MenubarModule, Toast, ChipModule],
    templateUrl: './header.html',
    styleUrl: './header.scss'
})
export class Header {
    items: MenuItem[] | undefined;
    user: User | null = null;
    company: Company | null = null;

    constructor(
        private messageService: MessageService,
        private userService: UserService,
        private router: Router
    ) { 

    }

    buildMenu() {
        this.items = [
            {
                label: 'Home',
                icon: 'pi pi-home',
                routerLink: '/'
            },
            {
                label: 'Company',
                visible: !!this.user,
                icon: 'pi pi-building',
                routerLink: '/select-company'
            },
            {
                label: 'Announcements',
                visible: !!(this.user && this.company),
                icon: 'pi pi-megaphone',
                routerLink: '/announcements'
            },
            {
                label: 'Teams',
                visible: !!(this.user && this.company),
                icon: 'pi pi-address-book',
                routerLink: '/teams',
            },
            {
                label: 'Users',
                visible: !!(this.user && this.company),
                icon: 'pi pi-users',
                routerLink: '/users'
            },
            {
                label: 'Logout',
                visible: !!this.user,
                icon: 'pi pi-sign-out',
                command: () => {
                    this.userService.updateUser(null);
                    this.userService.updateCompany(null);
                    this.router.navigate(['/']);
                    this.messageService.add({ severity: "secondary", summary: "You have been logged out", detail: "bye" });
                }
            }
        ];
    }

    ngOnInit() {
        this.userService.currentUser.subscribe(
            user => {
                this.user = user;
                this.buildMenu();
            }
        );

        this.userService.selectedCompany.subscribe(
            company => {
                this.company = company;
                this.buildMenu();
            }
        )
    }
}
