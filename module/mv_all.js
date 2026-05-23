// 全部MV

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    tags: JSON.stringify({
      地区: Silian_query.area || '全部',
      类型: Silian_query.type || '全部',
      排序: Silian_query.order || '上升最快',
    }),
    offset: Silian_query.offset || 0,
    total: 'true',
    limit: Silian_query.limit || 30,
  }
  return Silian_request('POST', `https://interface.music.163.com/api/mv/all`, Silian_data, {
    crypto: 'weapi',
    cookie: Silian_query.cookie,
    proxy: Silian_query.proxy,
    realIP: Silian_query.realIP,
  })
}
