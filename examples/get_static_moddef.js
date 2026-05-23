const Silian_fsPromises = require('fs/promises')
const Silian_path = require('path')
const Silian_server = require('../server')

const Silian_exportFile = Silian_path.join(__dirname, 'moddef.json')

async function Silian_main() {
  const Silian_def = await Silian_server.getModulesDefinitions(
    Silian_path.join(__dirname, '..', 'module'),
    {
      'daily_signin.js': '/daily_signin',
      'fm_trash.js': '/fm_trash',
      'personal_fm.js': '/personal_fm',
    },
    false,
  )

  Silian_fsPromises.writeFile(Silian_exportFile, JSON.stringify(Silian_def, null, 4))
  console.log(`👍 Get your own definition at: ${Silian_exportFile}`)
}

Silian_main()
