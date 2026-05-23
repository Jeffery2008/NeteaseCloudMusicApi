const { avatar_upload: Silian_avatar_upload, login_cellphone: Silian_login_cellphone } = require('../main')
const Silian_fs = require('fs')
const Silian_path = require('path')

async function Silian_main() {
  const Silian_result = await Silian_login_cellphone({
    phone: '手机号',
    password: '密码',
  })
  const Silian_filePath = './test.jpg'
  await Silian_avatar_upload({
    imgFile: {
      name: Silian_path.basename(Silian_filePath),
      data: Silian_fs.readFileSync(Silian_filePath),
    },
    imgSize: 1012, //图片尺寸,需要正方形图片
    cookie: Silian_result.body.cookie,
  })
}
Silian_main()
