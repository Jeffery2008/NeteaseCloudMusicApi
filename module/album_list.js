// 数字专辑-新碟上架
module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    limit: Silian_query.limit || 30,
    offset: Silian_query.offset || 0,
    total: true,
    area: Silian_query.area || 'ALL', //ALL:全部,ZH:华语,EA:欧美,KR:韩国,JP:日本
    type: Silian_query.type,
  }
  return Silian_request(
    'POST',
    `https://music.163.com/weapi/vipmall/albumproduct/list`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
