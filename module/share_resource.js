// 分享歌曲到动态

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    type: Silian_query.type || 'song', // song,playlist,mv,djprogram,djradio,noresource
    msg: Silian_query.msg || '',
    id: Silian_query.id || '',
  }
  return Silian_request(
    'POST',
    `https://music.163.com/weapi/share/friends/resource`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
