import { readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { gql } from 'graphql-tag';

const __dirname = dirname(fileURLToPath(import.meta.url));

export const applicationTypeDefs = gql(
  readFileSync(join(__dirname, 'type-defs.graphql'), 'utf8')
);

export { applicationResolvers } from './resolvers.js';
