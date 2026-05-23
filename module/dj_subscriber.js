// 电台详情

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    time: Silian_query.time || '-1',
    id: Silian_query.id,
    limit: Silian_query.limit || '20',
    total: 'true',
  }
  return Silian_request('POST', `https://music.163.com/api/djradio/subscriber`, Silian_data, {
    crypto: 'weapi',
    cookie: Silian_query.cookie,
    proxy: Silian_query.proxy,
    realIP: Silian_query.realIP,
  })
}
