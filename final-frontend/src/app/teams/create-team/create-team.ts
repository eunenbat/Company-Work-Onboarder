import { Component, inject } from '@angular/core';
import { DynamicDialogRef, DynamicDialogConfig } from 'primeng/dynamicdialog';
import { Button } from 'primeng/button';
import { FormsModule } from '@angular/forms';
import { ListboxModule } from 'primeng/listbox';
import { RequestService } from '../../request.service';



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
    private requestService = inject(RequestService);
    employees: Employees[] = [];
    selectedEmployees: Employees[] = [];

    // Team fields
    name: string = '';
    description: string = '';


    constructor(public ref: DynamicDialogRef, public config: DynamicDialogConfig) { }

    async ngOnInit() {
        // Get company ID from dialog data
        const companyId = this.config.data;
        
        try {
            // Fetch employees for this company
            const resp = await this.requestService.request(`http://localhost:8080/users/by-company/${companyId}`);
            if (resp.ok) {
                const data = await resp.json();
                this.employees = data.map((user: any) => ({
                    id: user.id,
                    name: `${user.firstName} ${user.lastName}`
                }));
            }
        } catch (err) {
            console.error('Failed to load employees', err);
            // Fallback to hardcoded data for now
            this.employees = [
                { id: 1, name: "Barinibus M." },
                { id: 2, name: "Bob D." },
                { id: 4, name: "Maximum B." },
            ];
        }
    }

    async save() {
        const payload = {
            name: this.name,
            description: this.description,
            employeeIds: this.selectedEmployees.map(emp => emp.id),
            companyId: this.config.data
        };

        try {
            const resp = await this.requestService.request({
                url: 'http://localhost:8080/teams',
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (resp.ok) {
                const newTeam = await resp.json();
                this.ref.close(newTeam); // Pass new team back to parent
            } else {
                alert('Failed to create team');
            }
        } catch (err) {
            alert('Error creating team');
        }
    }

    close() {
        this.ref.close();
    }
}
