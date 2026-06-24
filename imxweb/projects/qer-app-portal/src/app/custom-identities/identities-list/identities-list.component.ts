import { Component, OnInit } from '@angular/core';
import { IdentitiesService, Identity } from '../identities.service';

@Component({
  selector: 'app-identities-list',
  templateUrl: './identities-list.component.html',
  styleUrls: ['./identities-list.component.scss'],
  standalone: false,
})
export class IdentitiesListComponent implements OnInit {

  identities: Identity[] = [];
  loading = true;
  error: string | null = null;
  searchTerm = '';

  constructor(private svc: IdentitiesService) {}

  ngOnInit(): void {
    this.svc.getIdentities().subscribe({
      next: (res) => {
        this.identities = res.Entities ?? res;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Could not load identities.';
        this.loading = false;
        console.error(err);
      }
    });
  }

  get filtered(): Identity[] {
    const t = this.searchTerm.toLowerCase();
    return this.identities.filter(i =>
      i.DisplayName?.toLowerCase().includes(t) ||
      i.Department?.toLowerCase().includes(t)
    );
  }
}