// 收藏计数

module.exports = (Silian_query, Silian_request) => {
  return Silian_request(
    'POST',
    `https://music.163.com/weapi/subcount`,
    {},
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
