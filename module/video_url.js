// 视频链接

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    ids: '["' + Silian_query.id + '"]',
    resolution: Silian_query.res || 1080,
  }
  return Silian_request(
    'POST',
    `https://music.163.com/weapi/cloudvideo/playurl`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
