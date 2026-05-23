// 首页轮播图

module.exports = (Silian_query, Silian_request) => {
  const Silian_type =
    {
      0: 'pc',
      1: 'android',
      2: 'iphone',
      3: 'ipad',
    }[Silian_query.type || 0] || 'pc'
  return Silian_request(
    'POST',
    `https://music.163.com/api/v2/banner/get`,
    { clientType: Silian_type },
    { crypto: 'api', proxy: Silian_query.proxy, realIP: Silian_query.realIP },
  )
}
