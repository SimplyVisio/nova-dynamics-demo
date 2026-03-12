import type { Schema } from './directus-schema';

type Customers = Schema['customers'][0];

const customer: Customers = {
  id: '1',
  full_name: 'Test',
  email: 'test@test.com',
};
