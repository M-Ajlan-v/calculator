import { Component } from '@angular/core';

@Component({
  selector: 'app-calculator',
  imports: [],
  templateUrl: './calculator.component.html',
  styleUrl: './calculator.component.css'
})


export class CalculatorComponent {
  num1!: number;
  operator: string = '';
  displayValue: string = '0';
  num2!: number;
  result!: number;

  onNumClick(value: string) {
    if (!this.operator) {
      if (this.displayValue === '0') {
        this.displayValue = value;
      } else {
        this.displayValue += value;
      }
    } else {
      const operatorIndex = this.displayValue.indexOf(this.operator);
      if (this.displayValue.length === operatorIndex + 1) {
        this.displayValue += value;
      } else {
        this.displayValue += value;
      }
    }
  }

  onOperatorClick(op: string) {
    if (!this.operator) {
      this.num1 = Number(this.displayValue);
      this.operator = op;
      this.displayValue = this.num1.toString() + op;
    }
  }

  onEqualClick() {
    const operatorIndex = this.displayValue.indexOf(this.operator);
    this.num2 = Number(this.displayValue.substring(operatorIndex + 1));

    switch (this.operator) {
      case '+':
        this.result = this.num1 + this.num2;
        break;
      case '-':
        this.result = this.num1 - this.num2;
        break;
      case '*':
        this.result = this.num1 * this.num2;
        break;
      case '/':
        if (this.num2 === 0) {
          alert("Cannot divide by zero");
          this.result = 0;
        } else {
          this.result = this.num1 / this.num2;
        }
        break;
      default:
        this.result = this.num2;
        break;
    }

    this.displayValue = this.result.toString();
    this.operator = '';
  }

  onClearClick() {
    this.displayValue = '0';
    this.num1 = 0;
    this.num2 = 0;
    this.result = 0;
    this.operator = '';
  }
}

