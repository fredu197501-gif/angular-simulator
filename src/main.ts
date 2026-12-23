import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';
import { Collection, MemoryDataSource } from './app/collection';

const numbers: Collection<number> = new Collection<number>(new MemoryDataSource<number>([1, 2, 3]));
console.log('Коллекция:', numbers.getAll());
console.log('Второй элемент:', numbers.get(1));

numbers.replace(0, 10);
console.log('После замены:', numbers.getAll());

numbers.remove(1);
console.log('После удаления:', numbers.getAll());

numbers.clear();
console.log('После очистки:', numbers.getAll());

bootstrapApplication(AppComponent, appConfig)
  .catch((err: unknown) => console.error(err));
