import { Component, inject, OnInit, signal } from '@angular/core';
import { FizetesService } from '../../services/fizetes-service';
import { Fizetes } from '../../models/fizetes.model';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-megjelenites',
  styleUrl: './megjelenites.component.scss',
  templateUrl: './megjelenites.component.html',
})
export class MegjelenitesComponent implements OnInit {
  protected readonly fizetesService = inject(FizetesService);
  protected fizetesek = signal<Fizetes[]>([]);

  protected method = signal<string>("Banki átutalás");
  protected amount = signal<number>(15000);
  protected date = signal<string>("2026-04-03");

  aktivBeszuras = false;

  ngOnInit(): void {
    this.betoltes();
  }

  betoltes():void {
    this.fizetesService.osszesFizetes().subscribe({
      next : (data) => {
        this.fizetesek.set(data);
      }
    })
  }

  fizetesTorles(id : number):void{
    this.fizetesService.torlesFizetes(id).subscribe({
      next : () => this.betoltes()
    });
  }

  fizetesModositas(id : number):void{
    console.log("Módosítás" + id);
  }

  beszurMegnyit(){
    this.aktivBeszuras = !this.aktivBeszuras;
  }

  beszur(){
    this.fizetesService.beszurFizetes({
      payment_method : this.method(),
      amount : this.amount(),
      payment_date : new Date(this.date())
    }).subscribe({
      next : () => {
        this.betoltes();
        this.aktivBeszuras = false;
      }
    })
  }
}
