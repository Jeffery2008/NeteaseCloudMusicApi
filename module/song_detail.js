// 歌曲详情

module.exports = (Silian_query, Silian_request) => {
  Silian_query.ids = Silian_query.ids.split(/\s*,\s*/)
  const Silian_data = {
    c: '[' + Silian_query.ids.map((Silian_id) => '{"id":' + Silian_id + '}').join(',') + ']',
  }
  return Silian_request('POST', `https://music.163.com/api/v3/song/detail`, Silian_data, {
    crypto: 'weapi',
    cookie: Silian_query.cookie,
    proxy: Silian_query.proxy,
    realIP: Silian_query.realIP,
  })
}
