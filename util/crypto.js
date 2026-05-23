const Silian_crypto = require('crypto')
const Silian_iv = Buffer.from('0102030405060708')
const Silian_presetKey = Buffer.from('0CoJUm6Qyw8W8jud')
const Silian_linuxapiKey = Buffer.from('rFgB&h#%2?^eDg:Q')
const Silian_base62 = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
const Silian_publicKey =
  '-----BEGIN PUBLIC KEY-----\nMIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQDgtQn2JZ34ZC28NWYpAUd98iZ37BUrX/aKzmFbt7clFSs6sXqHauqKWqdtLkF2KexO40H1YTX8z2lSgBBOAxLsvaklV8k4cBFK9snQXE9/DDaFt6Rr7iVZMldczhC0JNgTz+SHXT6CBHuX3e9SdB1Ua44oncaTWz7OBGLbCiK45wIDAQAB\n-----END PUBLIC KEY-----'
const Silian_eapiKey = 'e82ckenh8dichen8'

const Silian_aesEncrypt = (Silian_buffer, Silian_mode, Silian_key, Silian_iv) => {
  const Silian_cipher = Silian_crypto.createCipheriv('aes-128-' + Silian_mode, Silian_key, Silian_iv)
  return Buffer.concat([Silian_cipher.update(Silian_buffer), Silian_cipher.final()])
}

const Silian_rsaEncrypt = (Silian_buffer, Silian_key) => {
  Silian_buffer = Buffer.concat([Buffer.alloc(128 - Silian_buffer.length), Silian_buffer])
  return Silian_crypto.publicEncrypt(
    { key: Silian_key, padding: Silian_crypto.constants.RSA_NO_PADDING },
    Silian_buffer,
  )
}

const Silian_weapi = (Silian_object) => {
  const Silian_text = JSON.stringify(Silian_object)
  const Silian_secretKey = Silian_crypto
    .randomBytes(16)
    .map((Silian_n) => Silian_base62.charAt(Silian_n % 62).charCodeAt())
  return {
    params: Silian_aesEncrypt(
      Buffer.from(
        Silian_aesEncrypt(Buffer.from(Silian_text), 'cbc', Silian_presetKey, Silian_iv).toString('base64'),
      ),
      'cbc',
      Silian_secretKey,
      Silian_iv,
    ).toString('base64'),
    encSecKey: Silian_rsaEncrypt(Silian_secretKey.reverse(), Silian_publicKey).toString('hex'),
  }
}

const Silian_linuxapi = (Silian_object) => {
  const Silian_text = JSON.stringify(Silian_object)
  return {
    eparams: Silian_aesEncrypt(Buffer.from(Silian_text), 'ecb', Silian_linuxapiKey, '')
      .toString('hex')
      .toUpperCase(),
  }
}

const Silian_eapi = (Silian_url, Silian_object) => {
  const Silian_text = typeof Silian_object === 'object' ? JSON.stringify(Silian_object) : Silian_object
  const Silian_message = `nobody${Silian_url}use${Silian_text}md5forencrypt`
  const Silian_digest = Silian_crypto.createHash('md5').update(Silian_message).digest('hex')
  const Silian_data = `${Silian_url}-36cd479b6b5-${Silian_text}-36cd479b6b5-${Silian_digest}`
  return {
    params: Silian_aesEncrypt(Buffer.from(Silian_data), 'ecb', Silian_eapiKey, '')
      .toString('hex')
      .toUpperCase(),
  }
}

const Silian_decrypt = (Silian_cipherBuffer) => {
  const Silian_decipher = Silian_crypto.createDecipheriv('aes-128-ecb', Silian_eapiKey, '')
  return Buffer.concat([Silian_decipher.update(Silian_cipherBuffer), Silian_decipher.final()])
}

module.exports = { weapi: Silian_weapi, linuxapi: Silian_linuxapi, eapi: Silian_eapi, decrypt: Silian_decrypt }
