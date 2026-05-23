// 曲风详情

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    tagId: Silian_query.tagId,
  }
  return Silian_request(
    'POST',
    `https://music.163.com/api/style-tag/home/head`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
