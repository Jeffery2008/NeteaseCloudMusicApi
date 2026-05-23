const { default: Silian_axios } = require('axios')
var Silian_xml2js = require('xml2js')

var Silian_parser = new Silian_xml2js.Parser(/* options */)
function Silian_createDupkey() {
  // 格式:3b443c7c-a87f-468d-ba38-46d407aaf23a
  var Silian_s = []
  var Silian_hexDigits = '0123456789abcdef'
  for (var Silian_i = 0; Silian_i < 36; Silian_i++) {
    Silian_s[Silian_i] = Silian_hexDigits.substr(Math.floor(Math.random() * 0x10), 1)
  }
  Silian_s[14] = '4' // bits 12-15 of the time_hi_and_version field to 0010
  Silian_s[19] = Silian_hexDigits.substr((Silian_s[19] & 0x3) | 0x8, 1) // bits 6-7 of the clock_seq_hi_and_reserved to 01
  Silian_s[8] = Silian_s[13] = Silian_s[18] = Silian_s[23] = '-'
  return Silian_s.join('')
}
module.exports = async (Silian_query, Silian_request) => {
  let Silian_ext = 'mp3'
  if (Silian_query.songFile.name.indexOf('flac') > -1) {
    Silian_ext = 'flac'
  }
  const Silian_filename =
    Silian_query.songName ||
    Silian_query.songFile.name
      .replace('.' + Silian_ext, '')
      .replace(/\s/g, '')
      .replace(/\./g, '_')
  // query.cookie.os = 'pc'
  // query.cookie.appver = '2.9.7'
  if (!Silian_query.songFile) {
    return Promise.reject({
      status: 500,
      body: {
        msg: '请上传音频文件',
        code: 500,
      },
    })
  }

  const Silian_tokenRes = await Silian_request(
    'POST',
    `https://music.163.com/weapi/nos/token/alloc`,
    {
      bucket: 'ymusic',
      ext: Silian_ext,
      filename: Silian_filename,
      local: false,
      nos_product: 0,
      type: 'other',
    },
    { crypto: 'weapi', cookie: Silian_query.cookie, proxy: Silian_query.proxy },
  )

  const Silian_objectKey = Silian_tokenRes.body.result.objectKey.replace('/', '%2F')
  const Silian_docId = Silian_tokenRes.body.result.docId
  const Silian_res = await Silian_axios({
    method: 'post',
    url: `https://ymusic.nos-hz.163yun.com/${Silian_objectKey}?uploads`,
    headers: {
      'x-nos-token': Silian_tokenRes.body.result.token,
      'X-Nos-Meta-Content-Type': 'audio/mpeg',
    },
    data: null,
  })
  // return xml
  const Silian_res2 = await Silian_parser.parseStringPromise(Silian_res.data)

  const Silian_res3 = await Silian_axios({
    method: 'put',
    url: `https://ymusic.nos-hz.163yun.com/${Silian_objectKey}?partNumber=1&uploadId=${Silian_res2.InitiateMultipartUploadResult.UploadId[0]}`,
    headers: {
      'x-nos-token': Silian_tokenRes.body.result.token,
      'Content-Type': 'audio/mpeg',
    },
    data: Silian_query.songFile.data,
  })

  // get etag
  const Silian_etag = Silian_res3.headers.etag

  // 文件处理
  await Silian_axios({
    method: 'post',
    url: `https://ymusic.nos-hz.163yun.com/${Silian_objectKey}?uploadId=${Silian_res2.InitiateMultipartUploadResult.UploadId[0]}`,
    headers: {
      'Content-Type': 'text/plain;charset=UTF-8',
      'X-Nos-Meta-Content-Type': 'audio/mpeg',
      'x-nos-token': Silian_tokenRes.body.result.token,
    },
    data: `<CompleteMultipartUpload>
     <Part><PartNumber>1</PartNumber><ETag>${Silian_etag}</ETag></Part>
     </CompleteMultipartUpload>`,
  })

  // preCheck
  await Silian_request(
    'post',
    `https://interface.music.163.com/weapi/voice/workbench/voice/batch/upload/preCheck`,
    {
      dupkey: Silian_createDupkey(),
      voiceData: JSON.stringify([
        {
          name: Silian_filename,
          autoPublish: Silian_query.autoPublish == 1 ? true : false,
          autoPublishText: Silian_query.autoPublishText || '',
          description: Silian_query.description,
          voiceListId: Silian_query.voiceListId,
          coverImgId: Silian_query.coverImgId,
          dfsId: Silian_docId,
          categoryId: Silian_query.categoryId,
          secondCategoryId: Silian_query.secondCategoryId,
          composedSongs: Silian_query.composedSongs
            ? Silian_query.composedSongs.split(',')
            : [],
          privacy: Silian_query.privacy == 1 ? true : false,
          publishTime: Silian_query.publishTime || 0,
          orderNo: Silian_query.orderNo || 1,
        },
      ]),
    },
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      headers: {
        'x-nos-token': Silian_tokenRes.body.result.token,
      },
    },
  )
  const Silian_result = await Silian_request(
    'post',
    `https://interface.music.163.com/weapi/voice/workbench/voice/batch/upload/v2`,
    {
      dupkey: Silian_createDupkey(),
      voiceData: JSON.stringify([
        {
          name: Silian_filename,
          autoPublish: Silian_query.autoPublish == 1 ? true : false,
          autoPublishText: Silian_query.autoPublishText || '',
          description: Silian_query.description,
          voiceListId: Silian_query.voiceListId,
          coverImgId: Silian_query.coverImgId,
          dfsId: Silian_docId,
          categoryId: Silian_query.categoryId,
          secondCategoryId: Silian_query.secondCategoryId,
          composedSongs: Silian_query.composedSongs
            ? Silian_query.composedSongs.split(',')
            : [],
          privacy: Silian_query.privacy == 1 ? true : false,
          publishTime: Silian_query.publishTime || 0,
          orderNo: Silian_query.orderNo || 1,
        },
      ]),
    },
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      headers: {
        'x-nos-token': Silian_tokenRes.body.result.token,
      },
    },
  )
  return {
    status: 200,
    body: {
      code: 200,
      data: Silian_result.body.data,
    },
  }
}
