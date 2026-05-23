// 歌手热门 50 首歌曲
module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    id: Silian_query.id,
  }
  return Silian_request('POST', `https://music.163.com/api/artist/top/song`, Silian_data, {
    crypto: 'weapi',
    cookie: Silian_query.cookie,
    proxy: Silian_query.proxy,
    realIP: Silian_query.realIP,
  })
}
