import { readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { gql } from 'graphql-tag';

const __dirname = dirname(fileURLToPath(import.meta.url));

export const userTypeDefs = gql(
  readFileSync(join(__dirname, 'type-defs.graphql'), 'utf8')
);

export { userResolvers } from './resolvers.js';
