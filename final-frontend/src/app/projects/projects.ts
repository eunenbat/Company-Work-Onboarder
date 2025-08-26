import { Component } from '@angular/core';
import { Button } from 'primeng/button';
import { MessageService } from 'primeng/api';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { CreateEditProject } from './create-edit-project/create-edit-project';

@Component({
    selector: 'app-projects',
    imports: [Button],
    templateUrl: './projects.html',
    styleUrl: './projects.scss'
})
export class Projects {
    ref: DynamicDialogRef | undefined;
    company_id = 1;

    constructor(public dialogService: DialogService, public messageService: MessageService) { }

    show() {
            this.ref = this.dialogService.open(CreateEditProject, { 
                data: this.company_id,
                header: 'Create an Project for Team 1',
                width: '50vw',
                modal:true,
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
                    this.messageService.add({ severity: 'secondary', summary: 'Project Created', detail: "test" });
                }
            });
        }
}
