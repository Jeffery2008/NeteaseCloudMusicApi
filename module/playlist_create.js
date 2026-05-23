// 创建歌单

module.exports = (Silian_query, Silian_request) => {
  Silian_query.cookie.os = 'pc'
  const Silian_data = {
    name: Silian_query.name,
    privacy: Silian_query.privacy, //0 为普通歌单，10 为隐私歌单
    type: Silian_query.type || 'NORMAL', // NORMAL|VIDEO|SHARED
  }
  return Silian_request('POST', `https://music.163.com/api/playlist/create`, Silian_data, {
    crypto: 'weapi',
    cookie: Silian_query.cookie,
    proxy: Silian_query.proxy,
    realIP: Silian_query.realIP,
  })
}
