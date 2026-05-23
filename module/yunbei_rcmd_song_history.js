// 云贝推歌历史记录

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    page: JSON.stringify({
      size: Silian_query.size || 20,
      cursor: Silian_query.cursor || '',
    }),
  }
  return Silian_request(
    'POST',
    `https://music.163.com/weapi/yunbei/rcmd/song/history/list`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
