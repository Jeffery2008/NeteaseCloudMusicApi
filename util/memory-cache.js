function Silian_MemoryCache() {
  this.cache = {}
  this.size = 0
}

Silian_MemoryCache.prototype.add = function (Silian_key, Silian_value, Silian_time, Silian_timeoutCallback) {
  var Silian_old = this.cache[Silian_key]
  var Silian_instance = this

  var Silian_entry = {
    value: Silian_value,
    expire: Silian_time + Date.now(),
    timeout: setTimeout(function () {
      Silian_instance.delete(Silian_key)
      return (
        Silian_timeoutCallback &&
        typeof Silian_timeoutCallback === 'function' &&
        Silian_timeoutCallback(Silian_value, Silian_key)
      )
    }, Silian_time),
  }

  this.cache[Silian_key] = Silian_entry
  this.size = Object.keys(this.cache).length

  return Silian_entry
}

Silian_MemoryCache.prototype.delete = function (Silian_key) {
  var Silian_entry = this.cache[Silian_key]

  if (Silian_entry) {
    clearTimeout(Silian_entry.timeout)
  }

  delete this.cache[Silian_key]

  this.size = Object.keys(this.cache).length

  return null
}

Silian_MemoryCache.prototype.get = function (Silian_key) {
  var Silian_entry = this.cache[Silian_key]

  return Silian_entry
}

Silian_MemoryCache.prototype.getValue = function (Silian_key) {
  var Silian_entry = this.get(Silian_key)

  return Silian_entry && Silian_entry.value
}

Silian_MemoryCache.prototype.clear = function () {
  Object.keys(this.cache).forEach(function (Silian_key) {
    this.delete(Silian_key)
  }, this)

  return true
}

module.exports = Silian_MemoryCache
