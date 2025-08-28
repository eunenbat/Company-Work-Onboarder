import { Component } from '@angular/core';
import { CreateAnnouncement } from './create-announcement/create-announcement';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { Button } from 'primeng/button';
import { MessageService } from 'primeng/api';
import { UserService } from '../user.service';
import { CardModule } from 'primeng/card';
import { CommonModule } from '@angular/common';
import { ChipModule } from 'primeng/chip';
import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { MessageModule } from 'primeng/message';
import Company from '../models/company.model';

@Component({
    selector: 'app-annoucements',
    imports: [Button, CardModule, CommonModule, ChipModule, MessageModule],
    templateUrl: './announcements.html',
    styleUrl: './announcements.scss'
})
export class Annoucements {

    private http = inject(HttpClient);
    ref: DynamicDialogRef | undefined;
    selectedCompany: Company | null = null;
    loading: boolean = true;
    announcements: any[] = [];
    public UserService = inject(UserService)

    constructor(public dialogService: DialogService, public messageService: MessageService, private userService: UserService) { }

    ngOnInit() {
        this.userService.selectedCompany.subscribe(
            company => {
                this.selectedCompany = company;
                // get announcements on load of component
                if (company) {
                    this.loadAnnouncements()
                }
                else {
                    this.announcements = [];
                }
            }
        )
    }

    show() {
        this.ref = this.dialogService.open(CreateAnnouncement, {
            data: this.selectedCompany?.id,
            header: 'Create an announcement',
            width: '400px',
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
                // reload announcements now that we've created a new one
                this.loadAnnouncements()
                // send a message that the announcement was created successfully
                this.messageService.add({ 
                    severity: 'success', 
                    summary: 'Success', 
                    detail: "Announcement created" 
                });
            }
        });
    }

    loadAnnouncements() {
        this.http.get(`http://localhost:8080/announcements/${this.selectedCompany?.id}`).subscribe(data => {
            this.announcements = data as any[];
            this.loading = false;
        });
    }

}
