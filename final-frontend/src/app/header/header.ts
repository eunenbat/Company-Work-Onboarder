import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MenubarModule } from 'primeng/menubar';
import { MenuItem, MessageService } from 'primeng/api';
import { Toast } from 'primeng/toast';
import { detail, summary } from '@primeuix/themes/aura/toast';


@Component({
    selector: 'app-header',
    imports: [CommonModule, MenubarModule, Toast],
    templateUrl: './header.html',
    styleUrl: './header.scss'
})
export class Header {
    items: MenuItem[] | undefined;

    constructor(private messageService: MessageService) {}

    // home and company seem pointless because we dont want ppl going to these pages after login
    // we'll keep for now, for testing 
    ngOnInit() {
        this.items = [
            {
                label: 'Home',
                icon: 'pi pi-home',
                routerLink: '/'
            },
            {
                label: 'Company',
                icon: 'pi pi-building',
                routerLink: '/select-company'
            },
            {
                label: 'Announcements',
                icon: 'pi pi-megaphone',
                routerLink: '/announcements'
            },
            {
                label: 'Teams',
                icon: 'pi pi-address-book',
                routerLink: '/teams',
            },
            {
                label: 'Users',
                icon: 'pi pi-users',
                routerLink: '/users'
            },
            {
                label: 'Logout',
                icon: 'pi pi-sign-out',
                command: () => {
                    this.messageService.add({ severity: "secondary", summary: "You have been logged out", detail: "Just kidding. We didn't implement this yet. 😁"});
                }
            }
        ];
    }
}
