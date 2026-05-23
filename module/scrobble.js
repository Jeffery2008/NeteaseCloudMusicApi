// 听歌打卡

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    logs: JSON.stringify([
      {
        action: 'play',
        json: {
          download: 0,
          end: 'playend',
          id: Silian_query.id,
          sourceId: Silian_query.sourceid,
          time: Silian_query.time,
          type: 'song',
          wifi: 0,
          source: 'list',
        },
      },
    ]),
  }

  return Silian_request('POST', `https://music.163.com/weapi/feedback/weblog`, Silian_data, {
    crypto: 'weapi',
    cookie: Silian_query.cookie,
    proxy: Silian_query.proxy,
    realIP: Silian_query.realIP,
  })
}
