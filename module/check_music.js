// 歌曲可用性

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    ids: '[' + parseInt(Silian_query.id) + ']',
    br: parseInt(Silian_query.br || 999000),
  }
  return Silian_request(
    'POST',
    `https://music.163.com/weapi/song/enhance/player/url`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  ).then((Silian_response) => {
    let Silian_playable = false
    if (Silian_response.body.code == 200) {
      if (Silian_response.body.data[0].code == 200) {
        Silian_playable = true
      }
    }
    if (Silian_playable) {
      Silian_response.body = { code: 200, success: true, message: 'ok' }
      return Silian_response
    } else {
      // response.status = 404
      Silian_response.body = { code: 200, success: false, message: '亲爱的,暂无版权' }
      return Silian_response
      // return Promise.reject(response)
    }
  })
}
