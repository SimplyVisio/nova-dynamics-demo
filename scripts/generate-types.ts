const fs = require('fs');
const path = require('path');

const snapshotPath = path.resolve(
  __dirname,
  '../schemas/snapshots/snapshot.json'
);

const outputPath = path.resolve(__dirname, '../types/directus-schema.ts');

const snapshot = JSON.parse(fs.readFileSync(snapshotPath, 'utf-8'));

const fields = snapshot.data.fields;

const collections: Record<string, any[]> = {};

fields.forEach((field: any) => {
  if (!collections[field.collection]) {
    collections[field.collection] = [];
  }

  collections[field.collection]!.push(field);
});

function mapType(type: string) {
  switch (type) {
    case 'uuid':
    case 'string':
    case 'text':
    case 'timestamp':
      return 'string';

    case 'decimal':
    case 'integer':
    case 'float':
      return 'number';

    case 'boolean':
      return 'boolean';

    default:
      return 'any';
  }
}

let output = `/* eslint-disable */
// AUTO-GENERATED FILE – DO NOT EDIT
// Generated from Directus schema snapshot

`;

Object.entries(collections).forEach(([collection, fields]) => {
  const interfaceName =
    collection.charAt(0).toUpperCase() + collection.slice(1);

  output += `export interface ${interfaceName} {\n`;

  fields.forEach((field: any) => {
    const type = mapType(field.type);
    const optional = field.schema.is_nullable ? '?' : '';

    output += `  ${field.field}${optional}: ${type}\n`;
  });

  output += `}\n\n`;
});

output += `export interface Schema {\n`;

Object.keys(collections).forEach((collection) => {
  const interfaceName =
    collection.charAt(0).toUpperCase() + collection.slice(1);

  output += `  ${collection}: ${interfaceName}[]\n`;
});

output += `}\n`;

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, output);

console.log('✅ Types generated at types/directus-schema.ts');
