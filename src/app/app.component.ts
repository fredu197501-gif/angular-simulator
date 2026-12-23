import { Component } from '@angular/core';
import './training'
import { Color } from '../enums/Color';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  readonly companyName: string = 'РумТибет';

  readonly previousVisit: Date | null = null;

  private readonly VISIT_COUNT_KEY: string = 'visitCount';
  private readonly LAST_VISIT_KEY: string = 'lastVisitDate';

  constructor() {
    this.previousVisit = this.getLastVisit();

    this.saveLastVisit();

    this.incrementVisitCount();
  }


  isPrimaryColor(color: Color): boolean {
    return color === Color.RED || color === Color.GREEN || color === Color.BLUE;
  }


  private getLastVisit(): Date | null {
    const value: string | null = localStorage.getItem(this.LAST_VISIT_KEY);
    if (!value) {
      return null;
    }
    const date: Date = new Date(value);
    return isNaN(date.getTime()) ? null : date;
  }


  private saveLastVisit(): void {
    localStorage.setItem(this.LAST_VISIT_KEY, new Date().toISOString());
  }


  private getVisitCount(): number {
    const value: string | null = localStorage.getItem(this.VISIT_COUNT_KEY);
    return Number.parseInt(value ?? '', 10) || 0;
  }


  private incrementVisitCount(): void {
    const count: number = this.getVisitCount() + 1;
    localStorage.setItem(this.VISIT_COUNT_KEY, String(count));
  }
}