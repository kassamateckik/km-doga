import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MegjelenitesComponent } from './megjelenites.component';

describe('MegjelenitesComponent', () => {
  let component: MegjelenitesComponent;
  let fixture: ComponentFixture<MegjelenitesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MegjelenitesComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(MegjelenitesComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
