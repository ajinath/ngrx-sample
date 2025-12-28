import { createSelector, createFeatureSelector } from '@ngrx/store';
import { DashboardFilterState } from './filter.state';

export const selectFilterState = createFeatureSelector<DashboardFilterState>('dashboardFilterState');

export const filterState = createSelector(selectFilterState, (state) => state.selectedPeriod);