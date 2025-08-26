import { Routes } from '@angular/router';
import { Login } from './login/login';
import { SelectCompany } from './select-company/select-company';
import { Annoucements } from './announcements/announcements';
import { Teams } from './teams/teams';
import { Projects } from './projects/projects';
import { Users } from './users/users';

export const routes: Routes = [
    {
        path: '',
        component: Login
    },
    {
        path: 'select-company', 
        component: SelectCompany
    },
    {
        path: 'announcements',
        component: Annoucements
    },
    {
        path: 'teams',
        component: Teams
    },
    {
        path: 'projects/:id',
        component: Projects
    },
    {
        path: 'users',
        component: Users
    }

];
