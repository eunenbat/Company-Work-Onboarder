import { Component } from '@angular/core';
import { DynamicDialogRef, DynamicDialogConfig } from 'primeng/dynamicdialog';
import { Button } from 'primeng/button';

@Component({
    selector: 'app-create-user',
    imports: [Button],
    templateUrl: './create-user.html',
    styleUrl: './create-user.scss'
})
export class CreateUser {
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
