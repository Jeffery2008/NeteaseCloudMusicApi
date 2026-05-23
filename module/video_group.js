// 视频标签/分类下的视频

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    groupId: Silian_query.id,
    offset: Silian_query.offset || 0,
    need_preview_url: 'true',
    total: true,
  }
  return Silian_request(
    'POST',
    `https://music.163.com/api/videotimeline/videogroup/otherclient/get`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
