import { createReducer, on } from '@ngrx/store';
import { initialState } from './filter.state'
import { dashboardFilter } from './filter.action';

export const dashboardFilterReducer = createReducer(
  initialState,
  on(dashboardFilter, (state, { period }) => ({ ...state, selectedPeriod: period }))
);