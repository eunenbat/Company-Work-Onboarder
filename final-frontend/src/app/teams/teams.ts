import { Component } from '@angular/core';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { Button } from 'primeng/button';
import { MessageService } from 'primeng/api';
import { CreateTeam } from './create-team/create-team';
import { CardModule } from 'primeng/card';
import { CommonModule } from '@angular/common';
import { DividerModule } from 'primeng/divider';
import { ButtonModule } from 'primeng/button';
import { Router } from '@angular/router';

@Component({
    selector: 'app-teams',
    imports: [Button, CardModule, CommonModule, DividerModule, ButtonModule],
    templateUrl: './teams.html',
    styleUrl: './teams.scss'
})
export class Teams {

    ref: DynamicDialogRef | undefined;
    company_id = 1;

    constructor(public dialogService: DialogService, public messageService: MessageService, private router: Router) { }

    show() {
        this.ref = this.dialogService.open(CreateTeam, {
            data: this.company_id,
            header: 'Create a new Team',
            width: '50vw',
            // height: '500px',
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

    viewProjects(team_id: number) {
        console.log(team_id)
        // TODO set appropriate route with id
        this.router.navigate(['/projects', team_id]);
    }
}
