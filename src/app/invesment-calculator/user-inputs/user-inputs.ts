import { Component, EventEmitter, NgModule, Output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import type { InvesmentInput } from '../invesmentinput.modal';

@Component({
  selector: 'app-user-inputs',
  imports:  [ FormsModule ], 
  templateUrl: './user-inputs.html',
  styleUrl: './user-inputs.css',
})
export class UserInputs {
    @Output() calculate = new EventEmitter<InvesmentInput>;
  


  enteredInitialInvestment = signal('0');
  enteredYearlyContribution = signal('0');
  enteredExpectedReturn = signal('5'); 
  enteredDuration = signal('10'); 
  onSubmit() {
    this.calculate.emit({
      initialInvestment: +this.enteredInitialInvestment(),
      annualInvestment: +this.enteredYearlyContribution(),
      duration: +this.enteredDuration(),
      expectedReturn: +this.enteredExpectedReturn(),
    });
  }
}
