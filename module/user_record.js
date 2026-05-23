// 听歌排行

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    uid: Silian_query.uid,
    type: Silian_query.type || 0, // 1: 最近一周, 0: 所有时间
  }
  return Silian_request('POST', `https://music.163.com/weapi/v1/play/record`, Silian_data, {
    crypto: 'weapi',
    cookie: Silian_query.cookie,
    proxy: Silian_query.proxy,
    realIP: Silian_query.realIP,
  })
}
