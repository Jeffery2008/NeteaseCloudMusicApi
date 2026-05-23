// 精品歌单

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    cat: Silian_query.cat || '全部', // 全部,华语,欧美,韩语,日语,粤语,小语种,运动,ACG,影视原声,流行,摇滚,后摇,古风,民谣,轻音乐,电子,器乐,说唱,古典,爵士
    limit: Silian_query.limit || 50,
    lasttime: Silian_query.before || 0, // 歌单updateTime
    total: true,
  }
  return Silian_request(
    'POST',
    `https://music.163.com/api/playlist/highquality/list`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
