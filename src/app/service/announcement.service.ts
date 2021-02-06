import { Injectable } from '@angular/core';
import { Http, Headers } from '@angular/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AnnouncementService {

  constructor(
    private http: Http
  ) { 
  }

  updateAnnounement(body: any): Observable<any> {
    const url = environment.api+ 'announcement/save';
    return this.http.post(url, body);
  }

  fetchAnnouncement(body: any): Observable<any> {
    const url = environment.api+ 'announcement/getSingleData';
    return this.http.post(url, body);
  }


}
