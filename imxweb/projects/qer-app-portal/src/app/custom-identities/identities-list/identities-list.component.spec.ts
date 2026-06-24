import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { of } from 'rxjs';

import { IdentitiesListComponent } from './identities-list.component';
import { IdentitiesService } from '../identities.service';

describe('IdentitiesListComponent', () => {
  let component: IdentitiesListComponent;
  let fixture: ComponentFixture<IdentitiesListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [IdentitiesListComponent],
      imports: [FormsModule],
      providers: [
        {
          provide: IdentitiesService,
          useValue: {
            getIdentities: () => of({ TotalCount: 0, Entities: [] }),
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(IdentitiesListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
