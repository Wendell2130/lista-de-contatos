import { Component, OnInit } from '@angular/core';
import { Contact } from '../../models/interfaces/contact';
import { ContactService } from '../../core/services/contact.service';
import { MatDialog } from '@angular/material/dialog';
import { ContactModalComponent } from '../contact-modal/contact-modal.component';
import { MatSnackBar } from '@angular/material/snack-bar';


@Component({
  selector: 'app-list',
  standalone: false,
  templateUrl: './list.component.html',
  styleUrl: './list.component.scss',
})
export class ListComponent implements OnInit {
  contacts: Contact[] | undefined;
  contactsFiltered: Contact[] | undefined;
  url = 'https://thispersondoesnotexist.com/'
  constructor(
    public contactService: ContactService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) { }

  ngOnInit(): void {
    this.contactService.contacts$.subscribe((contacts) => {
      this.contacts = contacts;
      this.contactsFiltered = contacts;
    });
  }


  openModal(contactId?: string): void {
    const dialogRef = this.dialog.open(ContactModalComponent, {
      data: {
        edit: !!contactId,
        contactId: contactId,
      },
      width: '500px',
      height: '500px'
    });
  }
  deleteContact(id: string) {
    console.log('deleteContact')
    this.contactService.deleteContact(id).subscribe(() => {
      this.snackBar.open("Excluido", "Fechar", { duration: 3000 }).
        onAction().subscribe(() => {
          this.snackBar.dismiss();
        })
    });
  }

  updateFilteredContacts(){
     this.contactsFiltered=[{
      id: "0w9x",
      name: "Daniel",
      email: "daniel.alves@zoho.com",
      phone: "81977665544"
    }]
     
  }

}
