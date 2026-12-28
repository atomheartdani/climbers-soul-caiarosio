import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { Opening } from '../models/opening.model';

@Service()
export class OpeningService {
  private httpClient = inject(HttpClient);

  getNextOpenings(loadAll: boolean): Observable<Opening[]> {
    let params = new HttpParams();
    params = params.append('loadAll', loadAll);

    return this.httpClient.get<Opening[]>(`/openings/getNext.php`, { params });
  }

  delete(id: number): Observable<void> {
    let params = new HttpParams();
    params = params.append('id', id);

    return this.httpClient.delete<void>(`/openings/delete.php`, { params });
  }

  saveOpening(opening: Opening): Observable<void> {
    return this.httpClient.post<void>(`/openings/save.php`, opening);
  }
}
