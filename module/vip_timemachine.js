// 黑胶时光机

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {}
  if (Silian_query.startTime && Silian_query.endTime) {
    Silian_data.startTime = Silian_query.startTime
    Silian_data.endTime = Silian_query.endTime
    Silian_data.type = 1
    Silian_data.limit = Silian_query.limit || 60
  }
  return Silian_request(
    'POST',
    `https://music.163.com/weapi/vipmusic/newrecord/weekflow`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
