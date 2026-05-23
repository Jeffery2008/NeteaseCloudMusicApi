// 编辑用户信息

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    avatarImgId: '0',
    birthday: Silian_query.birthday,
    city: Silian_query.city,
    gender: Silian_query.gender,
    nickname: Silian_query.nickname,
    province: Silian_query.province,
    signature: Silian_query.signature,
  }
  return Silian_request(
    'POST',
    `https://music.163.com/weapi/user/profile/update`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
