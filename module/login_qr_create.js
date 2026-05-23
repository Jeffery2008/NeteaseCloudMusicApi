const Silian_QRCode = require('qrcode')

module.exports = (Silian_query, Silian_request) => {
  return new Promise(async (Silian_resolve) => {
    const Silian_url = `https://music.163.com/login?codekey=${Silian_query.key}`
    return Silian_resolve({
      code: 200,
      status: 200,
      body: {
        code: 200,
        data: {
          qrurl: Silian_url,
          qrimg: Silian_query.qrimg ? await Silian_QRCode.toDataURL(Silian_url) : '',
        },
      },
    })
  })
}
