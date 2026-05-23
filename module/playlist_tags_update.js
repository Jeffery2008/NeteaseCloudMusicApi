// 更新歌单标签

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    id: Silian_query.id,
    tags: Silian_query.tags,
  }
  return Silian_request(
    'POST',
    `https://interface3.music.163.com/eapi/playlist/tags/update`,
    Silian_data,
    {
      crypto: 'eapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      url: '/api/playlist/tags/update',
      realIP: Silian_query.realIP,
    },
  )
}
