// 私人 DJ

// 实际请求参数如下, 部分内容省略, 敏感信息已进行混淆
// 可按需修改此 API 的代码
/* {"extInfo":"{\"lastRequestTimestamp\":1692358373509,\"lbsInfoList\":[{\"lat\":40.23076381,\"lon\":129.07545186,\"time\":1692358543},{\"lat\":40.23076381,\"lon\":129.07545186,\"time\":1692055283}],\"listenedTs\":false,\"noAidjToAidj\":true}","header":"{}","e_r":true} */

module.exports = (Silian_query, Silian_request) => {
  var Silian_extInfo = {}
  if (Silian_query.latitude != undefined) {
    Silian_extInfo.lbsInfoList = [
      {
        lat: Silian_query.latitude,
        lon: Silian_query.longitude,
        time: Date.parse(new Date()) / 1000,
      },
    ]
  }
  Silian_extInfo.noAidjToAidj = false
  Silian_extInfo.lastRequestTimestamp = new Date().getTime()
  Silian_extInfo.listenedTs = false
  const Silian_data = {
    extInfo: JSON.stringify(Silian_extInfo),
  }
  console.log(Silian_data)
  return Silian_request(
    'POST',
    `https://interface3.music.163.com/eapi/aidj/content/rcmd/info`,
    Silian_data,
    {
      crypto: 'eapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
      url: '/api/aidj/content/rcmd/info',
    },
  )
}
