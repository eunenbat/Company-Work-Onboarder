import { Component } from '@angular/core';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { Button } from 'primeng/button';
import { MessageService } from 'primeng/api';
import { CreateUser } from './create-user/create-user';
import { UserService } from '../user.service';
import { Table, TableModule } from 'primeng/table';
import { ChipModule } from 'primeng/chip';
import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { MessageModule } from 'primeng/message';
import Company from '../models/company.model';
import { InputGroupModule } from 'primeng/inputgroup';
import { InputGroupAddonModule } from 'primeng/inputgroupaddon';
import { FormsModule } from "@angular/forms";

@Component({
    selector: 'app-users',
    imports: [Button, InputGroupModule, InputGroupAddonModule, TableModule, ChipModule, MessageModule, FormsModule],
    templateUrl: './users.html',
    styleUrl: './users.scss'
})
export class Users {

    public userOffset: number = 0;

    private http = inject(HttpClient);
    public UserService = inject(UserService)
    ref: DynamicDialogRef | undefined;
    selectedCompany: Company | null = null;
    loading: boolean = true;
    users: any[] = []; // i know. i know.
    searchValue: string = "";

    // TODO: implement a copy to clipboard might be nice for the email:     npm install @angular/cdk

    constructor(public dialogService: DialogService, public messageService: MessageService, private userService: UserService) { }

    ngOnInit() {
        this.userService.selectedCompany.subscribe(
            company => {
                this.selectedCompany = company;
                this.userOffset = 0;
                
                if (company) {
                    this.loadUsers();
                } else {
                    this.users = [];
                }
            }
        )

    }

    pageChange(event: {first: number, rows: number}) {
        this.userOffset = event.first;
    }

    clear(table: Table) {
        this.searchValue = ''
        table.clear();
    }
    
    show() {
        this.ref = this.dialogService.open(CreateUser, {
            data: this.selectedCompany?.id,
            header: 'Create User',
            width: '400px',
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
                this.loadUsers();
                this.messageService.add({ 
                    severity: 'success', 
                    summary: 'Complete', 
                    detail: "User successfully created" 
                });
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
