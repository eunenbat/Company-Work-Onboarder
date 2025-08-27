import { Component, inject } from '@angular/core';
import { DynamicDialogRef, DynamicDialogConfig } from 'primeng/dynamicdialog';
import { Button } from 'primeng/button';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { FloatLabelModule } from 'primeng/floatlabel';
import { TextareaModule } from 'primeng/textarea';
import { UserService } from '../../user.service';
import { MessageService } from 'primeng/api';
import { MessageModule } from 'primeng/message';
import { HttpClient } from '@angular/common/http';
import Company from '../../models/company.model';
import { combineLatest } from 'rxjs';
import User from '../../models/user.model';

@Component({
  selector: 'app-create-announcement',
  imports: [Button, FormsModule, InputTextModule, FloatLabelModule, TextareaModule, MessageModule],
  templateUrl: './create-announcement.html',
  styleUrl: './create-announcement.scss'
})
export class CreateAnnouncement {

    messageService = inject(MessageService);
    private http = inject(HttpClient);

    title!: string;
    announcement!: string;
    company: Company | null = null;
    user: User | null = null

    constructor(
        public ref: DynamicDialogRef, 
        public config: DynamicDialogConfig, 
        private userService: UserService,
        private messageServices: MessageService
    ) { }

    ngOnInit() {
        combineLatest([
            this.userService.selectedCompany,
            this.userService.currentUser
        ]).subscribe(([company, user]) => {
            this.company = company || null;
            this.user = user || null;
        })
    }

    save(form: any) {
        if (form.valid) {
            return this.http.post('http://localhost:8080/announcements', form.form.value)
                .subscribe({
                    next: (data) => {
                        console.log('data', data)
                        this.ref.close(data);
                    },
                    error: (err) => {
                        console.log(err)
                        this.messageServices.add({
                            severity: "error",
                            summary: "Error",
                            detail: err.message
                        })
                    }
                })
        } else {
            return;
        }
    }

    close() {
        this.ref.close();
    }
}
