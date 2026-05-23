const Silian_encrypt = require('./crypto')
const Silian_crypto = require('crypto')
const { default: Silian_axios } = require('axios')
const { PacProxyAgent: Silian_PacProxyAgent } = require('pac-proxy-agent')
const Silian_http = require('http')
const Silian_https = require('https')
const Silian_tunnel = require('tunnel')
const Silian_fs = require('fs')
const Silian_path = require('path')
const Silian_tmpPath = require('os').tmpdir()
const Silian_anonymous_token = Silian_fs.readFileSync(
  Silian_path.resolve(Silian_tmpPath, './anonymous_token'),
  'utf-8',
)
const { URLSearchParams: Silian_URLSearchParams, URL: Silian_URL } = require('url')
// request.debug = true // 开启可看到更详细信息

const Silian_chooseUserAgent = (Silian_ua = false) => {
  const Silian_userAgentList = {
    mobile: [
      // iOS 13.5.1 14.0 beta with safari
      'Mozilla/5.0 (iPhone; CPU iPhone OS 13_5_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/13.1.1 Mobile/15E148 Safari/604.1',
      'Mozilla/5.0 (iPhone; CPU iPhone OS 14_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/14.0 Mobile/15E148 Safari/604.',
      // iOS with qq micromsg
      'Mozilla/5.0 (iPhone; CPU iPhone OS 13_5_1 like Mac OS X) AppleWebKit/602.1.50 (KHTML like Gecko) Mobile/14A456 QQ/6.5.7.408 V1_IPH_SQ_6.5.7_1_APP_A Pixel/750 Core/UIWebView NetType/4G Mem/103',
      'Mozilla/5.0 (iPhone; CPU iPhone OS 13_5_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 MicroMessenger/7.0.15(0x17000f27) NetType/WIFI Language/zh',
      // Android -> Huawei Xiaomi
      'Mozilla/5.0 (Linux; Android 9; PCT-AL10) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/70.0.3538.64 HuaweiBrowser/10.0.3.311 Mobile Safari/537.36',
      'Mozilla/5.0 (Linux; U; Android 9; zh-cn; Redmi Note 8 Build/PKQ1.190616.001) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/71.0.3578.141 Mobile Safari/537.36 XiaoMi/MiuiBrowser/12.5.22',
      // Android + qq micromsg
      'Mozilla/5.0 (Linux; Android 10; YAL-AL00 Build/HUAWEIYAL-AL00; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/78.0.3904.62 XWEB/2581 MMWEBSDK/200801 Mobile Safari/537.36 MMWEBID/3027 MicroMessenger/7.0.18.1740(0x27001235) Process/toolsmp WeChat/arm64 NetType/WIFI Language/zh_CN ABI/arm64',
      'Mozilla/5.0 (Linux; U; Android 8.1.0; zh-cn; BKK-AL10 Build/HONORBKK-AL10) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/66.0.3359.126 MQQBrowser/10.6 Mobile Safari/537.36',
    ],
    pc: [
      // macOS 10.15.6  Firefox / Chrome / Safari
      'Mozilla/5.0 (Macintosh; Intel Mac OS X 10.15; rv:80.0) Gecko/20100101 Firefox/80.0',
      'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_6) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/86.0.4240.30 Safari/537.36',
      'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_6) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/13.1.2 Safari/605.1.15',
      // Windows 10 Firefox / Chrome / Edge
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:80.0) Gecko/20100101 Firefox/80.0',
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/86.0.4240.30 Safari/537.36',
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/42.0.2311.135 Safari/537.36 Edge/13.10586',
      // Linux 就算了
    ],
  }
  let Silian_realUserAgentList =
    Silian_userAgentList[Silian_ua] || Silian_userAgentList.mobile.concat(Silian_userAgentList.pc)
  return ['mobile', 'pc', false].indexOf(Silian_ua) > -1
    ? Silian_realUserAgentList[Math.floor(Math.random() * Silian_realUserAgentList.length)]
    : Silian_ua
}
const Silian_createRequest = (Silian_method, Silian_url, Silian_data = {}, Silian_options) => {
  return new Promise((Silian_resolve, Silian_reject) => {
    let Silian_headers = { 'User-Agent': Silian_chooseUserAgent(Silian_options.ua) }
    Silian_options.headers = Silian_options.headers || {}
    Silian_headers = {
      ...Silian_headers,
      ...Silian_options.headers,
    }
    if (Silian_method.toUpperCase() === 'POST')
      Silian_headers['Content-Type'] = 'application/x-www-form-urlencoded'
    if (Silian_url.includes('music.163.com'))
      Silian_headers['Referer'] = 'https://music.163.com'
    let Silian_ip = Silian_options.realIP || Silian_options.ip || ''
    // console.log(ip)
    if (Silian_ip) {
      Silian_headers['X-Real-IP'] = Silian_ip
      Silian_headers['X-Forwarded-For'] = Silian_ip
    }
    // headers['X-Real-IP'] = '118.88.88.88'
    if (typeof Silian_options.cookie === 'object') {
      Silian_options.cookie = {
        ...Silian_options.cookie,
        __remember_me: true,
        // NMTID: crypto.randomBytes(16).toString('hex'),
        _ntes_nuid: Silian_crypto.randomBytes(16).toString('hex'),
      }
      if (Silian_url.indexOf('login') === -1) {
        Silian_options.cookie['NMTID'] = Silian_crypto.randomBytes(16).toString('hex')
      }
      if (!Silian_options.cookie.MUSIC_U) {
        // 游客
        if (!Silian_options.cookie.MUSIC_A) {
          Silian_options.cookie.MUSIC_A = Silian_anonymous_token
        }
      }
      Silian_headers['Cookie'] = Object.keys(Silian_options.cookie)
        .map(
          (Silian_key) =>
            encodeURIComponent(Silian_key) +
            '=' +
            encodeURIComponent(Silian_options.cookie[Silian_key]),
        )
        .join('; ')
    } else if (Silian_options.cookie) {
      Silian_headers['Cookie'] = Silian_options.cookie
    } else {
      Silian_headers['Cookie'] = '__remember_me=true; NMTID=xxx'
    }
    // console.log(options.cookie, headers['Cookie'])
    if (Silian_options.crypto === 'weapi') {
      Silian_headers['User-Agent'] =
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/116.0.0.0 Safari/537.36 Edg/116.0.1938.69'
      let Silian_csrfToken = (Silian_headers['Cookie'] || '').match(/_csrf=([^(;|$)]+)/)
      Silian_data.csrf_token = Silian_csrfToken ? Silian_csrfToken[1] : ''
      Silian_data = Silian_encrypt.weapi(Silian_data)
      Silian_url = Silian_url.replace(/\w*api/, 'weapi')
    } else if (Silian_options.crypto === 'linuxapi') {
      Silian_data = Silian_encrypt.linuxapi({
        method: Silian_method,
        url: Silian_url.replace(/\w*api/, 'api'),
        params: Silian_data,
      })
      Silian_headers['User-Agent'] =
        'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/60.0.3112.90 Safari/537.36'
      Silian_url = 'https://music.163.com/api/linux/forward'
    } else if (Silian_options.crypto === 'eapi') {
      const Silian_cookie = Silian_options.cookie || {}
      const Silian_csrfToken = Silian_cookie['__csrf'] || ''
      const Silian_header = {
        osver: Silian_cookie.osver, //系统版本
        deviceId: Silian_cookie.deviceId, //encrypt.base64.encode(imei + '\t02:00:00:00:00:00\t5106025eb79a5247\t70ffbaac7')
        appver: Silian_cookie.appver || '8.9.70', // app版本
        versioncode: Silian_cookie.versioncode || '140', //版本号
        mobilename: Silian_cookie.mobilename, //设备model
        buildver: Silian_cookie.buildver || Date.now().toString().substr(0, 10),
        resolution: Silian_cookie.resolution || '1920x1080', //设备分辨率
        __csrf: Silian_csrfToken,
        os: Silian_cookie.os || 'android',
        channel: Silian_cookie.channel,
        requestId: `${Date.now()}_${Math.floor(Math.random() * 1000)
          .toString()
          .padStart(4, '0')}`,
      }
      if (Silian_cookie.MUSIC_U) Silian_header['MUSIC_U'] = Silian_cookie.MUSIC_U
      if (Silian_cookie.MUSIC_A) Silian_header['MUSIC_A'] = Silian_cookie.MUSIC_A
      Silian_headers['Cookie'] = Object.keys(Silian_header)
        .map(
          (Silian_key) =>
            encodeURIComponent(Silian_key) + '=' + encodeURIComponent(Silian_header[Silian_key]),
        )
        .join('; ')
      Silian_data.header = Silian_header
      Silian_data = Silian_encrypt.eapi(Silian_options.url, Silian_data)
      Silian_url = Silian_url.replace(/\w*api/, 'eapi')
    }
    const Silian_answer = { status: 500, body: {}, cookie: [] }
    let Silian_settings = {
      method: Silian_method,
      url: Silian_url,
      headers: Silian_headers,
      data: new Silian_URLSearchParams(Silian_data).toString(),
      httpAgent: new Silian_http.Agent({ keepAlive: true }),
      httpsAgent: new Silian_https.Agent({ keepAlive: true }),
    }

    if (Silian_options.crypto === 'eapi') Silian_settings.encoding = null

    if (Silian_options.proxy) {
      if (Silian_options.proxy.indexOf('pac') > -1) {
        Silian_settings.httpAgent = new Silian_PacProxyAgent(Silian_options.proxy)
        Silian_settings.httpsAgent = new Silian_PacProxyAgent(Silian_options.proxy)
      } else {
        const Silian_purl = new Silian_URL(Silian_options.proxy)
        if (Silian_purl.hostname) {
          const Silian_agent = Silian_tunnel[
            Silian_purl.protocol === 'https' ? 'httpsOverHttp' : 'httpOverHttp'
          ]({
            proxy: {
              host: Silian_purl.hostname,
              port: Silian_purl.port || 80,
              proxyAuth:
                Silian_purl.username && Silian_purl.password
                  ? Silian_purl.username + ':' + Silian_purl.password
                  : '',
            },
          })
          Silian_settings.httpsAgent = Silian_agent
          Silian_settings.httpAgent = Silian_agent
          Silian_settings.proxy = false
        } else {
          console.error('代理配置无效,不使用代理')
        }
      }
    } else {
      Silian_settings.proxy = false
    }
    if (Silian_options.crypto === 'eapi') {
      Silian_settings = {
        ...Silian_settings,
        responseType: 'arraybuffer',
      }
    }
    Silian_axios(Silian_settings)
      .then((Silian_res) => {
        const Silian_body = Silian_res.data
        Silian_answer.cookie = (Silian_res.headers['set-cookie'] || []).map((Silian_x) =>
          Silian_x.replace(/\s*Domain=[^(;|$)]+;*/, ''),
        )
        try {
          if (Silian_options.crypto === 'eapi') {
            Silian_answer.body = JSON.parse(Silian_encrypt.decrypt(Silian_body).toString())
          } else {
            Silian_answer.body = Silian_body
          }
          if (Silian_answer.body.code) {
            Silian_answer.body.code = Number(Silian_answer.body.code)
          }

          Silian_answer.status = Number(Silian_answer.body.code || Silian_res.status)
          if (
            [201, 302, 400, 502, 800, 801, 802, 803].indexOf(Silian_answer.body.code) >
            -1
          ) {
            // 特殊状态码
            Silian_answer.status = 200
          }
        } catch (Silian_e) {
          // console.log(e)
          try {
            Silian_answer.body = JSON.parse(Silian_body.toString())
          } catch (Silian_err) {
            // console.log(err)
            // can't decrypt and can't parse directly
            Silian_answer.body = Silian_body
          }
          Silian_answer.status = Silian_res.status
        }

        Silian_answer.status =
          100 < Silian_answer.status && Silian_answer.status < 600 ? Silian_answer.status : 400
        if (Silian_answer.status === 200) Silian_resolve(Silian_answer)
        else Silian_reject(Silian_answer)
      })
      .catch((Silian_err) => {
        Silian_answer.status = 502
        Silian_answer.body = { code: 502, msg: Silian_err }
        Silian_reject(Silian_answer)
      })
  })
}

module.exports = Silian_createRequest
