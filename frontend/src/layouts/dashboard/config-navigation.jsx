import { Icon } from 'src/@core/components/icon';
import SvgColor from 'src/components/svg-color';

// ----------------------------------------------------------------------

const icon = (name) => (
  <SvgColor
    src={`/assets/icons/navbar/${name}.svg`}
    sx={{ width: 1, height: 1 }}
  />
);

const navConfig = [
  {
    title: 'dashboard',
    path: '/dashboard',
    icon: icon('ic_analytics'),
  },

  {
    title: 'Users',
    path: '/user',
    icon: icon('ic_user'),
  },

  {
    title: 'Organizations',
    path: '/org',
    icon: <Icon icon="octicon:organization-16" />,
  },
];

export default navConfig;
