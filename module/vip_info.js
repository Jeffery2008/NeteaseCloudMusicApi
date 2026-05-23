// 获取 VIP 信息

module.exports = (Silian_query, Silian_request) => {
  return Silian_request(
    'POST',
    `https://music.163.com/weapi/music-vip-membership/front/vip/info`,
    {
      userId: Silian_query.uid || '',
    },
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
