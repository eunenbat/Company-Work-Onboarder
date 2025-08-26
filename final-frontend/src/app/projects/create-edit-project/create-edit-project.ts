import { Component } from '@angular/core';
import { Button } from 'primeng/button';
import { DynamicDialogRef, DynamicDialogConfig } from 'primeng/dynamicdialog';

@Component({
    selector: 'app-create-edit-project',
    imports: [Button],
    templateUrl: './create-edit-project.html',
    styleUrl: './create-edit-project.scss'
})
export class CreateEditProject {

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
