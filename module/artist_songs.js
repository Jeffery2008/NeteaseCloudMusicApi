module.exports = (Silian_query, Silian_request) => {
  Silian_query.cookie.os = 'pc'
  const Silian_data = {
    id: Silian_query.id,
    private_cloud: 'true',
    work_type: 1,
    order: Silian_query.order || 'hot', //hot,time
    offset: Silian_query.offset || 0,
    limit: Silian_query.limit || 100,
  }
  return Silian_request('POST', `https://music.163.com/api/v1/artist/songs`, Silian_data, {
    crypto: 'weapi',
    cookie: Silian_query.cookie,
    proxy: Silian_query.proxy,
    realIP: Silian_query.realIP,
  })
}
