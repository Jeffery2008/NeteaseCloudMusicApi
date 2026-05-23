// 新碟上架

module.exports = (Silian_query, Silian_request) => {
  const Silian_date = new Date()

  const Silian_data = {
    area: Silian_query.area || 'ALL', // //ALL:全部,ZH:华语,EA:欧美,KR:韩国,JP:日本
    limit: Silian_query.limit || 50,
    offset: Silian_query.offset || 0,
    type: Silian_query.type || 'new',
    year: Silian_query.year || Silian_date.getFullYear(),
    month: Silian_query.month || Silian_date.getMonth() + 1,
    total: false,
    rcmd: true,
  }
  return Silian_request(
    'POST',
    `https://music.163.com/api/discovery/new/albums/area`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
