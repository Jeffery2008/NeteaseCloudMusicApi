// 多类型搜索

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    type: Silian_query.type || 1,
    s: Silian_query.keywords || '',
  }
  return Silian_request(
    'POST',
    `https://music.163.com/weapi/search/suggest/multimatch`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
