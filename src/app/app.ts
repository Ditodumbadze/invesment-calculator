
import { Component, signal, } from '@angular/core';
import { Header } from './invesment-calculator/header/header';
import { UserInputs } from './invesment-calculator/user-inputs/user-inputs';
import { InvestmentResults } from './invesment-calculator/investment-results/investment-results';
import type { InvesmentInput } from './invesment-calculator/invesmentinput.modal';

@Component({
  selector: 'app-root',
  imports: [Header, UserInputs, InvestmentResults],
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('invesment-calculator');

  resultsDate = signal<{
    year: number;
    interest: number;
    valueEndOfYear: number;
    annualInvestment: number;
    totalInterest: number;
    totalAmountInvested: number;
  }[] | undefined>(undefined);

  calculateInvestmentResults(data: InvesmentInput) {
    const { initialInvestment, annualInvestment, duration, expectedReturn } =
      data;
    const annualData = [];
    let investmentValue = initialInvestment;

    for (let i = 0; i < duration; i++) {
      const year = i + 1;
      const interestEarnedInYear = investmentValue * (expectedReturn / 100);
      investmentValue += interestEarnedInYear + annualInvestment;
      const totalInterest =
        investmentValue - annualInvestment * year - initialInvestment;
      annualData.push({
        year: year,
        interest: interestEarnedInYear,
        valueEndOfYear: investmentValue,
        annualInvestment: annualInvestment,
        totalInterest: totalInterest,
        totalAmountInvested: initialInvestment + annualInvestment * year,
      });
    }

    this.resultsDate.set(annualData);
  }
}
