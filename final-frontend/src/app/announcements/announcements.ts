import { Component } from '@angular/core';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { CreateAnnouncement } from './create-announcement/create-announcement';
import { Button } from 'primeng/button';
import { Toast } from 'primeng/toast';
import { MessageService } from 'primeng/api';

@Component({
    selector: 'app-annoucements',
    imports: [Button, Toast],
    templateUrl: './announcements.html',
    styleUrl: './announcements.scss'
})
export class Annoucements {

    ref: DynamicDialogRef | undefined;
    company_id = 1;

    constructor(public dialogService: DialogService, public messageService: MessageService) { }

    show() {
        this.ref = this.dialogService.open(CreateAnnouncement, { 
            data: this.company_id,
            header: 'Create an Announcement',
            width: '50vw',
            modal:true,
            // example
            breakpoints: {
                '960px': '75vw',
                '640px': '90vw'
            },
        });

        // this closes the dialog when data come back
        this.ref.onClose.subscribe((announcements: Annoucements) => {
            if (announcements) {
                this.messageService.add({ severity: 'secondary', summary: 'Announcement Created', detail: "test" });
            }
        });
    }

}
