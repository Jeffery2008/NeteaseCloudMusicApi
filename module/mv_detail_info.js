// MV 点赞转发评论数数据

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    threadid: `R_MV_5_${Silian_query.mvid}`,
    composeliked: true,
  }
  return Silian_request(
    'POST',
    `https://music.163.com/api/comment/commentthread/info`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
