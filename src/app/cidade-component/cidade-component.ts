import { Component } from '@angular/core';
import { Cidade } from './cidade';
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-cidade-component',
  standalone: false,
  templateUrl: './cidade-component.html',
  styleUrl: './cidade-component.css'
})
export class CidadeComponent {

  cidades: Cidade[] = [];
  FormGroupcidade: FormGroup;

  constructor(private formBuilder: FormBuilder) {
    this.FormGroupcidade = this.formBuilder.group({
      id: [''],
      city: [''],
      state: [''],
      country: ['']
    });
  }

  save() {
    this.cidades.push(this.FormGroupcidade.value);
    this.FormGroupcidade.reset();
  }
}
