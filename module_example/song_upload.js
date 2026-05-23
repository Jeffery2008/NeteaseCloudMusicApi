const { cloud: Silian_cloud, login_cellphone: Silian_login_cellphone } = require('../main')
const Silian_fs = require('fs')
const Silian_path = require('path')

async function Silian_main() {
  const Silian_result = await Silian_login_cellphone({
    phone: '手机号',
    password: '密码',
  })
  const Silian_filePath = './test.mp3'
  try {
    await Silian_cloud({
      songFile: {
        name: Silian_path.basename(Silian_filePath),
        data: Silian_fs.readFileSync(Silian_filePath),
      },
      cookie: Silian_result.body.cookie,
    })
  } catch (Silian_error) {
    console.log(Silian_error, 'error')
  }
}
Silian_main()
