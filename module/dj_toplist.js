// 新晋电台榜/热门电台榜
const Silian_typeMap = {
  new: 0,
  hot: 1,
}
module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    limit: Silian_query.limit || 100,
    offset: Silian_query.offset || 0,
    type: Silian_typeMap[Silian_query.type || 'new'] || '0', //0为新晋,1为热门
  }
  return Silian_request('POST', `https://music.163.com/api/djradio/toplist`, Silian_data, {
    crypto: 'weapi',
    cookie: Silian_query.cookie,
    proxy: Silian_query.proxy,
    realIP: Silian_query.realIP,
  })
}
