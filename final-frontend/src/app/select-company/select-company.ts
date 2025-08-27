import { Component } from '@angular/core';
import { RequestService } from '../request.service';
import { SelectModule } from 'primeng/select';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from '../user.service';
import Company from '../models/company.model';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { combineLatest } from 'rxjs';
import User from '../models/user.model';

@Component({
    selector: 'app-select-company',
    imports: [CommonModule, SelectModule, FormsModule],
    templateUrl: './select-company.html',
    styleUrl: './select-company.scss'
})
export class SelectCompany {

    private http = inject(HttpClient);

    loading: boolean = true;
    companies: Company[] = [];
    _selectedCompany: Company | undefined = undefined;
    get selectedCompany() {
        return this._selectedCompany;
    }
    set selectedCompany(value: Company | undefined) {
        if (value) {
            this.userService.updateCompany(value);
            this.router.navigate(['/announcements']);
        }
        else {
            this.userService.updateCompany(null);
        }
    }
    currentUser: User | null = null;

    constructor(
        private requestService: RequestService,
        private userService: UserService,
        private router: Router
    ) {

    }

    ngOnInit() {
        this.userService.currentUser.subscribe(data => {
            this.currentUser = data;
            if (this.currentUser) {
                combineLatest([
                    this.userService.selectedCompany,
                    this.http.get(`http://localhost:8080/company/user/${this.currentUser.id}`)
                ]).subscribe(([selectedCompany, userCompanyData]) => {
                    this.companies = userCompanyData as Company[];
                    this._selectedCompany = this.companies.find(item => item.id == selectedCompany?.id);
                })
                this.http.get(`http://localhost:8080/company/user/${this.currentUser.id}`).subscribe(data => {
                    this.companies = data as Company[];
                    this.loading = false;
                });
            }
        })

        // TODO user service instead, once completed
        // this.requestService.request('http://localhost:8080/company/user/1')
        //     .then(resp => resp.json())
        //     .then(json => {
        //         console.log('Backend responded with', json);
        //     })
        //     .catch(() => {
        //         console.log('fire');
        //     });

    }

}
