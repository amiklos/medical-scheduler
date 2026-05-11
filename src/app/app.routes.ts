import { Routes } from '@angular/router';
import { TemplateForm } from './components/template-form/template-form';
import { ScheduleForm } from './components/schedule-form/schedule-form';


export const routes: Routes = [
    { 
        path: 'template-form',
        title: 'Register',
        component: TemplateForm,
    },
    { 
        path: 'schedule-form',
        title: 'Schedule month',
        component: ScheduleForm,
    },
];
