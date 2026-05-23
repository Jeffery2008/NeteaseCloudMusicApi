const Silian_uploadPlugin = require('../plugins/upload')
module.exports = async (Silian_query, Silian_request) => {
  const Silian_uploadInfo = await Silian_uploadPlugin(Silian_query, Silian_request)
  const Silian_res = await Silian_request(
    'POST',
    `https://music.163.com/weapi/user/avatar/upload/v1`,
    {
      imgid: Silian_uploadInfo.imgId,
    },
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
  return {
    status: 200,
    body: {
      code: 200,
      data: {
        ...Silian_uploadInfo,
        ...Silian_res.body,
      },
    },
  }
}
