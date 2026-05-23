// 相关视频

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    id: Silian_query.id,
    type: /^\d+$/.test(Silian_query.id) ? 0 : 1,
  }
  return Silian_request(
    'POST',
    `https://music.163.com/weapi/cloudvideo/v1/allvideo/rcmd`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
