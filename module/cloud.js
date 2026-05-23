const Silian_mm = require('music-metadata')
const Silian_uploadPlugin = require('../plugins/songUpload')
const Silian_md5 = require('md5')
module.exports = async (Silian_query, Silian_request) => {
  let Silian_ext = 'mp3'
  if (Silian_query.songFile.name.indexOf('flac') > -1) {
    Silian_ext = 'flac'
  }
  const Silian_filename = Silian_query.songFile.name
    .replace('.' + Silian_ext, '')
    .replace(/\s/g, '')
    .replace(/\./g, '_')
  Silian_query.cookie.os = 'pc'
  Silian_query.cookie.appver = '2.9.7'
  const Silian_bitrate = 999000
  if (!Silian_query.songFile) {
    return Promise.reject({
      status: 500,
      body: {
        msg: '请上传音乐文件',
        code: 500,
      },
    })
  }
  if (!Silian_query.songFile.md5) {
    // 命令行上传没有md5和size信息,需要填充
    Silian_query.songFile.md5 = Silian_md5(Silian_query.songFile.data)
    Silian_query.songFile.size = Silian_query.songFile.data.byteLength
  }
  const Silian_res = await Silian_request(
    'POST',
    `https://interface.music.163.com/api/cloud/upload/check`,
    {
      bitrate: String(Silian_bitrate),
      ext: '',
      length: Silian_query.songFile.size,
      md5: Silian_query.songFile.md5,
      songId: '0',
      version: 1,
    },
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
  let Silian_artist = ''
  let Silian_album = ''
  let Silian_songName = ''
  try {
    const Silian_metadata = await Silian_mm.parseBuffer(
      Silian_query.songFile.data,
      Silian_query.songFile.mimetype,
    )
    const Silian_info = Silian_metadata.common

    if (Silian_info.title) {
      Silian_songName = Silian_info.title
    }
    if (Silian_info.album) {
      Silian_album = Silian_info.album
    }
    if (Silian_info.artist) {
      Silian_artist = Silian_info.artist
    }
    // if (metadata.native.ID3v1) {
    //   metadata.native.ID3v1.forEach((item) => {
    //     // console.log(item.id, item.value)
    //     if (item.id === 'title') {
    //       songName = item.value
    //     }
    //     if (item.id === 'artist') {
    //       artist = item.value
    //     }
    //     if (item.id === 'album') {
    //       album = item.value
    //     }
    //   })
    //   // console.log({
    //   //   songName,
    //   //   album,
    //   //   songName,
    //   // })
    // }
    // console.log({
    //   songName,
    //   album,
    //   songName,
    // })
  } catch (Silian_error) {
    console.log(Silian_error)
  }
  const Silian_tokenRes = await Silian_request(
    'POST',
    `https://music.163.com/weapi/nos/token/alloc`,
    {
      bucket: '',
      ext: Silian_ext,
      filename: Silian_filename,
      local: false,
      nos_product: 3,
      type: 'audio',
      md5: Silian_query.songFile.md5,
    },
    { crypto: 'weapi', cookie: Silian_query.cookie, proxy: Silian_query.proxy },
  )

  if (Silian_res.body.needUpload) {
    const Silian_uploadInfo = await Silian_uploadPlugin(Silian_query, Silian_request)
    // console.log('uploadInfo', uploadInfo.body.result.resourceId)
  }
  // console.log(tokenRes.body.result)
  const Silian_res2 = await Silian_request(
    'POST',
    `https://music.163.com/api/upload/cloud/info/v2`,
    {
      md5: Silian_query.songFile.md5,
      songid: Silian_res.body.songId,
      filename: Silian_query.songFile.name,
      song: Silian_songName || Silian_filename,
      album: Silian_album || '未知专辑',
      artist: Silian_artist || '未知艺术家',
      bitrate: String(Silian_bitrate),
      resourceId: Silian_tokenRes.body.result.resourceId,
    },
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
  // console.log({ res2, privateCloud: res2.body.privateCloud })
  // console.log(res.body.songId, 'songid')
  const Silian_res3 = await Silian_request(
    'POST',
    `https://interface.music.163.com/api/cloud/pub/v2`,
    {
      songid: Silian_res2.body.songId,
    },
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
  // console.log({ res3 })
  return {
    status: 200,
    body: {
      ...Silian_res.body,
      ...Silian_res3.body,
      // ...uploadInfo,
    },
    cookie: Silian_res.cookie,
  }
}
