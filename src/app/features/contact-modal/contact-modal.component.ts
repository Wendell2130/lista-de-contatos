import { Component, Inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { ContactService } from '../../core/services/contact.service';
import { Contact } from '../../models/interfaces/contact';
import { MatSnackBar } from '@angular/material/snack-bar';
@Component({
  selector: 'app-contact-modal',
  standalone: false,
  templateUrl: './contact-modal.component.html',
  styleUrl: './contact-modal.component.scss',
})
export class ContactModalComponent implements OnInit {
  public contactBeingEdited: Contact | undefined;
  public phoneMask: string = '(00) 00000-0000||(00) 0000-0000';

  public contactForm: FormGroup = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.minLength(2)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    phone: new FormControl('', [Validators.required, Validators.minLength(10)]),
  });

  constructor(
    @Inject(MAT_DIALOG_DATA)
    public data: { edit: boolean; contactId?: string },
    private dialogRef: MatDialogRef<ContactModalComponent>,
    private contactService: ContactService,
    private snackBar: MatSnackBar
  ) { }

  ngOnInit(): void {

    if (this.data.edit && !!this.data.contactId) {


      this.contactService.getContactById(this.data.contactId).subscribe((contact) => {
        this.contactBeingEdited = contact;
        this.contactForm.patchValue({
          name: contact.name,
          email: contact.email,
          phone: contact.phone,
        });

      });

    }



  }
  createContact() {

    this.contactService.addContact(this.contactForm.value).subscribe({
      next: (isAdd) => {
        if (!!isAdd) {
          this.contactForm.reset();
          this.snackBar.open("adicionado", "Fechar", { duration: 3000 }).
            onAction().subscribe(() => {
              this.snackBar.dismiss();
            });
        }
      },
      error: (err) => {
        this.dialogRef.close();
        this.snackBar.open("Erro: ", "Fechar",
          {
            duration: 3000,
            verticalPosition: 'top'
          })
          .onAction().subscribe(() => {
            this.snackBar.dismiss();
          });
      }
    })
  }

  updateContact() {
    const id = this.contactBeingEdited?.id;
    this.contactService.updateContact({ id, ...this.contactForm.value }).
      subscribe((c) => {
       this.dialogRef.close();
        if (!!c) {
         
          this.snackBar.open("Alteração Efetuada!", "Fechar",
            { duration: 3000 }).onAction().subscribe(() => {

              this.snackBar.dismiss();
            })
        }
      })
  }

}

