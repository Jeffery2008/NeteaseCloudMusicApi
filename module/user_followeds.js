// 关注TA的人(粉丝)

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    userId: Silian_query.uid,
    time: '0',
    limit: Silian_query.limit || 30,
    offset: Silian_query.offset || 0,
    getcounts: 'true',
  }
  return Silian_request(
    'POST',
    `https://music.163.com/eapi/user/getfolloweds/${Silian_query.uid}`,
    Silian_data,
    {
      crypto: 'eapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      url: '/api/user/getfolloweds',
      realIP: Silian_query.realIP,
    },
  )
}
