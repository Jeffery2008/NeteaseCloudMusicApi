// 电台24小时节目榜
module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    limit: Silian_query.limit || 100,
    // 不支持 offset
  }
  return Silian_request(
    'POST',
    `https://music.163.com/api/djprogram/toplist/hours`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
