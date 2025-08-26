import { Component } from '@angular/core';
import { DynamicDialogRef, DynamicDialogConfig } from 'primeng/dynamicdialog';
import { Button } from 'primeng/button';
import { PasswordModule } from 'primeng/password';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { FloatLabelModule } from 'primeng/floatlabel';
import { ToggleSwitchModule } from 'primeng/toggleswitch';
import { InputMaskModule } from 'primeng/inputmask';

@Component({
    selector: 'app-create-user',
    imports: [Button, PasswordModule, FormsModule, InputTextModule, FloatLabelModule, ToggleSwitchModule, InputMaskModule],
    templateUrl: './create-user.html',
    styleUrl: './create-user.scss'
})
export class CreateUser {

    email!: string;
    pass!: string;
    confirm_pass!: string;
    first!: string;
    last!: string;
    phone: string | null = null;
    isadmin: boolean = false;


    constructor(public ref: DynamicDialogRef, public config: DynamicDialogConfig) { }

    save() {
        // todo: save the data, then pass the data into the close method below to pass it back to parent, if needed
        let temp = "pie"
        this.ref.close(temp);
    }

    close() {
        this.ref.close();
    }
}
