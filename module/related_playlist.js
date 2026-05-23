// 相关歌单

module.exports = (Silian_query, Silian_request) => {
  return Silian_request(
    'GET',
    `https://music.163.com/playlist?id=${Silian_query.id}`,
    {},
    {
      ua: 'pc',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  ).then((Silian_response) => {
    try {
      const Silian_pattern =
        /<div class="cver u-cover u-cover-3">[\s\S]*?<img src="([^"]+)">[\s\S]*?<a class="sname f-fs1 s-fc0" href="([^"]+)"[^>]*>([^<]+?)<\/a>[\s\S]*?<a class="nm nm f-thide s-fc3" href="([^"]+)"[^>]*>([^<]+?)<\/a>/g
      let Silian_result,
        Silian_playlists = []
      while ((Silian_result = Silian_pattern.exec(Silian_response.body)) != null) {
        Silian_playlists.push({
          creator: {
            userId: Silian_result[4].slice('/user/home?id='.length),
            nickname: Silian_result[5],
          },
          coverImgUrl: Silian_result[1].slice(0, -'?param=50y50'.length),
          name: Silian_result[3],
          id: Silian_result[2].slice('/playlist?id='.length),
        })
      }
      Silian_response.body = { code: 200, playlists: Silian_playlists }
      return Silian_response
    } catch (Silian_err) {
      Silian_response.status = 500
      Silian_response.body = { code: 500, msg: Silian_err.stack }
      return Promise.reject(Silian_response)
    }
  })
}
