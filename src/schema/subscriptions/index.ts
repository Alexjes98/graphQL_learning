import { gql } from 'graphql-tag';
import { withFilter } from 'graphql-subscriptions';
import { EVENTS } from '../../types.js';
import type { Context, Application } from '../../types.js';

export const subscriptionTypeDefs = gql`
  type Subscription {
    """
    Fires whenever a new application is submitted.
    Optionally filter by jobId to watch a specific listing.
    """
    applicationCreated(jobId: ID): Application!
  }
`;

export const subscriptionResolvers = {
  Subscription: {
    applicationCreated: {
      subscribe: withFilter(
        (_: unknown, __: unknown, { pubsub }: Context) =>
          pubsub.asyncIterator<{ applicationCreated: Application }>(
            EVENTS.APPLICATION_CREATED
          ),
        (
          payload: { applicationCreated: Application },
          variables: { jobId?: string }
        ) => {
          if (!variables.jobId) return true;
          return payload.applicationCreated.jobId === variables.jobId;
        }
      ),

      resolve: (payload: { applicationCreated: Application }): Application =>
        payload.applicationCreated,
    },
  },
};
