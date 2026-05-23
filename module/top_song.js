// 新歌速递

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    areaId: Silian_query.type || 0, // 全部:0 华语:7 欧美:96 日本:8 韩国:16
    // limit: query.limit || 100,
    // offset: query.offset || 0,
    total: true,
  }
  return Silian_request(
    'POST',
    `https://music.163.com/weapi/v1/discovery/new/songs`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
