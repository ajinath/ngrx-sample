import { createAction, props } from '@ngrx/store';

export const dashboardFilter = createAction('[DashboardFilter] apply filter', props<{ period: string }>());