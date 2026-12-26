// 5. реализуем методы:
//Реализуем коллекцию с двумя источниками данных:
export interface DataSource<T> {
  load(): T[];
  save(items: T[]): void;
}

export class MemoryDataSource<T> implements DataSource<T> {
  private items: T[];

  constructor(initialItems: T[] = []) {
    this.items = [...initialItems];
  }

  load(): T[] {
    return [...this.items];
  }

  save(items: T[]): void {
    this.items = [...items];
  }
}

export class LocalStorageDataSource<T> implements DataSource<T> {
  constructor(private readonly key: string) { }

  load(): T[] {
    const json: string | null = localStorage.getItem(this.key);
    return json ? (JSON.parse(json) as T[]) : [];
  }

  save(items: T[]): void {
    localStorage.setItem(this.key, JSON.stringify(items));
  }
}

//получить все элементы коллекции.
export class Collection<T> {
  constructor(private readonly source: DataSource<T>) { }
  getAll(): T[] {
    return this.source.load();
  }

  //получить определенный элемент коллекции
  get(index: number): T | undefined {
    const items: T[] = this.source.load();
    return items[index];
  }

  //очистить коллекцию
  clear(): void {
    this.source.save([]);
  }

  //удалить определенный элемент коллекции
  remove(index: number): boolean {
    const items: T[] = this.source.load();
    if (!this.hasIndex(items, index)) return false;
    items.splice(index, 1);
    this.source.save(items);
    return true;
  }

  //заменить определенный элемент коллекции
  replace(index: number, newItem: T): boolean {
    const items: T[] = this.source.load();
    if (!this.hasIndex(items, index)) return false;
    items[index] = newItem;
    this.source.save(items);
    return true;
  }

  private hasIndex(items: T[], index: number): boolean {
    return Number.isInteger(index) && index >= 0 && index < items.length;
  }
}


