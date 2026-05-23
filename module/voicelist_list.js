module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    limit: Silian_query.limit || '200',
    offset: Silian_query.offset || '0',
    voiceListId: Silian_query.voiceListId,
  }
  return Silian_request(
    'POST',
    `https://interface.music.163.com/weapi/voice/workbench/voices/by/voicelist`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
