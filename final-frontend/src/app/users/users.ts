import { Component } from '@angular/core';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { Button } from 'primeng/button';
import { MessageService } from 'primeng/api';
import { CreateUser } from './create-user/create-user';
@Component({
    selector: 'app-users',
    imports: [Button],
    templateUrl: './users.html',
    styleUrl: './users.scss'
})
export class Users {
    ref: DynamicDialogRef | undefined;
    company_id = 1;

    constructor(public dialogService: DialogService, public messageService: MessageService) { }

    show() {
        this.ref = this.dialogService.open(CreateUser, {
            data: this.company_id,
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
