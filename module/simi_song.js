// 相似歌曲

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    songid: Silian_query.id,
    limit: Silian_query.limit || 50,
    offset: Silian_query.offset || 0,
  }
  return Silian_request(
    'POST',
    `https://music.163.com/weapi/v1/discovery/simiSong`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
