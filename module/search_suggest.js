// 搜索建议

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    s: Silian_query.keywords || '',
  }
  let Silian_type = Silian_query.type == 'mobile' ? 'keyword' : 'web'
  return Silian_request(
    'POST',
    `https://music.163.com/weapi/search/suggest/` + Silian_type,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
