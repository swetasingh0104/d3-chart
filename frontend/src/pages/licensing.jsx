import { Helmet } from 'react-helmet-async';
import { useParams } from 'react-router-dom';

// ----------------------------------------------------------------------

export default function LicensingPage() {
  const params = useParams();
  return (
    <>
      <Helmet>
        <title> Licensing </title>
      </Helmet>
    </>
  );
}
