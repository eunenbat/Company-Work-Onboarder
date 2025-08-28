import { Component, inject } from '@angular/core';
import { DynamicDialogRef, DynamicDialogConfig } from 'primeng/dynamicdialog';
import { Button } from 'primeng/button';
import { FormsModule } from '@angular/forms';
import { ListboxModule } from 'primeng/listbox';
import { UserService } from '../../user.service';
import { HttpClient } from '@angular/common/http';
import { InputTextModule } from 'primeng/inputtext';
import { FloatLabelModule } from 'primeng/floatlabel';
import { TextareaModule } from 'primeng/textarea';



interface Employees {
    id: number,
    name: string
}

@Component({
    selector: 'app-create-team',
    imports: [Button, FormsModule, ListboxModule, InputTextModule, FloatLabelModule, TextareaModule],
    templateUrl: './create-team.html',
    styleUrl: './create-team.scss'
})
export class CreateTeam {
    private http = inject(HttpClient);
    private userService = inject(UserService);
    employees: Employees[] = [];
    selectedEmployees: Employees[] = [];
    companyId: number | null = null;

    // Team fields
    name: string = '';
    description: string = '';


    constructor(public ref: DynamicDialogRef, public config: DynamicDialogConfig) { }

    async ngOnInit() {
        // Subscribe to the selected company from UserService
        this.userService.selectedCompany.subscribe(async (company) => {
            this.companyId = company?.id || null;

            if (company && company.id) {
                await this.loadEmployees(company.id);
            }
        });
    }


    private loadEmployees(companyId: number) {
        this.http.get(`http://localhost:8080/users/by-company/${companyId}`).subscribe({
            next: (data: any) => {
                console.log('Employee data received:', data); // Debug log
                this.employees = data.map((user: any) => ({
                    id: user.id,
                    name: `${user.firstName} ${user.lastName}`
                }));
                console.log('Mapped employees:', this.employees); // Debug log
            },
            error: (err) => {
                console.error('Failed to load employees', err);
                // Fallback to hardcoded data for now
                this.employees = [
                    { id: 1, name: "Barinibus M." },
                    { id: 2, name: "Bob D." },
                    { id: 4, name: "Maximum B." },
                ];
            }
        });
    }


    save(form: any) {
        console.log(form);

        if (form.valid) {

        if (!this.name.trim()) {
            alert('Please enter a team name');
            return;
        }

        const payload = {
            name: this.name,
            description: this.description,
            companyId: this.companyId,
            userIdList: this.selectedEmployees.map(emp => emp.id)
        };

        // form.form.value.selectedEmployees.map(emp: any => emp.id)
        // userIdList: this.selectedEmployees.map(emp => emp.id)

        this.http.post('http://localhost:8080/teams', payload).subscribe({
            next: (newTeam) => {
                console.log('Team created:', newTeam);
                this.ref.close(newTeam); // Pass new team back to parent
            },
            error: (err) => {
                console.error('Error creating team:', err);
                alert('Failed to create team');
            }
        });
        } else {
            return;
        }
    }

    close() {
        this.ref.close();
    }
}
