import { Component } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-profile-editor',
  imports: [ReactiveFormsModule,FormsModule],
  templateUrl: './profile-editor.html',
  styleUrl: './profile-editor.css'
})
export class ProfileEditor {

  profileForm=new FormGroup({
    firstName:new FormControl(''),
    lastName:new FormControl('')
  })


  submitForm(){
    console.warn(this.profileForm.value)
  }

}
