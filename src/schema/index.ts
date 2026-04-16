import { mergeTypeDefs, mergeResolvers } from '@graphql-tools/merge';
import type { DocumentNode } from 'graphql';
import { userTypeDefs, userResolvers } from './objects/user/index.js';
import { jobTypeDefs, jobResolvers } from './objects/job/index.js';
import { applicationTypeDefs, applicationResolvers } from './objects/application/index.js';
import { queryTypeDefs, queryResolvers } from './queries/index.js';
import { mutationTypeDefs, mutationResolvers } from './mutations/index.js';
import { subscriptionTypeDefs, subscriptionResolvers } from './subscriptions/index.js';

const allTypeDefs = [
  userTypeDefs,
  jobTypeDefs,
  applicationTypeDefs,
  queryTypeDefs,
  mutationTypeDefs,
  subscriptionTypeDefs,
].filter((t): t is DocumentNode => t !== null);

export const typeDefs = mergeTypeDefs(allTypeDefs);

export const resolvers = mergeResolvers([
  userResolvers,
  jobResolvers,
  applicationResolvers,
  queryResolvers,
  mutationResolvers,
  subscriptionResolvers,
]);
