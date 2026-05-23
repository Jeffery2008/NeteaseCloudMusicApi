// 关注与取消关注用户

module.exports = (Silian_query, Silian_request) => {
  Silian_query.cookie.os = 'pc'
  Silian_query.t = Silian_query.t == 1 ? 'follow' : 'delfollow'
  return Silian_request(
    'POST',
    `https://music.163.com/weapi/user/${Silian_query.t}/${Silian_query.id}`,
    {},
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
