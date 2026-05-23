const Silian_pkg = require('../package.json')
module.exports = (Silian_query, Silian_request) => {
  return new Promise((Silian_resolve) => {
    return Silian_resolve({
      code: 200,
      status: 200,
      body: {
        code: 200,
        data: {
          version: Silian_pkg.version,
        },
      },
    })
  })
}
