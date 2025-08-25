import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MenubarModule } from 'primeng/menubar';
import { MenuItem } from 'primeng/api';
import { BadgeModule } from 'primeng/badge';
import { AvatarModule } from 'primeng/avatar';


@Component({
    selector: 'app-header',
    imports: [CommonModule, MenubarModule, BadgeModule, AvatarModule],
    templateUrl: './header.html',
    styleUrl: './header.scss'
})
export class Header {
    items: MenuItem[] | undefined;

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
                // icon: 'pi pi-home',
                routerLink: '/select-company'
            },
            {
                label: 'Announcements',
                routerLink: '/announcements'
            },
            {
                label: 'Teams',
                // icon: 'pi pi-home',
                routerLink: '/teams'
            },
            {
                label: 'Users',
                // icon: 'pi pi-home',
                routerLink: '/users'
            },
            {
                label: 'Logout',
                icon: 'pi pi-sign-out',
            }
        ];
    }
}
