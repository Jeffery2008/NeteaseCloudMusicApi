// 全部视频列表

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    groupId: 0,
    offset: Silian_query.offset || 0,
    need_preview_url: 'true',
    total: true,
  }
  //   /api/videotimeline/otherclient/get
  return Silian_request(
    'POST',
    `https://music.163.com/api/videotimeline/otherclient/get`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
