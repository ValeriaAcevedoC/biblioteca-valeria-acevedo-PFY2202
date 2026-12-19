import { restHandlers } from './handlers/restHandlers'
import { graphqlHandlers } from './handlers/graphqlHandlers'

export const handlers = [
  ...restHandlers,
  ...graphqlHandlers,
]