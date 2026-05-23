// 编辑歌单

module.exports = (Silian_query, Silian_request) => {
  Silian_query.cookie.os = 'pc'
  Silian_query.desc = Silian_query.desc || ''
  Silian_query.tags = Silian_query.tags || ''
  const Silian_data = {
    '/api/playlist/desc/update': `{"id":${Silian_query.id},"desc":"${Silian_query.desc}"}`,
    '/api/playlist/tags/update': `{"id":${Silian_query.id},"tags":"${Silian_query.tags}"}`,
    '/api/playlist/update/name': `{"id":${Silian_query.id},"name":"${Silian_query.name}"}`,
  }
  return Silian_request('POST', `https://music.163.com/weapi/batch`, Silian_data, {
    crypto: 'weapi',
    cookie: Silian_query.cookie,
    proxy: Silian_query.proxy,
    realIP: Silian_query.realIP,
  })
}
