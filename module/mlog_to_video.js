// 将mlog id转为video id

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    mlogId: Silian_query.id,
  }
  return Silian_request(
    'POST',
    `https://music.163.com/weapi/mlog/video/convert/id`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
