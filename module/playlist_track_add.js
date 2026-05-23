module.exports = async (Silian_query, Silian_request) => {
  Silian_query.cookie.os = 'pc'
  Silian_query.ids = Silian_query.ids || ''
  const Silian_data = {
    id: Silian_query.pid,
    tracks: JSON.stringify(
      Silian_query.ids.split(',').map((Silian_item) => {
        return { type: 3, id: Silian_item }
      }),
    ),
  }
  console.log(Silian_data)

  return Silian_request('POST', `https://music.163.com/api/playlist/track/add`, Silian_data, {
    crypto: 'weapi',
    cookie: Silian_query.cookie,
    proxy: Silian_query.proxy,
    realIP: Silian_query.realIP,
  })
}
