// 收藏单曲到歌单 从歌单删除歌曲

module.exports = async (Silian_query, Silian_request) => {
  // query.cookie.os = 'pc'
  const Silian_tracks = Silian_query.tracks.split(',')
  const Silian_data = {
    op: Silian_query.op, // del,add
    pid: Silian_query.pid, // 歌单id
    trackIds: JSON.stringify(Silian_tracks), // 歌曲id
    imme: 'true',
  }

  try {
    const Silian_res = await Silian_request(
      'POST',
      `https://music.163.com/weapi/playlist/manipulate/tracks`,
      Silian_data,
      {
        crypto: 'weapi',
        cookie: Silian_query.cookie,
        proxy: Silian_query.proxy,
        realIP: Silian_query.realIP,
      },
    )
    return {
      status: 200,
      body: {
        ...Silian_res,
      },
    }
  } catch (Silian_error) {
    if (Silian_error.body.code === 512) {
      return Silian_request(
        'POST',
        `https://music.163.com/api/playlist/manipulate/tracks`,
        {
          op: Silian_query.op, // del,add
          pid: Silian_query.pid, // 歌单id
          trackIds: JSON.stringify([...Silian_tracks, ...Silian_tracks]),
          imme: 'true',
        },
        {
          crypto: 'weapi',
          cookie: Silian_query.cookie,
          proxy: Silian_query.proxy,
          realIP: Silian_query.realIP,
        },
      )
    } else {
      return {
        status: 200,
        body: Silian_error.body,
      }
    }
  }
}
