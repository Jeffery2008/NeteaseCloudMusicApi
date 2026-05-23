// 云盘数据详情

module.exports = (Silian_query, Silian_request) => {
  const Silian_id = Silian_query.id.replace(/\s/g, '').split(',')
  const Silian_data = {
    songIds: Silian_id,
  }
  return Silian_request(
    'POST',
    `https://music.163.com/weapi/v1/cloud/get/byids`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
