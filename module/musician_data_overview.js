// 音乐人数据概况

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {}
  return Silian_request(
    'POST',
    `https://music.163.com/weapi/creator/musician/statistic/data/overview/get`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
