// 搜索

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    s: Silian_query.keywords,
    type: Silian_query.type || 1, // 1: 单曲, 10: 专辑, 100: 歌手, 1000: 歌单, 1002: 用户, 1004: MV, 1006: 歌词, 1009: 电台, 1014: 视频
    limit: Silian_query.limit || 30,
    offset: Silian_query.offset || 0,
    total: true,
  }
  return Silian_request(
    'POST',
    `https://interface.music.163.com/eapi/cloudsearch/pc`,
    Silian_data,
    {
      crypto: 'eapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      url: '/api/cloudsearch/pc',
      realIP: Silian_query.realIP,
    },
  )
}
