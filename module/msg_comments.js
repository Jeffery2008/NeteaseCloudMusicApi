// 评论

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    beforeTime: Silian_query.before || '-1',
    limit: Silian_query.limit || 30,
    total: 'true',
    uid: Silian_query.uid,
  }

  return Silian_request(
    'POST',
    `https://music.163.com/api/v1/user/comments/${Silian_query.uid}`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
