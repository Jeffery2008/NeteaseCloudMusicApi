// 获取客户端歌曲下载链接

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    id: Silian_query.id,
    br: parseInt(Silian_query.br || 999000),
  }
  return Silian_request(
    'POST',
    `https://interface.music.163.com/eapi/song/enhance/download/url`,
    Silian_data,
    {
      crypto: 'eapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
      url: '/api/song/enhance/download/url',
    },
  )
}
