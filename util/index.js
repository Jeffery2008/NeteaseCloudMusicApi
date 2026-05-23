module.exports = {
  toBoolean(Silian_val) {
    if (typeof Silian_val === 'boolean') return Silian_val
    if (Silian_val === '') return Silian_val
    return Silian_val === 'true' || Silian_val == '1'
  },
  cookieToJson(Silian_cookie) {
    if (!Silian_cookie) return {}
    let Silian_cookieArr = Silian_cookie.split(';')
    let Silian_obj = {}
    Silian_cookieArr.forEach((Silian_i) => {
      let Silian_arr = Silian_i.split('=')
      Silian_obj[Silian_arr[0]] = Silian_arr[1]
    })
    return Silian_obj
  },
  getRandom(Silian_num) {
    var Silian_random = Math.floor(
      (Math.random() + Math.floor(Math.random() * 9 + 1)) *
        Math.pow(10, Silian_num - 1),
    )
    return Silian_random
  },
}
