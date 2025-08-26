import { Component } from '@angular/core';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { Button } from 'primeng/button';
import { MessageService } from 'primeng/api';
import { CreateTeam } from './create-team/create-team';

@Component({
    selector: 'app-teams',
    imports: [Button],
    templateUrl: './teams.html',
    styleUrl: './teams.scss'
})
export class Teams {

    ref: DynamicDialogRef | undefined;
    company_id = 1;

    constructor(public dialogService: DialogService, public messageService: MessageService) { }

    show() {
        this.ref = this.dialogService.open(CreateTeam, {
            data: this.company_id,
            header: 'Create a new Team',
            width: '50vw',
            modal: true,
            // example
            breakpoints: {
                '960px': '75vw',
                '640px': '90vw'
            },
        });

        // this closes the dialog when data come back
        this.ref.onClose.subscribe((team: CreateTeam) => {
            if (team) {
                console.log(team)
                this.messageService.add({ severity: 'secondary', summary: 'Team Created', detail: "test" });
            }
        });
    }
}
