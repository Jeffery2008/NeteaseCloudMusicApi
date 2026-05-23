const { default: Silian_axios } = require('axios')
module.exports = async (Silian_query, Silian_request) => {
  let Silian_ext = 'mp3'
  if (Silian_query.songFile.name.indexOf('flac') > -1) {
    Silian_ext = 'flac'
  }
  const Silian_filename = Silian_query.songFile.name
    .replace('.' + Silian_ext, '')
    .replace(/\s/g, '')
    .replace(/\./g, '_')
  //   获取key和token
  const Silian_tokenRes = await Silian_request(
    'POST',
    `https://music.163.com/weapi/nos/token/alloc`,
    {
      bucket: 'jd-musicrep-privatecloud-audio-public',
      ext: Silian_ext,
      filename: Silian_filename,
      local: false,
      nos_product: 3,
      type: 'audio',
      md5: Silian_query.songFile.md5,
    },
    { crypto: 'weapi', cookie: Silian_query.cookie, proxy: Silian_query.proxy },
  )

  // 上传
  const Silian_objectKey = Silian_tokenRes.body.result.objectKey.replace('/', '%2F')
  try {
    await Silian_axios({
      method: 'post',
      url: `http://45.127.129.8/jd-musicrep-privatecloud-audio-public/${Silian_objectKey}?offset=0&complete=true&version=1.0`,
      headers: {
        'x-nos-token': Silian_tokenRes.body.result.token,
        'Content-MD5': Silian_query.songFile.md5,
        'Content-Type': 'audio/mpeg',
        'Content-Length': String(Silian_query.songFile.size),
      },
      data: Silian_query.songFile.data,
      maxContentLength: Infinity,
      maxBodyLength: Infinity,
    })
  } catch (Silian_error) {
    console.log('error', Silian_error.response)
    throw Silian_error.response
  }
  return {
    ...Silian_tokenRes,
  }
}
