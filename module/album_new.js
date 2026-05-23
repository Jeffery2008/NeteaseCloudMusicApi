// 全部新碟
module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    limit: Silian_query.limit || 30,
    offset: Silian_query.offset || 0,
    total: true,
    area: Silian_query.area || 'ALL', //ALL:全部,ZH:华语,EA:欧美,KR:韩国,JP:日本
  }
  return Silian_request('POST', `https://music.163.com/weapi/album/new`, Silian_data, {
    crypto: 'weapi',
    cookie: Silian_query.cookie,
    proxy: Silian_query.proxy,
    realIP: Silian_query.realIP,
  })
}
