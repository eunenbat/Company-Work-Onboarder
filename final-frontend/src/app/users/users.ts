import { Component } from '@angular/core';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { Button } from 'primeng/button';
import { MessageService } from 'primeng/api';
import { CreateUser } from './create-user/create-user';
import { UserService } from '../user.service';
@Component({
    selector: 'app-users',
    imports: [Button],
    templateUrl: './users.html',
    styleUrl: './users.scss'
})
export class Users {
    ref: DynamicDialogRef | undefined;
    selectedCompany: number | null = null;

    constructor(public dialogService: DialogService, public messageService: MessageService, private userService: UserService) { }

    ngOnInit() {
        this.userService.selectedCompany.subscribe(
            company => this.selectedCompany = company
        )
    }
    
    show() {
        this.ref = this.dialogService.open(CreateUser, {
            data: this.selectedCompany,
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
                this.messageService.add({ severity: 'secondary', summary: 'User Created', detail: "test" });
            }
        });
    }
}
