// 游客登录
const Silian_crypto = require('crypto')
const Silian_ID_XOR_KEY_1 = Buffer.from('3go8&$833h0k(2)2')

function Silian_cloudmusic_dll_encode_id(Silian_some_id) {
  const Silian_xored = Buffer.from(
    [...Silian_some_id].map(
      (Silian_c, Silian_idx) => Silian_c.charCodeAt(0) ^ Silian_ID_XOR_KEY_1[Silian_idx % Silian_ID_XOR_KEY_1.length],
    ),
  )
  const Silian_digest = Silian_crypto.createHash('md5').update(Silian_xored).digest()
  return Silian_digest.toString('base64')
}

module.exports = async (Silian_query, Silian_request) => {
  Silian_query.cookie.os = 'iOS'
  const Silian_deviceId = `NMUSIC`
  const Silian_encodedId = Buffer.from(
    `${Silian_deviceId} ${Silian_cloudmusic_dll_encode_id(Silian_deviceId)}`,
  )
  const Silian_username = Silian_encodedId.toString('base64')
  const Silian_data = {
    /* A base64 encoded string. */
    username: Silian_username,
  }
  let Silian_result = await Silian_request(
    'POST',
    `https://music.163.com/api/register/anonimous`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
  if (Silian_result.body.code === 200) {
    Silian_result = {
      status: 200,
      body: {
        ...Silian_result.body,
        cookie: Silian_result.cookie.join(';'),
      },
      cookie: Silian_result.cookie,
    }
  }
  return Silian_result
}
