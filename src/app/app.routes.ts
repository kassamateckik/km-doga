import { Routes } from '@angular/router';
import { MegjelenitesComponent } from './pages/megjelenites/megjelenites.component';
import { ModositasComponent } from './pages/modositas/modositas.component';

export const routes: Routes = [
    {
        path : "modositas/:id",
        component : ModositasComponent
    },
    {
        path : "megjelenites",
        component : MegjelenitesComponent
    },
    {
        path : "**",
        component : MegjelenitesComponent
    }
];
