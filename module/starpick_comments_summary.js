// 云村星评馆 - 简要评论列表
module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    cursor: JSON.stringify({
      offset: 0,
      blockCodeOrderList: ['HOMEPAGE_BLOCK_NEW_HOT_COMMENT'],
      refresh: true,
    }),
  }
  return Silian_request(
    'POST',
    `https://interface3.music.163.com/eapi/homepage/block/page`,
    Silian_data,
    {
      crypto: 'eapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      url: '/api/homepage/block/page',
      realIP: Silian_query.realIP,
    },
  )
}
