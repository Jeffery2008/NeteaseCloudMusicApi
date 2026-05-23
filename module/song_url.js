// 歌曲链接
module.exports = async (Silian_query, Silian_request) => {
  Silian_query.cookie.os = 'pc'
  const Silian_ids = Silian_query.id.split(',')
  const Silian_data = {
    ids: JSON.stringify(Silian_ids),
    br: parseInt(Silian_query.br || 999000),
  }
  const Silian_res = await Silian_request(
    'POST',
    `https://interface3.music.163.com/eapi/song/enhance/player/url`,
    Silian_data,
    {
      crypto: 'eapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
      url: '/api/song/enhance/player/url',
    },
  )
  // 根据id排序
  const Silian_result = Silian_res.body.data
  Silian_result.sort((Silian_a, Silian_b) => {
    return Silian_ids.indexOf(String(Silian_a.id)) - Silian_ids.indexOf(String(Silian_b.id))
  })
  return {
    status: 200,
    body: {
      code: 200,
      data: Silian_result,
    },
  }
}
