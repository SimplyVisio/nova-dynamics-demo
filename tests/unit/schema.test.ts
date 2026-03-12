import snapshot = require('../../schemas/snapshots/snapshot.json');

describe('Directus Schema Validator', () => {
  const fields = snapshot.data.fields;
  const relations = snapshot.data.relations;
  const collections = snapshot.data.collections;

  it('all fields should have documentation', () => {
    const undocumented = fields.filter(
      (f: any) => !f.meta?.note && !f.meta?.description
    );

    expect(undocumented.length).toBe(0);
  });

  it('foreign key fields must include documentation', () => {
    relations.forEach((rel: any) => {
      const field = fields.find((f: any) => f.field === rel.field);

      expect(field?.meta?.note).toBeDefined();
    });
  });

  it('collections should follow snake_case naming', () => {
    collections.forEach((c: any) => {
      const snakeCase = /^[a-z0-9_]+$/;

      expect(snakeCase.test(c.collection)).toBe(true);
    });
  });
});
