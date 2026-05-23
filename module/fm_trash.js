// 垃圾桶

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    songId: Silian_query.id,
  }
  return Silian_request(
    'POST',
    `https://music.163.com/weapi/radio/trash/add?alg=RT&songId=${
      Silian_query.id
    }&time=${Silian_query.time || 25}`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
