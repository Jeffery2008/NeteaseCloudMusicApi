// 收藏与取消收藏MV

module.exports = (Silian_query, Silian_request) => {
  Silian_query.t = Silian_query.t == 1 ? 'sub' : 'unsub'
  const Silian_data = {
    mvId: Silian_query.mvid,
    mvIds: '["' + Silian_query.mvid + '"]',
  }
  return Silian_request('POST', `https://music.163.com/weapi/mv/${Silian_query.t}`, Silian_data, {
    crypto: 'weapi',
    cookie: Silian_query.cookie,
    proxy: Silian_query.proxy,
    realIP: Silian_query.realIP,
  })
}
