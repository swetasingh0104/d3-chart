import { lazy, Suspense } from 'react';
import { Outlet, Navigate, useRoutes } from 'react-router-dom';

import DashboardLayout from 'src/layouts/dashboard';
import PendingRequestPage from 'src/pages/pending-request';

export const IndexPage = lazy(() => import('src/pages/app'));
export const UserPage = lazy(() => import('src/pages/user'));
export const UserDetailPage = lazy(
  () => import('src/sections/user/user-details'),
);
export const OrgDetailPage = lazy(() => import('src/sections/org/org-details'));
export const OrgPage = lazy(() => import('src/pages/org'));
export const LoginPage = lazy(() => import('src/pages/login'));
export const SettingsPage = lazy(() => import('src/pages/settings'));
export const Page404 = lazy(() => import('src/pages/page-not-found'));
export const LicensingPage = lazy(() => import('src/pages/licensing'));
export const ReportPage = lazy(() => import('src/pages/report'));
export const EmailPage = lazy(
  () => import('src/sections/settings/mail-config'),
);
export const JitsiPage = lazy(
  () => import('src/sections/settings/jitsi-setting'),
);
export const ChatgptPage = lazy(
  () => import('src/sections/settings/chatgpt-setting'),
);
export const PaymentPage = lazy(
  () => import('src/sections/settings/stripe-setting'),
);

export const OAuthPage = lazy(() => import('src/sections/settings/oauth'));
export const CuratorPage = lazy(() => import('src/sections/settings/curator'));
// ----------------------------------------------------------------------

export default function Router() {
  const routes = useRoutes([
    {
      element: (
        <DashboardLayout>
          <Suspense>
            <Outlet />
          </Suspense>
        </DashboardLayout>
      ),
      children: [
        { element: <UserPage />, index: true },
        { path: 'dashboard', element: <IndexPage /> },
        { path: 'user', element: <UserPage /> },
        { path: 'user/:id', element: <UserDetailPage /> },
        {
          path: 'org',
          element: <OrgPage />,
        },
        // {
        //   path: 'pending-requests',
        //   element: <PendingRequestPage />,
        // },
        {
          path: 'org/:id',
          element: <OrgDetailPage />,
        },

        {
          path: 'org/license/:id',
          element: <LicensingPage />,
        },
        {
          path: 'org/report/:id',
          element: <ReportPage />,
        },
        { path: 'settings', element: <EmailPage /> },
        { path: 'settings/email', element: <EmailPage /> },
        { path: 'settings/jitsi', element: <JitsiPage /> },
        { path: 'settings/chatgpt', element: <ChatgptPage /> },
        { path: 'settings/payment', element: <PaymentPage /> },
        {
          path: 'settings/oauth',
          element: <OAuthPage />,
        },
        { path: 'settings/curator', element: <CuratorPage /> },
      ],
    },
    {
      path: 'login',
      element: <LoginPage />,
    },
    {
      path: '404',
      element: <Page404 />,
    },
    {
      path: '*',
      element: <Navigate to="/404" replace />,
    },
  ]);

  return routes;
}
