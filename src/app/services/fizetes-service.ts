import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Fizetes, FizetesPayload } from '../models/fizetes.model';

@Injectable({
    providedIn : "root"
})
export class FizetesService {
    protected readonly http = inject(HttpClient);
    protected readonly apiUrl = "http://172.22.1.193/api/v1/payments";

    osszesFizetes():Observable<Fizetes[]> {
        return this.http.get<Fizetes[]>(this.apiUrl); 
    }

    egyFizetes(id:number):Observable<Fizetes> {
        return this.http.get<Fizetes>(`${this.apiUrl}/${id}`); 
    }

    beszurFizetes(fizetes:FizetesPayload):Observable<void> {
        return this.http.post<void>(this.apiUrl, fizetes);
    }

    torlesFizetes(id:number):Observable<void>{
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }

    modositFizetes(id:number, ujFizetes:FizetesPayload):Observable<void>{
        return this.http.put<void>(`${this.apiUrl}/${id}`, ujFizetes);
    }
}
