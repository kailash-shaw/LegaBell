import { Injectable } from '@angular/core';
import { Http, Headers } from '@angular/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { HttpClient, HttpHeaders, HttpResponse} from '@angular/common/http';

const httpOptionsImg = {
  headers: new HttpHeaders({
  })
};

@Injectable({
  providedIn: 'root'
})
export class RoleManagementService {

  constructor(
    private http: Http,
    private httpc: HttpClient
  ) { 
  }

  updateRole(body: any): Observable<any> {
    const url = environment.api+ 'adminService/addRole';
    return this.http.post(url, body);
  }

  fetchFunctionalArea(body: any): Observable<any> {
    let headers = new Headers();
    headers.append('Content-type', 'application/json');
    const url = environment.api+ 'adminService/getAllFuncArea';
    return this.http.post(url, body, { headers: headers});
  }

  fetchRole(body: any): Observable<any> {
    const url = environment.api+ 'adminService/fetchRole';
    return this.http.post(url, body);
  }

  fetchPriviladges(body): Observable<any> {
    const url = environment.api+ 'adminService/getAllPrivileges';
    return this.http.post(url, body);
  }
  postAllData(body: any): Observable<any> {
    let headers = new Headers();
    headers.append('Content-type', 'application/json');
    const url = environment.api+ 'qaService/uploadStaticText';
    return this.http.post(url, body, { headers: headers});
  }
  postAllFileData(body){
    const url = environment.api+ 'qaService/uploadBuildingExcel';

      return this.httpc.post(url,body, httpOptionsImg)
  }
}
