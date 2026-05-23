// 数字专辑销量

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    albumIds: Silian_query.ids,
  }
  return Silian_request(
    'POST',
    `https://music.163.com/weapi/vipmall/albumproduct/album/query/sales`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
