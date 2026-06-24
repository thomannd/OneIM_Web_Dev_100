import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';

import { IdentitiesListComponent } from './custom-identities/identities-list/identities-list.component';

const routes: Routes = [
  {
    path: '',
    component: IdentitiesListComponent,
  },
];

@NgModule({
  imports: [CommonModule, FormsModule, RouterModule.forChild(routes)],
  declarations: [IdentitiesListComponent],
})
export class CustomIdentitiesModule {}