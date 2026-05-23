// 已收藏MV列表

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    limit: Silian_query.limit || 25,
    offset: Silian_query.offset || 0,
    total: true,
  }
  return Silian_request(
    'POST',
    `https://music.163.com/weapi/cloudvideo/allvideo/sublist`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
