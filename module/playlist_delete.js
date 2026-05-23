// 删除歌单

module.exports = (Silian_query, Silian_request) => {
  Silian_query.cookie.os = 'pc'
  const Silian_data = {
    ids: '[' + Silian_query.id + ']',
  }
  return Silian_request('POST', `https://music.163.com/weapi/playlist/remove`, Silian_data, {
    crypto: 'weapi',
    cookie: Silian_query.cookie,
    proxy: Silian_query.proxy,
    realIP: Silian_query.realIP,
  })
}
