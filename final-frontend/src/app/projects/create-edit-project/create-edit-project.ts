import { Component } from '@angular/core';
import { Button } from 'primeng/button';
import { DynamicDialogRef, DynamicDialogConfig } from 'primeng/dynamicdialog';
import { JsonPipe } from '@angular/common';

@Component({
    selector: 'app-create-edit-project',
    imports: [Button, JsonPipe],
    templateUrl: './create-edit-project.html',
    styleUrl: './create-edit-project.scss'
})
export class CreateEditProject {

    receivedData: any;

    constructor(public ref: DynamicDialogRef, public config: DynamicDialogConfig) {
    }

    ngOnInit(): void {
        this.receivedData = this.config.data;
    }

    save() {
        // todo: save the data, then pass the data into the close method below to pass it back to parent, if needed
        let temp = "pie"
        this.ref.close(temp);
    }

    close() {
        this.ref.close();
    }
}
