import { Component } from '@angular/core';
import { DynamicDialogRef, DynamicDialogConfig } from 'primeng/dynamicdialog';
import { Button } from 'primeng/button';
import { FormsModule } from '@angular/forms';
import { ListboxModule } from 'primeng/listbox';

interface Employees {
    id: number,
    name: string
}

@Component({
    selector: 'app-create-team',
    imports: [Button, FormsModule, ListboxModule],
    templateUrl: './create-team.html',
    styleUrl: './create-team.scss'
})
export class CreateTeam {

    employees!: Employees[];
    selectedEmployees!: Employees[];


    constructor(public ref: DynamicDialogRef, public config: DynamicDialogConfig) { }

    ngOnInit() {
        this.employees = [
            {
                id: 1,
                name: "Barinibus M."
            },
            {
                id: 2,
                name: "Bob D."
            },
            {
                id: 4,
                name: "Maximum B."
            },
        ]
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
