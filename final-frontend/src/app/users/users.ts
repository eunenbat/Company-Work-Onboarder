import { Component } from '@angular/core';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { Button } from 'primeng/button';
import { MessageService } from 'primeng/api';
import { CreateUser } from './create-user/create-user';
import { UserService } from '../user.service';
import { TableModule } from 'primeng/table';
import { ChipModule } from 'primeng/chip';
import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { MessageModule } from 'primeng/message';
import Company from '../models/company.model';

@Component({
    selector: 'app-users',
    imports: [Button, TableModule, ChipModule, MessageModule],
    templateUrl: './users.html',
    styleUrl: './users.scss'
})
export class Users {

    private http = inject(HttpClient);
    public UserService = inject(UserService)
    ref: DynamicDialogRef | undefined;
    selectedCompany: Company | null = null;
    loading: boolean = true;
    users: any[] = []; // i know. i know.

    // TODO: implement a copy to clipboard might be nice for the email:     npm install @angular/cdk

    constructor(public dialogService: DialogService, public messageService: MessageService, private userService: UserService) { }

    ngOnInit() {
        this.userService.selectedCompany.subscribe(
            company => {
                this.selectedCompany = company;
                
                this.loadUsers();
            }
        )

    }
    
    show() {
        this.ref = this.dialogService.open(CreateUser, {
            data: this.selectedCompany?.id,
            header: 'Create User',
            width: '50vw',
            modal: true,
            // example
            breakpoints: {
                '960px': '75vw',
                '640px': '90vw'
            },
        });

        // this closes the dialog when data come back
        this.ref.onClose.subscribe((user: CreateUser) => {
            if (user) {
                console.log(user)
                this.messageService.add({ severity: 'secondary', summary: 'Complete', detail: "User successfully created" });
            }
        });
    }

    loadUsers() {
        this.http.get(`http://localhost:8080/users/by-company/${this.selectedCompany?.id}`).subscribe(data => {
            this.users = data as any[];
            this.loading = false;
        });
    }
}
