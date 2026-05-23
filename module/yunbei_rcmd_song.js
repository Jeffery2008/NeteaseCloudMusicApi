// 云贝推歌

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    songId: Silian_query.id,
    reason: Silian_query.reason || '好歌献给你',
    scene: '',
    fromUserId: -1,
    yunbeiNum: Silian_query.yunbeiNum || 10,
  }
  return Silian_request(
    'POST',
    `https://music.163.com/weapi/yunbei/rcmd/song/submit`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
