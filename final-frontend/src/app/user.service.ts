import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import User from './models/user.model'
import Company from './models/company.model';
import { MessageService } from 'primeng/api';
import { Router } from '@angular/router';

@Injectable({
    providedIn: 'root'
})
export class UserService {

    private readonly USER_KEY = 'currentUser';
    private readonly COMPANY_KEY = 'selectedCompanyId';

    private userSource = new BehaviorSubject<User | null>(null)
    currentUser = this.userSource.asObservable();

    private companySource = new BehaviorSubject<Company | null>(null);
    selectedCompany = this.companySource.asObservable();

    constructor(private messageService: MessageService, private router: Router) {
        this.userSource.next(this.getItem(this.USER_KEY));
        this.companySource.next(this.getItem(this.COMPANY_KEY) || 0);
    }

    private getItem(key: string) {
        let stored = localStorage.getItem(key);
        return stored
            ? JSON.parse(stored)
            : null;
    }

    private setItem(key: string, value: any) {
        localStorage.setItem(key, JSON.stringify(value));
    }

    updateUser(user: User | null) {
        this.setItem(this.USER_KEY, user);
        this.userSource.next(user)
    }

    updateCompany(company: Company | null) {
        if (this.companySource.getValue()?.id != company?.id) {
            this.companySource.next(company)
            this.setItem(this.COMPANY_KEY, company);
        }
    }

    isAdmin() {
        return this.userSource.getValue()?.admin == true;
    }

    logOut() {
        this.updateUser(null);
        this.updateCompany(null);
        this.router.navigate(['/']);
        this.messageService.add({ severity: "secondary", summary: "You have been logged out", detail: "BYE!" });
    }


}
