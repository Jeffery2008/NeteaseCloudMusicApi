// 更新歌单描述

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    id: Silian_query.id,
    desc: Silian_query.desc,
  }
  return Silian_request(
    'POST',
    `https://interface3.music.163.com/eapi/playlist/desc/update`,
    Silian_data,
    {
      crypto: 'eapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      url: '/api/playlist/desc/update',
      realIP: Silian_query.realIP,
    },
  )
}
