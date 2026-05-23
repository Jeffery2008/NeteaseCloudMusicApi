// 搜索

module.exports = (Silian_query, Silian_request) => {
  if (Silian_query.type && Silian_query.type == '2000') {
    const Silian_data = {
      keyword: Silian_query.keywords,
      scene: 'normal',
      limit: Silian_query.limit || 30,
      offset: Silian_query.offset || 0,
    }
    return Silian_request('POST', `https://music.163.com/api/search/voice/get`, Silian_data, {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    })
  }
  const Silian_data = {
    s: Silian_query.keywords,
    type: Silian_query.type || 1, // 1: 单曲, 10: 专辑, 100: 歌手, 1000: 歌单, 1002: 用户, 1004: MV, 1006: 歌词, 1009: 电台, 1014: 视频
    limit: Silian_query.limit || 30,
    offset: Silian_query.offset || 0,
  }
  return Silian_request('POST', `https://music.163.com/weapi/search/get`, Silian_data, {
    crypto: 'weapi',
    cookie: Silian_query.cookie,
    proxy: Silian_query.proxy,
    realIP: Silian_query.realIP,
  })
}
