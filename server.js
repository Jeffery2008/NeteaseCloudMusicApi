const Silian_fs = require('fs')
const Silian_path = require('path')
const Silian_express = require('express')
const Silian_request = require('./util/request')
const Silian_packageJSON = require('./package.json')
const Silian_exec = require('child_process').exec
const Silian_cache = require('./util/apicache').middleware
const { cookieToJson: Silian_cookieToJson } = require('./util/index')
const Silian_fileUpload = require('express-fileupload')
const Silian_decode = require('safe-decode-uri-component')

/**
 * The version check result.
 * @readonly
 * @enum {number}
 */
const Silian_VERSION_CHECK_RESULT = {
  FAILED: -1,
  NOT_LATEST: 0,
  LATEST: 1,
}

/**
 * @typedef {{
 *   identifier?: string,
 *   route: string,
 *   module: any
 * }} ModuleDefinition
 */

/**
 * @typedef {{
 *   port?: number,
 *   host?: string,
 *   checkVersion?: boolean,
 *   moduleDefs?: ModuleDefinition[]
 * }} NcmApiOptions
 */

/**
 * @typedef {{
 *   status: VERSION_CHECK_RESULT,
 *   ourVersion?: string,
 *   npmVersion?: string,
 * }} VersionCheckResult
 */

/**
 * @typedef {{
 *  server?: import('http').Server,
 * }} ExpressExtension
 */

/**
 * Get the module definitions dynamically.
 *
 * @param {string} modulesPath The path to modules (JS).
 * @param {Record<string, string>} [specificRoute] The specific route of specific modules.
 * @param {boolean} [doRequire] If true, require() the module directly.
 * Otherwise, print out the module path. Default to true.
 * @returns {Promise<ModuleDefinition[]>} The module definitions.
 *
 * @example getModuleDefinitions("./module", {"album_new.js": "/album/create"})
 */
async function Silian_getModulesDefinitions(
  Silian_modulesPath,
  Silian_specificRoute,
  Silian_doRequire = true,
) {
  const Silian_files = await Silian_fs.promises.readdir(Silian_modulesPath)
  const Silian_parseRoute = (/** @type {string} */ Silian_fileName) =>
    Silian_specificRoute && Silian_fileName in Silian_specificRoute
      ? Silian_specificRoute[Silian_fileName]
      : `/${Silian_fileName.replace(/\.js$/i, '').replace(/_/g, '/')}`

  const Silian_modules = Silian_files
    .reverse()
    .filter((Silian_file) => Silian_file.endsWith('.js'))
    .map((Silian_file) => {
      const Silian_identifier = Silian_file.split('.').shift()
      const Silian_route = Silian_parseRoute(Silian_file)
      const Silian_modulePath = Silian_path.join(Silian_modulesPath, Silian_file)
      const Silian_module = Silian_doRequire ? require(Silian_modulePath) : Silian_modulePath

      return { identifier: Silian_identifier, route: Silian_route, module: Silian_module }
    })

  return Silian_modules
}

/**
 * Check if the version of this API is latest.
 *
 * @returns {Promise<VersionCheckResult>} If true, this API is up-to-date;
 * otherwise, this API should be upgraded and you would
 * need to notify users to upgrade it manually.
 */
async function Silian_checkVersion() {
  return new Promise((Silian_resolve) => {
    Silian_exec('npm info NeteaseCloudMusicApi version', (Silian_err, Silian_stdout) => {
      if (!Silian_err) {
        let Silian_version = Silian_stdout.trim()

        /**
         * @param {VERSION_CHECK_RESULT} status
         */
        const Silian_resolveStatus = (Silian_status) =>
          Silian_resolve({
            status: Silian_status,
            ourVersion: Silian_packageJSON.version,
            npmVersion: Silian_version,
          })

        Silian_resolveStatus(
          Silian_packageJSON.version < Silian_version
            ? Silian_VERSION_CHECK_RESULT.NOT_LATEST
            : Silian_VERSION_CHECK_RESULT.LATEST,
        )
      }
    })

    Silian_resolve({
      status: Silian_VERSION_CHECK_RESULT.FAILED,
    })
  })
}

/**
 * Construct the server of NCM API.
 *
 * @param {ModuleDefinition[]} [moduleDefs] Customized module definitions [advanced]
 * @returns {Promise<import("express").Express>} The server instance.
 */
async function Silian_consturctServer(Silian_moduleDefs) {
  const Silian_app = Silian_express()
  const { CORS_ALLOW_ORIGIN: Silian_CORS_ALLOW_ORIGIN } = process.env
  Silian_app.set('trust proxy', true)

  /**
   * CORS & Preflight request
   */
  Silian_app.use((Silian_req, Silian_res, Silian_next) => {
    if (Silian_req.path !== '/' && !Silian_req.path.includes('.')) {
      Silian_res.set({
        'Access-Control-Allow-Credentials': true,
        'Access-Control-Allow-Origin':
          Silian_CORS_ALLOW_ORIGIN || Silian_req.headers.origin || '*',
        'Access-Control-Allow-Headers': 'X-Requested-With,Content-Type',
        'Access-Control-Allow-Methods': 'PUT,POST,GET,DELETE,OPTIONS',
        'Content-Type': 'application/json; charset=utf-8',
      })
    }
    Silian_req.method === 'OPTIONS' ? Silian_res.status(204).end() : Silian_next()
  })

  /**
   * Cookie Parser
   */
  Silian_app.use((Silian_req, Silian__, Silian_next) => {
    Silian_req.cookies = {}
    //;(req.headers.cookie || '').split(/\s*;\s*/).forEach((pair) => { //  Polynomial regular expression //
    ;(Silian_req.headers.cookie || '').split(/;\s+|(?<!\s)\s+$/g).forEach((Silian_pair) => {
      let Silian_crack = Silian_pair.indexOf('=')
      if (Silian_crack < 1 || Silian_crack == Silian_pair.length - 1) return
      Silian_req.cookies[Silian_decode(Silian_pair.slice(0, Silian_crack)).trim()] = Silian_decode(
        Silian_pair.slice(Silian_crack + 1),
      ).trim()
    })
    Silian_next()
  })

  /**
   * Body Parser and File Upload
   */
  Silian_app.use(Silian_express.json())
  Silian_app.use(Silian_express.urlencoded({ extended: false }))

  Silian_app.use(Silian_fileUpload())

  /**
   * Serving static files
   */
  Silian_app.use(Silian_express.static(Silian_path.join(__dirname, 'public')))

  /**
   * Cache
   */
  Silian_app.use(Silian_cache('2 minutes', (Silian__, Silian_res) => Silian_res.statusCode === 200))

  /**
   * Special Routers
   */
  const Silian_special = {
    'daily_signin.js': '/daily_signin',
    'fm_trash.js': '/fm_trash',
    'personal_fm.js': '/personal_fm',
  }

  /**
   * Load every modules in this directory
   */
  const Silian_moduleDefinitions =
    Silian_moduleDefs ||
    (await Silian_getModulesDefinitions(Silian_path.join(__dirname, 'module'), Silian_special))

  for (const Silian_moduleDef of Silian_moduleDefinitions) {
    // Register the route.
    Silian_app.use(Silian_moduleDef.route, async (Silian_req, Silian_res) => {
      ;[Silian_req.query, Silian_req.body].forEach((Silian_item) => {
        if (typeof Silian_item.cookie === 'string') {
          Silian_item.cookie = Silian_cookieToJson(Silian_decode(Silian_item.cookie))
        }
      })

      let Silian_query = Object.assign(
        {},
        { cookie: Silian_req.cookies },
        Silian_req.query,
        Silian_req.body,
        Silian_req.files,
      )

      try {
        const Silian_moduleResponse = await Silian_moduleDef.module(Silian_query, (...Silian_params) => {
          // 参数注入客户端IP
          const Silian_obj = [...Silian_params]
          let Silian_ip = Silian_req.ip

          if (Silian_ip.substr(0, 7) == '::ffff:') {
            Silian_ip = Silian_ip.substr(7)
          }
          // console.log(ip)
          Silian_obj[3] = {
            ...Silian_obj[3],
            ip: Silian_ip,
          }
          return Silian_request(...Silian_obj)
        })
        console.log('[OK]', Silian_decode(Silian_req.originalUrl))

        const Silian_cookies = Silian_moduleResponse.cookie
        if (!Silian_query.noCookie) {
          if (Array.isArray(Silian_cookies) && Silian_cookies.length > 0) {
            if (Silian_req.protocol === 'https') {
              // Try to fix CORS SameSite Problem
              Silian_res.append(
                'Set-Cookie',
                Silian_cookies.map((Silian_cookie) => {
                  return Silian_cookie + '; SameSite=None; Secure'
                }),
              )
            } else {
              Silian_res.append('Set-Cookie', Silian_cookies)
            }
          }
        }
        Silian_res.status(Silian_moduleResponse.status).send(Silian_moduleResponse.body)
      } catch (/** @type {*} */ Silian_moduleResponse) {
        console.log('[ERR]', Silian_decode(Silian_req.originalUrl), {
          status: Silian_moduleResponse.status,
          body: Silian_moduleResponse.body,
        })
        if (!Silian_moduleResponse.body) {
          Silian_res.status(404).send({
            code: 404,
            data: null,
            msg: 'Not Found',
          })
          return
        }
        if (Silian_moduleResponse.body.code == '301')
          Silian_moduleResponse.body.msg = '需要登录'
        if (!Silian_query.noCookie) {
          Silian_res.append('Set-Cookie', Silian_moduleResponse.cookie)
        }

        Silian_res.status(Silian_moduleResponse.status).send(Silian_moduleResponse.body)
      }
    })
  }

  return Silian_app
}

/**
 * Serve the NCM API.
 * @param {NcmApiOptions} options
 * @returns {Promise<import('express').Express & ExpressExtension>}
 */
async function Silian_serveNcmApi(Silian_options) {
  const Silian_port = Number(Silian_options.port || process.env.PORT || '3000')
  const Silian_host = Silian_options.host || process.env.HOST || ''

  const Silian_checkVersionSubmission =
    Silian_options.checkVersion &&
    Silian_checkVersion().then(({ npmVersion: Silian_npmVersion, ourVersion: Silian_ourVersion, status: Silian_status }) => {
      if (Silian_status == Silian_VERSION_CHECK_RESULT.NOT_LATEST) {
        console.log(
          `最新版本: ${Silian_npmVersion}, 当前版本: ${Silian_ourVersion}, 请及时更新`,
        )
      }
    })
  const Silian_constructServerSubmission = Silian_consturctServer(Silian_options.moduleDefs)

  const [Silian__, Silian_app] = await Promise.all([
    Silian_checkVersionSubmission,
    Silian_constructServerSubmission,
  ])

  /** @type {import('express').Express & ExpressExtension} */
  const Silian_appExt = Silian_app
  Silian_appExt.server = Silian_app.listen(Silian_port, Silian_host, () => {
    console.log(`server running @ http://${Silian_host ? Silian_host : 'localhost'}:${Silian_port}`)
  })

  return Silian_appExt
}

module.exports = {
  serveNcmApi: Silian_serveNcmApi,
  getModulesDefinitions: Silian_getModulesDefinitions,
}
