import { readBody } from 'nuxt/server'
import * as v from 'valibot'
import { eventHandlerWithOAuthSession } from '#server/utils/atproto/oauth'
import { changeCollectionItems } from '#server/utils/atproto/utils/collection-writes'
import { getCollectionRouteParams } from '#server/utils/atproto/utils/request'
import { CollectionItemsChangeSchema } from '#shared/schemas/social'

/**
 * POST /api/social/collections/:identifier/:rkey/items
 *
 * Adds and removes items in a collection owned by the logged-in user.
 */
export default eventHandlerWithOAuthSession(async (event, session) =>
  changeCollectionItems(
    session,
    getCollectionRouteParams(event),
    v.parse(CollectionItemsChangeSchema, await readBody(event)),
  ),
)
