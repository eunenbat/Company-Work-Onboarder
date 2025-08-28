import { Component, Inject } from '@angular/core';
import { DynamicDialogRef, DynamicDialogConfig } from 'primeng/dynamicdialog';
import { Button } from 'primeng/button';
import { PasswordModule } from 'primeng/password';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { FloatLabelModule } from 'primeng/floatlabel';
import { ToggleSwitchModule } from 'primeng/toggleswitch';
import { InputMaskModule } from 'primeng/inputmask';
import { MessageService } from 'primeng/api';
import { MessageModule } from 'primeng/message';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject } from '@angular/core';
import { UserService } from '../../user.service';

@Component({
    selector: 'app-create-user',
    imports: [Button, PasswordModule, FormsModule, MessageModule, InputTextModule, FloatLabelModule, ToggleSwitchModule, InputMaskModule],
    templateUrl: './create-user.html',
    styleUrl: './create-user.scss'
})
export class CreateUser {

    messageService = Inject(MessageService);
    private http = inject(HttpClient);

    email!: string;
    pass!: string;
    confirm_pass!: string;
    firstName!: string;
    lastName!: string;
    phone: string | null = null;
    isadmin: boolean = false;
    companyId: number | null = 0;
    username = ""


    constructor(public ref: DynamicDialogRef, 
        public config: DynamicDialogConfig, 
        private userService: UserService,
        private messageServices: MessageService) { }

    ngOnInit() {
        this.userService.selectedCompany.subscribe(
            company => {
                this.companyId = company?.id || null;
            }
        )
    }

    save(form: any) {
        if (this.pass != this.confirm_pass) {
            return;
        }
        
        const headers = new HttpHeaders({
            'Content-Type': 'application/json',
        });

        const httpOptions = {
            headers: headers
        };

        if (form.valid) {
            return this.http.post('http://localhost:8080/users', form.form.value, httpOptions)
                .subscribe({
                    next: (data) => {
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
