// 通过传过来的歌单id拿到所有歌曲数据
// 支持传递参数limit来限制获取歌曲的数据数量 例如: /playlist/track/all?id=7044354223&limit=10

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    id: Silian_query.id,
    n: 100000,
    s: Silian_query.s || 8,
  }
  //不放在data里面避免请求带上无用的数据
  let Silian_limit = parseInt(Silian_query.limit) || Infinity
  let Silian_offset = parseInt(Silian_query.offset) || 0

  return Silian_request('POST', `https://music.163.com/api/v6/playlist/detail`, Silian_data, {
    crypto: 'api',
    cookie: Silian_query.cookie,
    proxy: Silian_query.proxy,
    realIP: Silian_query.realIP,
  }).then((Silian_res) => {
    let Silian_trackIds = Silian_res.body.playlist.trackIds
    let Silian_idsData = {
      c:
        '[' +
        Silian_trackIds
          .slice(Silian_offset, Silian_offset + Silian_limit)
          .map((Silian_item) => '{"id":' + Silian_item.id + '}')
          .join(',') +
        ']',
    }

    return Silian_request(
      'POST',
      `https://music.163.com/api/v3/song/detail`,
      Silian_idsData,
      {
        crypto: 'weapi',
        cookie: Silian_query.cookie,
        proxy: Silian_query.proxy,
        realIP: Silian_query.realIP,
      },
    )
  })
}
