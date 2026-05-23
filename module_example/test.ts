import { banner as Silian_banner, lyric as Silian_lyric } from 'NeteaseCloudMusicApi'
Silian_banner({ type: 0 }).then((Silian_res) => {
  console.log(Silian_res)
})
Silian_lyric({
  id: '33894312',
}).then((Silian_res) => {
  console.log(Silian_res)
})
