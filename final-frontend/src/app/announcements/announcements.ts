import { Component } from '@angular/core';
import { CreateAnnouncement } from './create-announcement/create-announcement';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { Button } from 'primeng/button';
import { MessageService } from 'primeng/api';
import { UserService } from '../user.service';
import { CardModule } from 'primeng/card';
import { CommonModule } from '@angular/common';
import { ChipModule } from 'primeng/chip';

@Component({
    selector: 'app-annoucements',
    imports: [Button, CardModule, CommonModule, ChipModule],
    templateUrl: './announcements.html',
    styleUrl: './announcements.scss'
})
export class Annoucements {

    ref: DynamicDialogRef | undefined;
    selectedCompany: number | null = null;

    constructor(public dialogService: DialogService, public messageService: MessageService, private userService: UserService) { }

    ngOnInit() {
        this.userService.selectedCompany.subscribe(
            company => this.selectedCompany = company
        )
    }

    show() {
        this.ref = this.dialogService.open(CreateAnnouncement, {
            data: this.selectedCompany,
            header: 'Create an Announcement',
            width: '50vw',
            modal: true,
            // example
            breakpoints: {
                '960px': '75vw',
                '640px': '90vw'
            },
        });

        // this closes the dialog when data come back
        this.ref.onClose.subscribe((announcements: Annoucements) => {
            if (announcements) {
                console.log(announcements)
                this.messageService.add({ severity: 'secondary', summary: 'Announcement Created', detail: "test" });
            }
        });
    }

}
