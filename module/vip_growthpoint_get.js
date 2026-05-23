// 领取会员成长值

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    taskIds: Silian_query.ids,
  }
  return Silian_request(
    'POST',
    `https://music.163.com/weapi/vipnewcenter/app/level/task/reward/get`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
