import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Contact } from '../../models/interfaces/contact';

@Injectable({
  providedIn: 'root'
})
export class ContactService {

 private readonly API = "http://localhost:3000/contacts";

  constructor(private http: HttpClient) { }

  public getContacts(): Observable<Contact[]> {
    return this.http.get<Contact[]>(this.API);
  }

  public addContact(contact: Partial<Contact>): Observable<Contact> {
    const gerarId = () => Date.now().toString(36) + Math.random().toString(36).substring(2, 8);
    const fullContact = { id: gerarId, ...contact };
    return this.http.post<Contact>(this.API, fullContact);
  }

  public updateContact(contact: Contact): Observable<Contact> {
    return this.http.patch<Contact>(`${this.API}/${contact.id}`, contact);
  }

  public deleteContact(id: string): Observable<any> {
    return this.http.delete(`${this.API}/${id}`);
  }

 

 
}
