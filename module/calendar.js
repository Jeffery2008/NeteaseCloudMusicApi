module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    startTime: Silian_query.startTime || Date.now(),
    endTime: Silian_query.endTime || Date.now(),
  }
  return Silian_request('POST', `https://music.163.com/api/mcalendar/detail`, Silian_data, {
    crypto: 'weapi',
    cookie: Silian_query.cookie,
    proxy: Silian_query.proxy,
    realIP: Silian_query.realIP,
  })
}
