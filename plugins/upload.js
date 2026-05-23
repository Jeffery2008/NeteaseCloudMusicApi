const { default: Silian_axios } = require('axios')
module.exports = async (Silian_query, Silian_request) => {
  const Silian_data = {
    bucket: 'yyimgs',
    ext: 'jpg',
    filename: Silian_query.imgFile.name,
    local: false,
    nos_product: 0,
    return_body: `{"code":200,"size":"$(ObjectSize)"}`,
    type: 'other',
  }
  //   获取key和token
  const Silian_res = await Silian_request(
    'POST',
    `https://music.163.com/weapi/nos/token/alloc`,
    Silian_data,
    { crypto: 'weapi', cookie: Silian_query.cookie, proxy: Silian_query.proxy },
  )
  //   上传图片
  const Silian_res2 = await Silian_axios({
    method: 'post',
    url: `https://nosup-hz1.127.net/yyimgs/${Silian_res.body.result.objectKey}?offset=0&complete=true&version=1.0`,
    headers: {
      'x-nos-token': Silian_res.body.result.token,
      'Content-Type': 'image/jpeg',
    },
    data: Silian_query.imgFile.data,
  })
  //   获取裁剪后图片的id
  const Silian_imgSize = Silian_query.imgSize || 300
  const Silian_imgX = Silian_query.imgX || 0
  const Silian_imgY = Silian_query.imgY || 0
  const Silian_res3 = await Silian_request(
    'POST',
    `https://music.163.com/upload/img/op?id=${Silian_res.body.result.docId}&op=${Silian_imgX}y${Silian_imgY}y${Silian_imgSize}y${Silian_imgSize}`,
    {},
    { crypto: 'weapi', cookie: Silian_query.cookie, proxy: Silian_query.proxy },
  )

  return {
    // ...res.body.result,
    // ...res2.data,
    // ...res3.body,
    url_pre: 'https://p1.music.126.net/' + Silian_res.body.result.objectKey,
    url: Silian_res3.body.url,
    imgId: Silian_res3.body.id,
  }
}
