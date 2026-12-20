import { handleMockApi } from '../_shared/mock-api'

export const onRequest: PagesFunction = async (context) =>
  handleMockApi(context.request)
