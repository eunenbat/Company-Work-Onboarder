import { Component } from '@angular/core';
import { Button } from 'primeng/button';
import { MessageService } from 'primeng/api';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { CreateEditProject } from './create-edit-project/create-edit-project';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { UserService } from '../user.service';
import { Observable } from 'rxjs';
import Company from '../models/company.model';
import { HttpClient } from '@angular/common/http';

interface TeamProjects {
    id: number,
    description: string,
    name: string,
    active: boolean
}



@Component({
    selector: 'app-projects',
    imports: [Button, CommonModule],
    templateUrl: './projects.html',
    styleUrl: './projects.scss'
})
export class Projects {
    ref: DynamicDialogRef | undefined;
    team_id = 0;
    team_name = '';
    selectedCompany: Company | null = null;
    apiURL = "http://localhost:8080/projects/"
    teamProjects?: TeamProjects[];
    teamProjectsMap: { [id: number]: TeamProjects } = {};


    constructor(
        public dialogService: DialogService,
        public messageService: MessageService,
        private route: ActivatedRoute,
        private userService: UserService,
        private http: HttpClient
    ) {
        this.team_id = this.route.snapshot.params['id'];
        if (this.team_id) {
            this.loadProjects()
        }
    }

    ngOnInit() {
        this.userService.selectedCompany.subscribe(
            company => this.selectedCompany = company
        )
        interface TeamResponse {
            name: string;
        }

        this.http.get<TeamResponse>(`http://localhost:8080/teams/team/${this.team_id}`).subscribe(data => {
            this.team_name = data.name;
            // console.log(this.team_name);
        })
    }

    show(project_id?: number) {
        // console.log(project_id)
        const projectData =
            project_id !== undefined ? this.teamProjectsMap[project_id] : {};

        this.ref = this.dialogService.open(CreateEditProject, {
            data: {
                proj_id: project_id,
                team_id: this.team_id,
                ...projectData
                // ...(project_id !== undefined && this.teamProjects ? this.teamProjects[project_id] : {
                //     // name: String,
                //     // description: String,
                //     // team: String,
                //     // active: Boolean,
                // }),

            },


            header: `${project_id ? 'Edit Project ' + project_id : 'Create a Project'} for Team ${this.team_id}`,
            width: '500px',
            modal: true,
            breakpoints: {
                '960px': '75vw',
                '640px': '90vw'
            },
        });

        // this closes the dialog when data come back
        this.ref.onClose.subscribe((project: CreateEditProject) => {
            if (project) {
                // console.log("onClose: " + project)
                this.loadProjects();
                this.messageService.add({ 
                    severity: 'success', 
                    summary: "Success", 
                    detail: `Project ${project_id ? 'Updated' : 'Created'}`
                });
            }
        });
    }
    loadProjects() {
        this.http.get<TeamProjects[]>(this.apiURL + "team/" + this.team_id).subscribe(data => {
            this.teamProjects = data;
            // console.log(this.teamProjects);
            this.teamProjectsMap = {};
            for (const project of this.teamProjects) {
                this.teamProjectsMap[project.id] = project;
            }
        })

    }
}
