// 年度听歌报告2017-2022
const Silian_crypto = require('crypto')
module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {}
  const Silian_key =
    ['2017', '2018', '2019'].indexOf(Silian_query.year) > -1 ? 'userdata' : 'data'
  return Silian_request(
    'POST',
    `https://music.163.com/weapi/activity/summary/annual/${Silian_query.year}/${Silian_key}`,
    Silian_data,
    {
      crypto: 'eapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
      url: `/api/activity/summary/annual/${Silian_query.year}/${Silian_key}`,
    },
  )
}
