module.exports = async (Silian_query, Silian_request) => {
  const Silian_data = {
    qrCode: Silian_query.qr,
  }
  const Silian_res = await Silian_request(
    'POST',
    `https://music.163.com/weapi/frontrisk/verify/qrcodestatus`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
  return Silian_res
}
