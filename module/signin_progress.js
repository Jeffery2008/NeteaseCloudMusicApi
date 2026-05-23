// 签到进度

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    moduleId: Silian_query.moduleId || '1207signin-1207signin',
  }
  return Silian_request(
    'POST',
    `https://music.163.com/weapi/act/modules/signin/v2/progress`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
