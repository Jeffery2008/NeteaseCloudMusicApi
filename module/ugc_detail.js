// 用户贡献内容
module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    auditStatus: Silian_query.auditStatus || '',
    //待审核:0 未采纳:-5 审核中:1 部分审核通过:4 审核通过:5
    //WAIT:0 REJECT:-5 AUDITING:1 PARTLY_APPROVED:4 PASS:5
    limit: Silian_query.limit || 10,
    offset: Silian_query.offset || 0,
    order: Silian_query.order || 'desc', //asc
    sortBy: Silian_query.sortBy || 'createTime',
    type: Silian_query.type || 1,
    //曲库纠错 ARTIST:1 ALBUM:2 SONG:3 MV:4 LYRIC:5 TLYRIC:6
    //曲库补充 ALBUM:101 MV:103
  }
  return Silian_request('POST', `https://music.163.com/weapi/rep/ugc/detail`, Silian_data, {
    crypto: 'weapi',
    cookie: Silian_query.cookie,
    proxy: Silian_query.proxy,
    realIP: Silian_query.realIP,
  })
}
