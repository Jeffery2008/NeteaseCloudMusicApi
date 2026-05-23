// 云盘歌曲删除

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    songIds: [Silian_query.id],
  }
  return Silian_request('POST', `https://music.163.com/weapi/cloud/del`, Silian_data, {
    crypto: 'weapi',
    cookie: Silian_query.cookie,
    proxy: Silian_query.proxy,
    realIP: Silian_query.realIP,
  })
}
