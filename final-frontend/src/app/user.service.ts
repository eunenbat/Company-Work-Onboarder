import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import User from './models/user.model'
import Company from './models/company.model';

@Injectable({
    providedIn: 'root'
})
export class UserService {

    private userSource = new BehaviorSubject<User | null>(null)
    currentUser = this.userSource.asObservable();

    private companySource = new BehaviorSubject<number>(0);
    selectedCompany = this.companySource.asObservable();

    constructor() { }

    signIn() {
        // TODO
    }

    updateUser(user: User) {
        this.userSource.next(user)
    }

    updateCompany(id: number) {
        this.companySource.next(id)
    }

    isAdmin() {
        return this.userSource.getValue()?.admin == true;
    }

}
