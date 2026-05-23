// 音乐人歌曲播放趋势

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    startTime: Silian_query.startTime,
    endTime: Silian_query.endTime,
  }
  return Silian_request(
    'POST',
    `https://music.163.com/weapi/creator/musician/play/count/statistic/data/trend/get`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
