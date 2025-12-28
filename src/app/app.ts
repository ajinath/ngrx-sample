import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { toSignal } from '@angular/core/rxjs-interop';
import { filterState } from './store/filter.selector';
import { dashboardFilter } from './store/filter.action';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  private store = inject(Store);
  protected readonly title = signal('angular-21-app');
  selectedPeriod = toSignal(this.store.select(filterState), { initialValue: 'None' });

  constructor()  {}

  changePeriod() { 
    this.store.dispatch(dashboardFilter({ period: 'Last 7 Days' }));
  }
}
