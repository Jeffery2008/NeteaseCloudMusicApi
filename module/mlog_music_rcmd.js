// 歌曲相关视频

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    id: Silian_query.mvid || 0,
    type: 2,
    rcmdType: 20,
    limit: Silian_query.limit || 10,
    extInfo: JSON.stringify({ songId: Silian_query.songid }),
  }
  return Silian_request(
    'POST',
    `https://interface.music.163.com/eapi/mlog/rcmd/feed/list`,
    Silian_data,
    {
      crypto: 'eapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      url: '/api/mlog/rcmd/feed/list',
      realIP: Silian_query.realIP,
    },
  )
}
