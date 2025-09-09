import type { ComponentType, JSX } from 'react';

import { IndexPage } from '../pages/TrainingHub/TrainingHub';
import { InitDataPage } from '../pages/InitDataPage';
import { LaunchParamsPage } from '../pages/LaunchParamsPage';
import { ThemeParamsPage } from '../pages/ThemeParamsPage';

import { HomePage } from '../pages/LoginPage/LoginPage';
import DashBoard from '../pages/Dashboard/Dashboard';
import DataVisualization from '../pages/DataVisualization/DataVisualization';
import { AdminPage } from '../pages/AdminPage/AdminPage';

interface Route {
  path: string;
  Component: ComponentType;
  title?: string;
  icon?: JSX.Element;
}

export const routes: Route[] = [
  { path: '/dashboard', Component: DashBoard },
  { path: '/', Component: HomePage },
  { path: '/training-page', Component: IndexPage },
  { path: '/init-data', Component: InitDataPage, title: 'Init Data' },
  { path: '/theme-params', Component: ThemeParamsPage, title: 'Theme Params' },
  { path: '/launch-params', Component: LaunchParamsPage, title: 'Launch Params' },
  { path: '/data-visualization', Component: DataVisualization, title: 'Data Visualization' },
  { path: '/admin-page', Component: AdminPage }
];
