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
  // 1. Для названия компании используем свойство компонента и ангуляр-интерполяцию.R
  readonly companyName = 'РумТибет';
  // 3. Создал метод, которая сохраняет в локальное хранилище дату последнего захода на страницу.
  // Вызываем ее в конструкторе.
  private readonly LAST_VISIT_KEY = 'lastVisitDate';
  previousVisit: Date | null = null;

  constructor() {
    // 2. Создаём метод, который проверяет, является ли переданный цвет основным.
    console.log(this.isPrimaryColor(Color.RED));
    console.log(this.isPrimaryColor(Color.GREEN));
    console.log(this.isPrimaryColor(Color.BLUE));
    console.log(this.isPrimaryColor(Color.YELLOW));

    // 3. Создал метод, которая сохраняет в локальное хранилище дату последнего захода на страницу.
    // Вызываем ее в конструкторе.
    this.previousVisit = this.getLastVisit();
    this.saveLastVisit();

    this.previousVisit = this.getLastVisit();
    console.log('Последнее посещение:', this.previousVisit);
    this.saveLastVisit();

    // 4. Создал метод, которое сохраняет в localStorage количество заходов на страницу.
    //  Вызываем ее в конструкторе.
    this.incrementVisitCount();
    this.previousVisit = this.getLastVisit();

    const visitCount = this.getVisitCount();
    console.log('Количество посещений:', visitCount);
  }

  // 2. Создаём метод, который проверяет, является ли переданный цвет основным.
  isPrimaryColor(color: Color): boolean {
    return color === Color.RED || color === Color.GREEN || color === Color.BLUE;
  }


  // 3. Создал метод
  private getLastVisit(): Date | null {
    const value = localStorage.getItem(this.LAST_VISIT_KEY);
    return value ? new Date(value) : null;
  }

  private saveLastVisit(): void {
    localStorage.setItem(this.LAST_VISIT_KEY, new Date().toISOString());
  }

  // 4. Создал метод, которое сохраняет в localStorage количество заходов на страницу.
  //  Вызываем ее в конструкторе.
  private readonly VISIT_COUNT_KEY = 'visitCount';

  private getVisitCount(): number {
    const value = localStorage.getItem(this.VISIT_COUNT_KEY);
    return value ? parseInt(value, 10) : 0;
  }

  private incrementVisitCount(): void {
    const count = this.getVisitCount() + 1;
    localStorage.setItem(this.VISIT_COUNT_KEY, count.toString());
  }
}

