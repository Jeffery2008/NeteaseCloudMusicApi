// 数字专辑-语种风格馆
module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    limit: Silian_query.limit || 10,
    offset: Silian_query.offset || 0,
    total: true,
    area: Silian_query.area || 'Z_H', //Z_H:华语,E_A:欧美,KR:韩国,JP:日本
  }
  return Silian_request(
    'POST',
    `https://music.163.com/weapi/vipmall/appalbum/album/style`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
