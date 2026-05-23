// 歌手分类

/* 
    type 取值
    1:男歌手
    2:女歌手
    3:乐队

    area 取值
    -1:全部
    7华语
    96欧美
    8:日本
    16韩国
    0:其他

    initial 取值 a-z/A-Z
*/

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    initial: isNaN(Silian_query.initial)
      ? (Silian_query.initial || '').toUpperCase().charCodeAt() || undefined
      : Silian_query.initial,
    offset: Silian_query.offset || 0,
    limit: Silian_query.limit || 30,
    total: true,
    type: Silian_query.type || '1',
    area: Silian_query.area,
  }
  return Silian_request('POST', `https://music.163.com/api/v1/artist/list`, Silian_data, {
    crypto: 'weapi',
    cookie: Silian_query.cookie,
    proxy: Silian_query.proxy,
    realIP: Silian_query.realIP,
  })
}
