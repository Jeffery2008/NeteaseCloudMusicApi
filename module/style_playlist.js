// 曲风-歌单

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    cursor: Silian_query.cursor || 0,
    size: Silian_query.size || 20,
    tagId: Silian_query.tagId,
    sort: 0,
  }
  return Silian_request(
    'POST',
    `https://music.163.com/api/style-tag/home/playlist`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
