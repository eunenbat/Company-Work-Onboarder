import { Component } from '@angular/core';
// import { RequestService } from '../request.service';
import { SelectModule } from 'primeng/select';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from '../user.service';
import Company from '../models/company.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-select-company',
  imports: [CommonModule, SelectModule, FormsModule],
  templateUrl: './select-company.html',
  styleUrl: './select-company.scss'
})
export class SelectCompany {

    companies: Company[] = [
        {
            id: 1,
            name: "Company A"
        },
        {
            id: 2,
            name: "Company B"
        },
        {
            id: 3,
            name: "Company C"
        },
    ]
    _selectedCompany: number = 0;
    get selectedCompany() {
        return this._selectedCompany;
    }
    set selectedCompany(value: number | Company) {
        if (typeof value === 'object') {
            value = value.id;
        }
        this.userService.updateCompany(value);
        this.router.navigate(['/announcements']);
    }

    constructor(
        // private requestService: RequestService, 
        private userService: UserService, 
        private router: Router
    ) {}

    ngOnInit() {
        // this.requestService.request('http://localhost/get-companies')
        //     .then(resp => resp.json())
        //     .then(json => {
        //         console.log('Backend responded with', json);
        //     })
        //     .catch(() => {
        //         console.log('fire');
        //     });

    }

}
