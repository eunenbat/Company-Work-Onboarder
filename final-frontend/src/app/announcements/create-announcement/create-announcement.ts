import { Component } from '@angular/core';
import { DynamicDialogRef, DynamicDialogConfig } from 'primeng/dynamicdialog';
import { Button } from 'primeng/button';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { FloatLabelModule } from 'primeng/floatlabel';
import { TextareaModule } from 'primeng/textarea';

@Component({
  selector: 'app-create-announcement',
  imports: [Button, FormsModule, InputTextModule, FloatLabelModule, TextareaModule],
  templateUrl: './create-announcement.html',
  styleUrl: './create-announcement.scss'
})
export class CreateAnnouncement {

    title!: string;
    announcement!: string;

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
