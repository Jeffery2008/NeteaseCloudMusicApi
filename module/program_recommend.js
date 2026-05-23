// 推荐节目

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    cateId: Silian_query.type,
    limit: Silian_query.limit || 10,
    offset: Silian_query.offset || 0,
  }
  return Silian_request(
    'POST',
    `https://music.163.com/weapi/program/recommend/v1`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
