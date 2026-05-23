// 首页-发现 block page
// 这个接口为移动端接口，首页-发现页，数据结构可以参考 https://github.com/hcanyz/flutter-netease-music-api/blob/master/lib/src/api/uncategorized/bean.dart#L259 HomeBlockPageWrap
// query.refresh 是否刷新数据
module.exports = (Silian_query, Silian_request) => {
  Silian_query.cookie.os = 'ios'
  Silian_query.cookie.appver = '8.7.01'
  const Silian_data = { refresh: Silian_query.refresh || false, cursor: Silian_query.cursor }
  return Silian_request(
    'POST',
    `https://music.163.com/api/homepage/block/page`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
