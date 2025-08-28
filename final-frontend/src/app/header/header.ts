import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MenubarModule } from 'primeng/menubar';
import { MenuItem } from 'primeng/api';
import { Toast } from 'primeng/toast';
import User from '../models/user.model';
import { UserService } from '../user.service';
import Company from '../models/company.model';
import { ChipModule } from 'primeng/chip';
import { combineLatest } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { SelectModule } from 'primeng/select';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-header',
    imports: [CommonModule, MenubarModule, Toast, ChipModule, SelectModule, FormsModule],
    templateUrl: './header.html',
    styleUrl: './header.scss'
})
export class Header {

    private http = inject(HttpClient);

    items: MenuItem[] | undefined;
    user: User | null = null;
    loading = false;
    // company: Company | null = null;

    companies: Company[] = [];
    _selectedCompany: Company | undefined = undefined;
    get selectedCompany() {
        return this._selectedCompany;
    }
    set selectedCompany(value: Company | undefined) {
        if (value) {
            this.userService.updateCompany(value);
            // this.router.navigate(['/announcements']);
        }
        else {
            this.userService.updateCompany(null);
        }
    }

    constructor(private userService: UserService) { }

    buildMenu() {
        this.items = [
            {
                label: 'Home',
                icon: 'pi pi-home',
                routerLink: '/',
                routerLinkActiveOptions: { exact: true }
            },
            {
                label: 'Company',
                visible: !!this.user && !this.selectedCompany,
                icon: 'pi pi-building',
                routerLink: '/select-company'
            },
            {
                label: 'Announcements',
                visible: !!(this.user && this.selectedCompany),
                icon: 'pi pi-megaphone',
                routerLink: '/announcements'
            },
            {
                label: 'Teams',
                visible: !!(this.user && this.selectedCompany),
                icon: 'pi pi-address-book',
                routerLink: '/teams',
            },
            {
                label: 'Users',
                visible: !!(this.user && this.selectedCompany),
                icon: 'pi pi-users',
                routerLink: '/users'
            },
            {
                label: 'Logout',
                visible: !!this.user,
                icon: 'pi pi-sign-out',
                command: () => {
                    this.userService.logOut();
                }
            }
        ];
    }

    ngOnInit() {
        // this.userService.currentUser.subscribe(
        //     user => {
        //         this.user = user;
        //         this.buildMenu();
        //     }
        // );

        // this.userService.selectedCompany.subscribe(
        //     company => {
        //         this.company = company;
        //         this.buildMenu();
        //     }
        // )

        this.userService.currentUser.subscribe(data => {
            this.user = data;
            if (this.user) {
                combineLatest([
                    this.userService.selectedCompany,
                    this.http.get(`http://localhost:8080/company/user/${this.user.id}`)
                ]).subscribe(([selectedCompany, userCompanyData]) => {
                    this.companies = userCompanyData as Company[];
                    this._selectedCompany = this.companies.find(item => item.id == selectedCompany?.id);
                    this.buildMenu();
                    this.loading = false
                })
                // this.http.get(`http://localhost:8080/company/user/${this.user.id}`).subscribe(data => {
                //     this.companies = data as Company[];
                // });
            }
        })


    }
}
