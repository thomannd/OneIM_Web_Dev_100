import { RouterModule } from '@angular/router';
import { IdentitiesListComponent } from './identities-list/identities-list.component';

const routes = [
  { path: '', component: IdentitiesListComponent }
];

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    RouterModule.forChild(routes)
  ],
  declarations: [IdentitiesListComponent]
})
export class CustomIdentitiesModule {}