// 曲风-专辑

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    cursor: Silian_query.cursor || 0,
    size: Silian_query.size || 20,
    tagId: Silian_query.tagId,
    sort: Silian_query.sort || 0,
  }
  return Silian_request(
    'POST',
    `https://music.163.com/api/style-tag/home/album`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
