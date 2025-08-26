import { Component } from '@angular/core';
import { Button } from 'primeng/button';
import { MessageService } from 'primeng/api';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { CreateEditProject } from './create-edit-project/create-edit-project';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { UserService } from '../user.service';
import { Observable } from 'rxjs';


@Component({
    selector: 'app-projects',
    imports: [Button, CommonModule],
    templateUrl: './projects.html',
    styleUrl: './projects.scss'
})
export class Projects {
    ref: DynamicDialogRef | undefined;
    team_id = 0;
    selectedCompany: number | null = null;

    constructor(
        public dialogService: DialogService,
        public messageService: MessageService,
        private route: ActivatedRoute,
        private userService: UserService
    ) {
        this.team_id = this.route.snapshot.params['id'];

    }

    ngOnInit() {
        this.userService.selectedCompany.subscribe(
            company => this.selectedCompany = company
        )
    }

    show(project_id?: number) {

        this.ref = this.dialogService.open(CreateEditProject, {
            data: {
                // get from localstorage. this is so we dont loss the company id when angular refreshes.
                company_id: this.selectedCompany || this.userService.getStoredCompanyId(),
                team_id: this.team_id,
                project_id: project_id ? project_id : null
            },
            header: `${project_id ? 'Edit' : 'Create a'} Project for Team ${this.team_id}`,
            width: '50vw',
            modal: true,
            // example
            breakpoints: {
                '960px': '75vw',
                '640px': '90vw'
            },
        });

        // this closes the dialog when data come back
        this.ref.onClose.subscribe((project: CreateEditProject) => {
            if (project) {
                console.log(project)
                this.messageService.add({ severity: 'secondary', summary: `Project ${project_id ? 'Updated' : 'Created'}`, detail: "test" });
            }
        });
    }
}
