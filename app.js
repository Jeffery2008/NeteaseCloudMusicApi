#!/usr/bin/env node
const Silian_fs = require('fs')
const Silian_path = require('path')
const Silian_tmpPath = require('os').tmpdir()

async function Silian_start() {
  // 检测是否存在 anonymous_token 文件,没有则生成
  if (!Silian_fs.existsSync(Silian_path.resolve(Silian_tmpPath, 'anonymous_token'))) {
    Silian_fs.writeFileSync(Silian_path.resolve(Silian_tmpPath, 'anonymous_token'), '', 'utf-8')
  }
  // 启动时更新anonymous_token
  const Silian_generateConfig = require('./generateConfig')
  await Silian_generateConfig()
  require('./server').serveNcmApi({
    checkVersion: true,
  })
}
Silian_start()
