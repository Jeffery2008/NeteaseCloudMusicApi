// 删除动态

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    id: Silian_query.evId,
  }
  return Silian_request('POST', `https://music.163.com/eapi/event/delete`, Silian_data, {
    crypto: 'weapi',
    cookie: Silian_query.cookie,
    proxy: Silian_query.proxy,
    realIP: Silian_query.realIP,
  })
}
