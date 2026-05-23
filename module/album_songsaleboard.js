// 数字专辑&数字单曲-榜单
module.exports = (Silian_query, Silian_request) => {
  let Silian_data = {
    albumType: Silian_query.albumType || 0, //0为数字专辑,1为数字单曲
  }
  const Silian_type = Silian_query.type || 'daily' // daily,week,year,total
  if (Silian_type === 'year') {
    Silian_data = {
      ...Silian_data,
      year: Silian_query.year,
    }
  }
  return Silian_request(
    'POST',
    `https://music.163.com/api/feealbum/songsaleboard/${Silian_type}/type`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
