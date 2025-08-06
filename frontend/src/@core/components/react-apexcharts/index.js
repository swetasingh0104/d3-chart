import { lazy } from 'react';

// ! To avoid 'Window is not defined' error
const ReactApexcharts = lazy(() => import('react-apexcharts'));

export default ReactApexcharts;
