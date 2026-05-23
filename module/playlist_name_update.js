// 更新歌单名

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    id: Silian_query.id,
    name: Silian_query.name,
  }
  return Silian_request(
    'POST',
    `https://interface3.music.163.com/eapi/playlist/update/name`,
    Silian_data,
    {
      crypto: 'eapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      url: '/api/playlist/update/name',
      realIP: Silian_query.realIP,
    },
  )
}
