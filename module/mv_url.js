// MV链接

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    id: Silian_query.id,
    r: Silian_query.r || 1080,
  }
  return Silian_request(
    'POST',
    `https://music.163.com/weapi/song/enhance/play/mv/url`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
