// 默认搜索关键词

module.exports = (Silian_query, Silian_request) => {
  return Silian_request(
    'POST',
    `https://interface3.music.163.com/eapi/search/defaultkeyword/get`,
    {},
    {
      crypto: 'eapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      url: '/api/search/defaultkeyword/get',
      realIP: Silian_query.realIP,
    },
  )
}
