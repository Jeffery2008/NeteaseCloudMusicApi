// 歌手相关视频

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    artistId: Silian_query.id,
    page: JSON.stringify({
      size: Silian_query.size || 10,
      cursor: Silian_query.cursor || 0,
    }),
    tab: 0,
    order: Silian_query.order || 0,
  }
  return Silian_request(
    'POST',
    `https://music.163.com/weapi/mlog/artist/video`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
