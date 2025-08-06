import { Helmet } from 'react-helmet-async';
// import { Dashboard } from 'src/sections/dashboard';
import { AppView } from 'src/sections/overview/view';

// ----------------------------------------------------------------------

export default function AppPage() {
  return (
    <>
      <Helmet>
        <title> Dashboard </title>
      </Helmet>
      <AppView />
    </>
  );
}
