// 公开隐私歌单

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    id: Silian_query.id,
    privacy: 0,
  }
  return Silian_request(
    'POST',
    `https://interface.music.163.com/eapi/playlist/update/privacy`,
    Silian_data,
    {
      crypto: 'eapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
      url: '/api/playlist/update/privacy',
    },
  )
}
