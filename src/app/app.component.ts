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
  // 1. Для названия компании используем свойство компонента и ангуляр-интерполяцию.
  readonly companyName: string = 'РумТибет';
  // 3. Создал метод, которая сохраняет в локальное хранилище дату последнего захода на страницу.
  // Вызываем ее в конструкторе.
  previousVisit: Date | null = null;

  private readonly VISIT_COUNT_KEY: string = 'visitCount';
  private readonly LAST_VISIT_KEY: string = 'lastVisitDate';

  constructor() {
    // 2. Создаём метод, который проверяет, является ли переданный цвет основным.
    console.log(this.isPrimaryColor(Color.RED));
    console.log(this.isPrimaryColor(Color.GREEN));
    console.log(this.isPrimaryColor(Color.BLUE));
    console.log(this.isPrimaryColor(Color.YELLOW));

    // 3. Создал метод, которая сохраняет в локальное хранилище дату последнего захода на страницу.
    // Вызываем ее в конструкторе.
    this.previousVisit = this.getLastVisit();
    console.log('Последнее посещение:', this.previousVisit);
    this.saveLastVisit();

    // 4. Создал метод, которое сохраняет в localStorage количество заходов на страницу.
    //  Вызываем ее в конструкторе.
    this.incrementVisitCount();
    console.log('Количество посещений:', this.getVisitCount());
  }

  // 2. Создаём метод, который проверяет, является ли переданный цвет основным.
  isPrimaryColor(color: Color): boolean {
    return color === Color.RED || color === Color.GREEN || color === Color.BLUE;
  }


  // 3. Создал метод. Дата последнего захода.
  private getLastVisit(): Date | null {
    const value: string | null = localStorage.getItem(this.LAST_VISIT_KEY);
    if (!value) {
      return null;
    }
    const date = new Date(value);
    return isNaN(date.getTime()) ? null : date;
  }

  private saveLastVisit(): void {
    localStorage.setItem(this.LAST_VISIT_KEY, new Date().toISOString());
  }

  // 4. Создал метод, которое сохраняет в localStorage количество заходов на страницу.
  //  Вызываем ее в конструкторе.
  private getVisitCount(): number {
    const value: string | null = localStorage.getItem(this.VISIT_COUNT_KEY);
    return Number.parseInt(value ?? '', 10) || 0;
  }

  private incrementVisitCount(): void {
    const count: number = this.getVisitCount() + 1;
    localStorage.setItem(this.VISIT_COUNT_KEY, String(count));
  }
}