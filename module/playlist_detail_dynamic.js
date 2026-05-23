// 初始化名字

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    id: Silian_query.id,
    n: 100000,
    s: Silian_query.s || 8,
  }
  return Silian_request(
    'POST',
    `https://music.163.com/api/playlist/detail/dynamic`,
    Silian_data,
    {
      crypto: 'api',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
