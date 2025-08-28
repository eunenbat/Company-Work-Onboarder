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
import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { UserService } from '../user.service';
import Company from '../models/company.model';

@Component({
    selector: 'app-teams',
    imports: [Button, CardModule, CommonModule, DividerModule, ButtonModule],
    templateUrl: './teams.html',
    styleUrl: './teams.scss'
})
export class Teams {

    private http = inject(HttpClient);
    public UserService = inject(UserService)
    ref: DynamicDialogRef | undefined;
    company_id = 1;
    selectedCompany: Company | null = null;
    loading: boolean = true;
    // I know this is bad. I'll fix if there's time
    teams: any[] = [];

    constructor(
        public dialogService: DialogService, 
        public messageService: MessageService, 
        private router: Router,
        private userService: UserService
    ) { }

    ngOnInit() {
        this.userService.selectedCompany.subscribe(
            company => {
                this.selectedCompany = company;
                if (company) {
                    this.loadTeams();
                } else {
                    this.teams = [];
                }
            }
        )

    }

    show() {
        this.ref = this.dialogService.open(CreateTeam, {
            data: { companyId: this.selectedCompany?.id},
            header: 'Create a new Team',
            width: '500px',
            modal: true,
            breakpoints: {
                '960px': '75vw',
                '640px': '90vw'
            },
        });

        // this closes the dialog when data come back
        this.ref.onClose.subscribe((team: CreateTeam) => {
            if (team) {
                this.loadTeams()
                this.messageService.add({ 
                    severity: 'success', 
                    summary: 'Success', 
                    detail: "Team Created" });
            }
        })
    }

    viewProjects(team_id: number) {
        console.log(team_id)
        this.router.navigate(['/projects', team_id]);
    }

    loadTeams() {
        this.http.get(`http://localhost:8080/teams/${this.selectedCompany?.id}`).subscribe(data => {
            this.teams = data as any[];
            this.loading = false;
      
        });
    }
}
