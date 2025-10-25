import { effect, Injectable, signal } from '@angular/core';
import { Todo } from '../models/todo.entity';

@Injectable({
  providedIn: 'root'
})
export class TodosService {
  private readonly _items = signal<Array<Todo>>([]);

  readonly items = this._items.asReadonly();

  constructor() {
    this._load();

    effect(() => {
      const items = this._items();
      localStorage.setItem('todos', JSON.stringify(items));
    });
  }

  add(title: string) {
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      title,
      completed: false
    };
    this._items.update(items => [...items, newTodo]);
  }

  toggle(id: string) {
    this._items.update(items =>
      items.map(item =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  }

  remove(id: string) {
    this._items.update(items => items.filter(item => item.id !== id));
  }

  private _load() {
    const storedTodos = localStorage.getItem('todos');
    if (storedTodos) {
      this._items.set(JSON.parse(storedTodos));
    } else {
      this._items.set([
        { id: crypto.randomUUID(), title: 'Implementar aplicação de tarefas', completed: false },
        { id: crypto.randomUUID(), title: 'Estudar Angular', completed: true },
        { id: crypto.randomUUID(), title: 'Aprender Tailwind CSS', completed: false },
        { id: crypto.randomUUID(), title: 'Fazer exercícios práticos', completed: false },
      ]);
    }
  }
}
