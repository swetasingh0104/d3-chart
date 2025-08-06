import { Helmet } from 'react-helmet-async';
import { useParams } from 'react-router-dom';
// import ReportView from 'src/sections/report/index';

// ----------------------------------------------------------------------

export default function ReportPage() {
  const params = useParams();
  return (
    <>
      <Helmet>
        <title> Report </title>
      </Helmet>

      {/* <ReportView id={params.id} /> */}
    </>
  );
}
