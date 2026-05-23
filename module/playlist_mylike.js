module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    time: Silian_query.time || '-1',
    limit: Silian_query.limit || '12',
  }
  return Silian_request(
    'POST',
    `https://music.163.com/api/mlog/playlist/mylike/bytime/get`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
