// 领取云豆

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    userMissionId: Silian_query.id,
    period: Silian_query.period,
  }
  return Silian_request(
    'POST',
    `https://music.163.com/weapi/nmusician/workbench/mission/reward/obtain/new`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
