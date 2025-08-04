import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, filter, map, Observable, of, Subject, tap } from 'rxjs';
import { Contact } from '../../models/interfaces/contact';

@Injectable({
  providedIn: 'root'
})
export class ContactService {

  private readonly API = "http://localhost:3000/contacts";
  private contactsSubject = new BehaviorSubject<Contact[]>([]);
  public contacts$ = this.contactsSubject.asObservable();
 

  constructor(private http: HttpClient) {
    this.getContacts().subscribe((contacts) => {
      this.contactsSubject.next(contacts);

    });

  }

  private getContacts(term:string=''): Observable<Contact[]> {
    return this.http.get<Contact[]>(this.API).pipe(map((contacts)=>
      contacts.filter((contact)=>contact.name.toLowerCase().includes(term.toLowerCase()))));
   
  }
  
  public getContactById(id: string): Observable<Contact> {
    return this.http.get<Contact>(`${this.API}/${id}`)
  }

  public addContact(contact: Partial<Contact>): Observable<Contact> {
    const gerarId = () => Date.now().toString(36) + Math.random().toString(36).substring(2, 8);
    const fullContact = { id: gerarId, ...contact };
    return this.http.post<Contact>(this.API, fullContact).pipe(tap(() => {
      this.getContacts().subscribe((contacts) => {
        this.contactsSubject.next(contacts);
      });

    }));
  }

  public updateContact(contact: Contact): Observable<Contact> {
    return this.http.patch<Contact>(`${this.API}/${contact.id}`, contact).
      pipe(tap(() => {
        this.getContacts().subscribe((contacts) => {
          this.contactsSubject.next(contacts);
        });
      }));
  }

  public deleteContact(id: string): Observable<any> {
    return this.http.delete(`${this.API}/${id}`).pipe(tap(() => {
      this.getContacts().subscribe((contacts) => {
        this.contactsSubject.next(contacts);

      });
    }));
  }

  public filterContacts(term:string){
    this.getContacts(term).subscribe((contacts)=>{
      this.contactsSubject.next(contacts);
    })
  }


}
