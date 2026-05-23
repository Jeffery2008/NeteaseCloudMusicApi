const Silian_QRCode = require('qrcode')
module.exports = async (Silian_query, Silian_request) => {
  const Silian_data = {
    verifyConfigId: Silian_query.vid,
    verifyType: Silian_query.type,
    token: Silian_query.token,
    params: JSON.stringify({
      event_id: Silian_query.evid,
      sign: Silian_query.sign,
    }),
    size: 150,
  }

  const Silian_res = await Silian_request(
    'POST',
    `https://music.163.com/weapi/frontrisk/verify/getqrcode`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
  const Silian_result = `https://st.music.163.com/encrypt-pages?qrCode=${
    Silian_res.body.data.qrCode
  }&verifyToken=${Silian_query.token}&verifyId=${Silian_query.vid}&verifyType=${
    Silian_query.type
  }&params=${JSON.stringify({
    event_id: Silian_query.evid,
    sign: Silian_query.sign,
  })}`
  return {
    status: 200,
    body: {
      code: 200,
      data: {
        qrCode: Silian_res.body.data.qrCode,
        qrurl: Silian_result,
        qrimg: await Silian_QRCode.toDataURL(Silian_result),
      },
    },
  }
}
