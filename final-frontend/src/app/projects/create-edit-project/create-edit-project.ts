import { Component } from '@angular/core';
import { Button } from 'primeng/button';
import { DynamicDialogRef, DynamicDialogConfig } from 'primeng/dynamicdialog';
import { JsonPipe, CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators, FormBuilder } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
    selector: 'app-create-edit-project',
    imports: [Button, ReactiveFormsModule, CommonModule],
    templateUrl: './create-edit-project.html',
    styleUrl: './create-edit-project.scss'
})
export class CreateEditProject {
    form!: FormGroup;
    receivedData: any;
    apiURL = "http://localhost:8080/projects"

    constructor(public ref: DynamicDialogRef, public config: DynamicDialogConfig, private fb: FormBuilder, private http: HttpClient) {
    }

    ngOnInit(): void {
        // this.form = this.fb.group({ name: [''] });
        this.receivedData = this.config.data;
        console.log(this.receivedData);
        if (this.receivedData.proj_id) {
            this.form = this.fb.group({
                name: [''],
                description: [''],
                teamId: +this.receivedData.team_id,
                active: this.receivedData.active
            });
            this.form.patchValue({
                name: this.receivedData.name,
                description: this.receivedData.description,
                active: this.receivedData.active
            });
        }
        else {
            this.form = this.fb.group({
                name: [''],
                description: [''],
                teamId: +this.receivedData.team_id,
                active: [false]
            });
        }
    }

    save() {

        // todo: save the data, then pass the data into the close method below to pass it back to parent, if needed
        // let temp = "pie"
        let temp;
        if (this.form.valid) {
            if (!this.receivedData.proj_id) {
                return this.http.post(this.apiURL, this.form.value)
                    .subscribe({
                        next: (res) => {
                            console.log('Response:', res);
                            // this.responseData = res;
                            temp = res;
                            this.ref.close(res);
                        },
                        error: (err) => console.error('Error:', err)
                    });
            } else {
                return this.http.patch(this.apiURL + '/' + this.receivedData.proj_id, this.form.value)
                    .subscribe({
                        next: (res) => {
                            console.log('Response:', res);
                            // this.responseData = res;
                            temp = res;
                            this.ref.close(res);
                        },
                        error: (err) => console.error('Error:', err)
                    });
            }

        }
        else {
            return;
        }
        // this.ref.onClose.subscribe((user: CreateUser) => {
        //     if (user) {
        //         console.log(user)
        //         this.messageService.add({ severity: 'secondary', summary: 'Complete', detail: "Project successfully created" });
        //     }
        // });
        // this.ref.close(temp);
    }

    close() {
        this.ref.close();
    }

    // loadUsers() {
    //     this.http.get(`http://localhost:8080/users/by-company/${this.selectedCompany?.id}`).subscribe(data => {
    //         this.users = data as any[];
    //         this.loading = false;
    //     });
    // }
}
