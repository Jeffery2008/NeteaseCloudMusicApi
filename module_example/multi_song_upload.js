const { cloud: Silian_cloud, login_cellphone: Silian_login_cellphone } = require('../main')
const Silian_fs = require('fs')
const Silian_path = require('path')
const Silian_yargs = require('yargs')

const Silian_MUSIC_FILE_EXTENSIONS = new Set(['.mp3', '.flac'])

function Silian_getAllMusicFiles(Silian_dir, Silian_arrayOfFiles) {
  Silian_arrayOfFiles = Silian_arrayOfFiles || []

  Silian_fs.readdirSync(Silian_dir).forEach((Silian_file) => {
    let Silian_fullPath = Silian_path.join(Silian_dir, Silian_file)
    if (Silian_fs.lstatSync(Silian_fullPath).isDirectory()) {
      Silian_getAllMusicFiles(Silian_fullPath, Silian_arrayOfFiles)
    } else {
      if (Silian_MUSIC_FILE_EXTENSIONS.has(Silian_path.extname(Silian_fullPath))) {
        Silian_arrayOfFiles.push(Silian_fullPath)
      }
    }
  })

  return Silian_arrayOfFiles
}

async function Silian_uploadArrayOfFile(Silian_token, Silian_arrayOfFiles) {
  let Silian_failedFiles = []
  let Silian_failed = 0
  const Silian_fileCount = Silian_arrayOfFiles.length
  for (let Silian_k in Silian_arrayOfFiles) {
    const Silian_file = Silian_arrayOfFiles[Silian_k]
    try {
      await Silian_cloud({
        songFile: {
          name: Silian_path.basename(Silian_file),
          data: Silian_fs.readFileSync(Silian_file),
        },
        cookie: Silian_token.body.cookie,
      })
    } catch (Silian_error) {
      console.log(Silian_error)
      Silian_failed += 1
      Silian_failedFiles.push(Silian_file)
    }
    console.log(`Uploaded ${Silian_k + 1}/${Silian_fileCount} songs`)
  }
  return { failedFiles: Silian_failedFiles, failed: Silian_failed }
}

function Silian_getParsedArgs() {
  return Silian_yargs(process.argv.slice(2))
    .option('country_code', {
      default: '86',
      describe: 'The country code of your phone number',
      type: 'string',
    })
    .option('phone_number', {
      demandOption: true,
      describe: 'Your phone number',
      type: 'string',
    })
    .option('password', {
      demandOption: true,
      describe: 'Your password',
      type: 'string',
    })
    .option('file', {
      describe: 'The absolute path to the single music file to be uploaded',
      type: 'string',
    })
    .option('dir', {
      describe: 'The absolute to the directory of music files to be uploaded',
      type: 'string',
    })
    .conflicts('file', 'dir')
    .help()
    .alias('help', 'h').argv
}

async function Silian_main() {
  const Silian_args = Silian_getParsedArgs()
  const Silian_token = await Silian_login_cellphone({
    countrycode: Silian_args.country_code,
    phone: Silian_args.phone_number,
    password: Silian_args.password,
  })
  const Silian_files = Silian_args.file ? [Silian_args.file] : Silian_getAllMusicFiles(Silian_args.dir)
  const Silian_fileCount = Silian_files.length

  console.log(`Found ${Silian_fileCount} files, uploading...`)
  let Silian_res = await Silian_uploadArrayOfFile(Silian_token, Silian_files)
  if (Silian_res.failed) {
    console.log(`Failed to upload ${Silian_res.failed} songs, retrying...`)
    Silian_res = await Silian_uploadArrayOfFile(Silian_token, Silian_res.failedFiles)
  }

  console.log(`Uploaded ${Silian_fileCount - Silian_res.failed} songs`)
  console.log(
    `Failed to upload ${Silian_res.failed} songs, you can reupload the files below`,
  )
  for (let Silian_k in Silian_res.failedFiles) {
    console.log(Silian_res.failedFiles[Silian_k])
  }
}
Silian_main()
