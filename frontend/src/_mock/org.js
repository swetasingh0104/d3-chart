import { sample } from 'lodash';
import { faker } from '@faker-js/faker';

// ----------------------------------------------------------------------

export const Orgs = [...Array(24)].map((_, index) => ({
  id: faker.string.uuid(),
  url: `/assets/images/avatars/avatar_${index + 1}.jpg`,
  name: faker.person.fullName(),
  country: faker.company.name(),
  users: faker.datatype.boolean(),
  industry: sample(['active', 'banned']),
}));
