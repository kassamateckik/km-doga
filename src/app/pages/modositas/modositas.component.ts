import { Component, inject, Input, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FizetesService } from '../../services/fizetes-service';
import { FormsModule } from '@angular/forms';
import { Fizetes } from '../../models/fizetes.model';
import { Observable } from 'rxjs';

@Component({
  imports: [FormsModule],
  selector: 'app-modositas',
  styleUrl: './modositas.component.scss',
  templateUrl: './modositas.component.html',
})
export class ModositasComponent implements OnInit {
  id:number|undefined;

  private readonly routerParam = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly fizetesService = inject(FizetesService);

  protected method = signal<string>("");
  protected amount = signal<number>(0);
  protected date = signal<string>("");

  ngOnInit(): void {
    this.id = Number(this.routerParam.snapshot.paramMap.get('id'));
    this.fizetesService.egyFizetes(this.id!).subscribe({
      next : (data) => {
        this.method.set(data.payment_method);
        this.amount.set(data.amount);
        this.date.set(data.payment_date.toString().split("T")[0]);
      }
    });
  }

  mentes(): void{
    this.fizetesService.modositFizetes(this.id!, {
      payment_method : this.method(),
      amount : this.amount(),
      payment_date : new Date(this.date())
    }).subscribe({
      next : () => this.router.navigate(["/megjelenites"])
    });
  }
}
