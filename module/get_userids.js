module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    nicknames: Silian_query.nicknames,
  }
  return Silian_request('POST', `https://music.163.com/api/user/getUserIds`, Silian_data, {
    crypto: 'weapi',
    cookie: Silian_query.cookie,
    proxy: Silian_query.proxy,
    realIP: Silian_query.realIP,
  })
}
