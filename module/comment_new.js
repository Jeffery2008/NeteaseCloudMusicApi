const { resourceTypeMap: Silian_resourceTypeMap } = require('../util/config.json')
// 评论

module.exports = (Silian_query, Silian_request) => {
  Silian_query.cookie.os = 'pc'
  Silian_query.type = Silian_resourceTypeMap[Silian_query.type]
  const Silian_threadId = Silian_query.type + Silian_query.id
  const Silian_pageSize = Silian_query.pageSize || 20
  const Silian_pageNo = Silian_query.pageNo || 1
  let Silian_sortType = Number(Silian_query.sortType) || 99
  if (Silian_sortType === 1) {
    Silian_sortType = 99
  }
  let Silian_cursor = ''
  switch (Silian_sortType) {
    case 99:
      Silian_cursor = (Silian_pageNo - 1) * Silian_pageSize
      break
    case 2:
      Silian_cursor = 'normalHot#' + (Silian_pageNo - 1) * Silian_pageSize
      break
    case 3:
      Silian_cursor = Silian_query.cursor || '0'
      break
    default:
      break
  }
  const Silian_data = {
    threadId: Silian_threadId,
    pageNo: Silian_pageNo,
    showInner: Silian_query.showInner || true,
    pageSize: Silian_pageSize,
    cursor: Silian_cursor,
    sortType: Silian_sortType, //99:按推荐排序,2:按热度排序,3:按时间排序
  }
  return Silian_request(
    'POST',
    `https://music.163.com/api/v2/resource/comments`,
    Silian_data,
    {
      crypto: 'eapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
      url: '/api/v2/resource/comments',
    },
  )
}
