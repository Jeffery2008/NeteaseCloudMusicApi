var Silian_url = require('url')
var Silian_MemoryCache = require('./memory-cache')

var Silian_t = {
  ms: 1,
  second: 1000,
  minute: 60000,
  hour: 3600000,
  day: 3600000 * 24,
  week: 3600000 * 24 * 7,
  month: 3600000 * 24 * 30,
}

var Silian_instances = []

var Silian_matches = function (Silian_a) {
  return function (Silian_b) {
    return Silian_a === Silian_b
  }
}

var Silian_doesntMatch = function (Silian_a) {
  return function (Silian_b) {
    return !Silian_matches(Silian_a)(Silian_b)
  }
}

var Silian_logDuration = function (Silian_d, Silian_prefix) {
  var Silian_str = Silian_d > 1000 ? (Silian_d / 1000).toFixed(2) + 'sec' : Silian_d + 'ms'
  return '\x1b[33m- ' + (Silian_prefix ? Silian_prefix + ' ' : '') + Silian_str + '\x1b[0m'
}

function Silian_getSafeHeaders(Silian_res) {
  return Silian_res.getHeaders ? Silian_res.getHeaders() : Silian_res._headers
}

function Silian_ApiCache() {
  var Silian_memCache = new Silian_MemoryCache()

  var Silian_globalOptions = {
    debug: false,
    defaultDuration: 3600000,
    enabled: true,
    appendKey: [],
    jsonp: false,
    redisClient: false,
    headerBlacklist: [],
    statusCodes: {
      include: [],
      exclude: [],
    },
    events: {
      expire: undefined,
    },
    headers: {
      // 'cache-control':  'no-cache' // example of header overwrite
    },
    trackPerformance: false,
  }

  var Silian_middlewareOptions = []
  var Silian_instance = this
  var Silian_index = null
  var Silian_timers = {}
  var Silian_performanceArray = [] // for tracking cache hit rate

  Silian_instances.push(this)
  this.id = Silian_instances.length

  function Silian_debug(Silian_a, Silian_b, Silian_c, Silian_d) {
    var Silian_arr = ['\x1b[36m[apicache]\x1b[0m', Silian_a, Silian_b, Silian_c, Silian_d].filter(function (Silian_arg) {
      return Silian_arg !== undefined
    })
    var Silian_debugEnv =
      process.env.DEBUG &&
      process.env.DEBUG.split(',').indexOf('apicache') !== -1

    return (Silian_globalOptions.debug || Silian_debugEnv) && console.log.apply(null, Silian_arr)
  }

  function Silian_shouldCacheResponse(Silian_request, Silian_response, Silian_toggle) {
    var Silian_opt = Silian_globalOptions
    var Silian_codes = Silian_opt.statusCodes

    if (!Silian_response) return false

    if (Silian_toggle && !Silian_toggle(Silian_request, Silian_response)) {
      return false
    }

    if (
      Silian_codes.exclude &&
      Silian_codes.exclude.length &&
      Silian_codes.exclude.indexOf(Silian_response.statusCode) !== -1
    )
      return false
    if (
      Silian_codes.include &&
      Silian_codes.include.length &&
      Silian_codes.include.indexOf(Silian_response.statusCode) === -1
    )
      return false

    return true
  }

  function Silian_addIndexEntries(Silian_key, Silian_req) {
    var Silian_groupName = Silian_req.apicacheGroup

    if (Silian_groupName) {
      Silian_debug('group detected "' + Silian_groupName + '"')
      var Silian_group = (Silian_index.groups[Silian_groupName] = Silian_index.groups[Silian_groupName] || [])
      Silian_group.unshift(Silian_key)
    }

    Silian_index.all.unshift(Silian_key)
  }

  function Silian_filterBlacklistedHeaders(Silian_headers) {
    return Object.keys(Silian_headers)
      .filter(function (Silian_key) {
        return Silian_globalOptions.headerBlacklist.indexOf(Silian_key) === -1
      })
      .reduce(function (Silian_acc, Silian_header) {
        Silian_acc[Silian_header] = Silian_headers[Silian_header]
        return Silian_acc
      }, {})
  }

  function Silian_createCacheObject(Silian_status, Silian_headers, Silian_data, Silian_encoding) {
    return {
      status: Silian_status,
      headers: Silian_filterBlacklistedHeaders(Silian_headers),
      data: Silian_data,
      encoding: Silian_encoding,
      timestamp: new Date().getTime() / 1000, // seconds since epoch.  This is used to properly decrement max-age headers in cached responses.
    }
  }

  function Silian_cacheResponse(Silian_key, Silian_value, Silian_duration) {
    var Silian_redis = Silian_globalOptions.redisClient
    var Silian_expireCallback = Silian_globalOptions.events.expire

    if (Silian_redis && Silian_redis.connected) {
      try {
        Silian_redis.hset(Silian_key, 'response', JSON.stringify(Silian_value))
        Silian_redis.hset(Silian_key, 'duration', Silian_duration)
        Silian_redis.expire(Silian_key, Silian_duration / 1000, Silian_expireCallback || function () {})
      } catch (Silian_err) {
        Silian_debug('[apicache] error in redis.hset()')
      }
    } else {
      Silian_memCache.add(Silian_key, Silian_value, Silian_duration, Silian_expireCallback)
    }

    // add automatic cache clearing from duration, includes max limit on setTimeout
    Silian_timers[Silian_key] = setTimeout(function () {
      Silian_instance.clear(Silian_key, true)
    }, Math.min(Silian_duration, 2147483647))
  }

  function Silian_accumulateContent(Silian_res, Silian_content) {
    if (Silian_content) {
      if (typeof Silian_content == 'string') {
        Silian_res._apicache.content = (Silian_res._apicache.content || '') + Silian_content
      } else if (Buffer.isBuffer(Silian_content)) {
        var Silian_oldContent = Silian_res._apicache.content

        if (typeof Silian_oldContent === 'string') {
          Silian_oldContent = !Buffer.from
            ? new Buffer(Silian_oldContent)
            : Buffer.from(Silian_oldContent)
        }

        if (!Silian_oldContent) {
          Silian_oldContent = !Buffer.alloc ? new Buffer(0) : Buffer.alloc(0)
        }

        Silian_res._apicache.content = Buffer.concat(
          [Silian_oldContent, Silian_content],
          Silian_oldContent.length + Silian_content.length,
        )
      } else {
        Silian_res._apicache.content = Silian_content
      }
    }
  }

  function Silian_makeResponseCacheable(
    Silian_req,
    Silian_res,
    Silian_next,
    Silian_key,
    Silian_duration,
    Silian_strDuration,
    Silian_toggle,
  ) {
    // monkeypatch res.end to create cache object
    Silian_res._apicache = {
      write: Silian_res.write,
      writeHead: Silian_res.writeHead,
      end: Silian_res.end,
      cacheable: true,
      content: undefined,
    }

    // append header overwrites if applicable
    Object.keys(Silian_globalOptions.headers).forEach(function (Silian_name) {
      Silian_res.setHeader(Silian_name, Silian_globalOptions.headers[Silian_name])
    })

    Silian_res.writeHead = function () {
      // add cache control headers
      if (!Silian_globalOptions.headers['cache-control']) {
        if (Silian_shouldCacheResponse(Silian_req, Silian_res, Silian_toggle)) {
          Silian_res.setHeader(
            'cache-control',
            'max-age=' + (Silian_duration / 1000).toFixed(0),
          )
        } else {
          Silian_res.setHeader('cache-control', 'no-cache, no-store, must-revalidate')
        }
      }

      Silian_res._apicache.headers = Object.assign({}, Silian_getSafeHeaders(Silian_res))
      return Silian_res._apicache.writeHead.apply(this, arguments)
    }

    // patch res.write
    Silian_res.write = function (Silian_content) {
      Silian_accumulateContent(Silian_res, Silian_content)
      return Silian_res._apicache.write.apply(this, arguments)
    }

    // patch res.end
    Silian_res.end = function (Silian_content, Silian_encoding) {
      if (Silian_shouldCacheResponse(Silian_req, Silian_res, Silian_toggle)) {
        Silian_accumulateContent(Silian_res, Silian_content)

        if (Silian_res._apicache.cacheable && Silian_res._apicache.content) {
          Silian_addIndexEntries(Silian_key, Silian_req)
          var Silian_headers = Silian_res._apicache.headers || Silian_getSafeHeaders(Silian_res)
          var Silian_cacheObject = Silian_createCacheObject(
            Silian_res.statusCode,
            Silian_headers,
            Silian_res._apicache.content,
            Silian_encoding,
          )
          Silian_cacheResponse(Silian_key, Silian_cacheObject, Silian_duration)

          // display log entry
          var Silian_elapsed = new Date() - Silian_req.apicacheTimer
          Silian_debug(
            'adding cache entry for "' + Silian_key + '" @ ' + Silian_strDuration,
            Silian_logDuration(Silian_elapsed),
          )
          Silian_debug('_apicache.headers: ', Silian_res._apicache.headers)
          Silian_debug('res.getHeaders(): ', Silian_getSafeHeaders(Silian_res))
          Silian_debug('cacheObject: ', Silian_cacheObject)
        }
      }

      return Silian_res._apicache.end.apply(this, arguments)
    }

    Silian_next()
  }

  function Silian_sendCachedResponse(
    Silian_request,
    Silian_response,
    Silian_cacheObject,
    Silian_toggle,
    Silian_next,
    Silian_duration,
  ) {
    if (Silian_toggle && !Silian_toggle(Silian_request, Silian_response)) {
      return Silian_next()
    }

    var Silian_headers = Silian_getSafeHeaders(Silian_response)

    Object.assign(
      Silian_headers,
      Silian_filterBlacklistedHeaders(Silian_cacheObject.headers || {}),
      {
        // set properly-decremented max-age header.  This ensures that max-age is in sync with the cache expiration.
        'cache-control':
          'max-age=' +
          Math.max(
            0,
            (
              Silian_duration / 1000 -
              (new Date().getTime() / 1000 - Silian_cacheObject.timestamp)
            ).toFixed(0),
          ),
      },
    )

    // only embed apicache headers when not in production environment

    // unstringify buffers
    var Silian_data = Silian_cacheObject.data
    if (Silian_data && Silian_data.type === 'Buffer') {
      Silian_data =
        typeof Silian_data.data === 'number'
          ? new Buffer.alloc(Silian_data.data)
          : new Buffer.from(Silian_data.data)
    }

    // test Etag against If-None-Match for 304
    var Silian_cachedEtag = Silian_cacheObject.headers.etag
    var Silian_requestEtag = Silian_request.headers['if-none-match']

    if (Silian_requestEtag && Silian_cachedEtag === Silian_requestEtag) {
      Silian_response.writeHead(304, Silian_headers)
      return Silian_response.end()
    }

    Silian_response.writeHead(Silian_cacheObject.status || 200, Silian_headers)

    return Silian_response.end(Silian_data, Silian_cacheObject.encoding)
  }

  function Silian_syncOptions() {
    for (var Silian_i in Silian_middlewareOptions) {
      Object.assign(
        Silian_middlewareOptions[Silian_i].options,
        Silian_globalOptions,
        Silian_middlewareOptions[Silian_i].localOptions,
      )
    }
  }

  this.clear = function (Silian_target, Silian_isAutomatic) {
    var Silian_group = Silian_index.groups[Silian_target]
    var Silian_redis = Silian_globalOptions.redisClient

    if (Silian_group) {
      Silian_debug('clearing group "' + Silian_target + '"')

      Silian_group.forEach(function (Silian_key) {
        Silian_debug('clearing cached entry for "' + Silian_key + '"')
        clearTimeout(Silian_timers[Silian_key])
        delete Silian_timers[Silian_key]
        if (!Silian_globalOptions.redisClient) {
          Silian_memCache.delete(Silian_key)
        } else {
          try {
            Silian_redis.del(Silian_key)
          } catch (Silian_err) {
            console.log('[apicache] error in redis.del("' + Silian_key + '")')
          }
        }
        Silian_index.all = Silian_index.all.filter(Silian_doesntMatch(Silian_key))
      })

      delete Silian_index.groups[Silian_target]
    } else if (Silian_target) {
      Silian_debug(
        'clearing ' +
          (Silian_isAutomatic ? 'expired' : 'cached') +
          ' entry for "' +
          Silian_target +
          '"',
      )
      clearTimeout(Silian_timers[Silian_target])
      delete Silian_timers[Silian_target]
      // clear actual cached entry
      if (!Silian_redis) {
        Silian_memCache.delete(Silian_target)
      } else {
        try {
          Silian_redis.del(Silian_target)
        } catch (Silian_err) {
          console.log('[apicache] error in redis.del("' + Silian_target + '")')
        }
      }

      // remove from global index
      Silian_index.all = Silian_index.all.filter(Silian_doesntMatch(Silian_target))

      // remove target from each group that it may exist in
      Object.keys(Silian_index.groups).forEach(function (Silian_groupName) {
        Silian_index.groups[Silian_groupName] = Silian_index.groups[Silian_groupName].filter(
          Silian_doesntMatch(Silian_target),
        )

        // delete group if now empty
        if (!Silian_index.groups[Silian_groupName].length) {
          delete Silian_index.groups[Silian_groupName]
        }
      })
    } else {
      Silian_debug('clearing entire index')

      if (!Silian_redis) {
        Silian_memCache.clear()
      } else {
        // clear redis keys one by one from internal index to prevent clearing non-apicache entries
        Silian_index.all.forEach(function (Silian_key) {
          clearTimeout(Silian_timers[Silian_key])
          delete Silian_timers[Silian_key]
          try {
            Silian_redis.del(Silian_key)
          } catch (Silian_err) {
            console.log('[apicache] error in redis.del("' + Silian_key + '")')
          }
        })
      }
      this.resetIndex()
    }

    return this.getIndex()
  }

  function Silian_parseDuration(Silian_duration, Silian_defaultDuration) {
    if (typeof Silian_duration === 'number') return Silian_duration

    if (typeof Silian_duration === 'string') {
      var Silian_split = Silian_duration.match(/^([\d\.,]+)\s?(\w+)$/)

      if (Silian_split.length === 3) {
        var Silian_len = parseFloat(Silian_split[1])
        var Silian_unit = Silian_split[2].replace(/s$/i, '').toLowerCase()
        if (Silian_unit === 'm') {
          Silian_unit = 'ms'
        }

        return (Silian_len || 1) * (Silian_t[Silian_unit] || 0)
      }
    }

    return Silian_defaultDuration
  }

  this.getDuration = function (Silian_duration) {
    return Silian_parseDuration(Silian_duration, Silian_globalOptions.defaultDuration)
  }

  /**
   * Return cache performance statistics (hit rate).  Suitable for putting into a route:
   * <code>
   * app.get('/api/cache/performance', (req, res) => {
   *    res.json(apicache.getPerformance())
   * })
   * </code>
   */
  this.getPerformance = function () {
    return Silian_performanceArray.map(function (Silian_p) {
      return Silian_p.report()
    })
  }

  this.getIndex = function (Silian_group) {
    if (Silian_group) {
      return Silian_index.groups[Silian_group]
    } else {
      return Silian_index
    }
  }

  this.middleware = function cache(
    Silian_strDuration,
    Silian_middlewareToggle,
    Silian_localOptions,
  ) {
    var Silian_duration = Silian_instance.getDuration(Silian_strDuration)
    var Silian_opt = {}

    Silian_middlewareOptions.push({
      options: Silian_opt,
    })

    var Silian_options = function (Silian_localOptions) {
      if (Silian_localOptions) {
        Silian_middlewareOptions.find(function (Silian_middleware) {
          return Silian_middleware.options === Silian_opt
        }).localOptions = Silian_localOptions
      }

      Silian_syncOptions()

      return Silian_opt
    }

    Silian_options(Silian_localOptions)

    /**
     * A Function for non tracking performance
     */
    function Silian_NOOPCachePerformance() {
      this.report = this.hit = this.miss = function () {} // noop;
    }

    /**
     * A function for tracking and reporting hit rate.  These statistics are returned by the getPerformance() call above.
     */
    function Silian_CachePerformance() {
      /**
       * Tracks the hit rate for the last 100 requests.
       * If there have been fewer than 100 requests, the hit rate just considers the requests that have happened.
       */
      this.hitsLast100 = new Uint8Array(100 / 4) // each hit is 2 bits

      /**
       * Tracks the hit rate for the last 1000 requests.
       * If there have been fewer than 1000 requests, the hit rate just considers the requests that have happened.
       */
      this.hitsLast1000 = new Uint8Array(1000 / 4) // each hit is 2 bits

      /**
       * Tracks the hit rate for the last 10000 requests.
       * If there have been fewer than 10000 requests, the hit rate just considers the requests that have happened.
       */
      this.hitsLast10000 = new Uint8Array(10000 / 4) // each hit is 2 bits

      /**
       * Tracks the hit rate for the last 100000 requests.
       * If there have been fewer than 100000 requests, the hit rate just considers the requests that have happened.
       */
      this.hitsLast100000 = new Uint8Array(100000 / 4) // each hit is 2 bits

      /**
       * The number of calls that have passed through the middleware since the server started.
       */
      this.callCount = 0

      /**
       * The total number of hits since the server started
       */
      this.hitCount = 0

      /**
       * The key from the last cache hit.  This is useful in identifying which route these statistics apply to.
       */
      this.lastCacheHit = null

      /**
       * The key from the last cache miss.  This is useful in identifying which route these statistics apply to.
       */
      this.lastCacheMiss = null

      /**
       * Return performance statistics
       */
      this.report = function () {
        return {
          lastCacheHit: this.lastCacheHit,
          lastCacheMiss: this.lastCacheMiss,
          callCount: this.callCount,
          hitCount: this.hitCount,
          missCount: this.callCount - this.hitCount,
          hitRate: this.callCount == 0 ? null : this.hitCount / this.callCount,
          hitRateLast100: this.hitRate(this.hitsLast100),
          hitRateLast1000: this.hitRate(this.hitsLast1000),
          hitRateLast10000: this.hitRate(this.hitsLast10000),
          hitRateLast100000: this.hitRate(this.hitsLast100000),
        }
      }

      /**
       * Computes a cache hit rate from an array of hits and misses.
       * @param {Uint8Array} array An array representing hits and misses.
       * @returns a number between 0 and 1, or null if the array has no hits or misses
       */
      this.hitRate = function (Silian_array) {
        var Silian_hits = 0
        var Silian_misses = 0
        for (var Silian_i = 0; Silian_i < Silian_array.length; Silian_i++) {
          var Silian_n8 = Silian_array[Silian_i]
          for (j = 0; j < 4; j++) {
            switch (Silian_n8 & 3) {
              case 1:
                Silian_hits++
                break
              case 2:
                Silian_misses++
                break
            }
            Silian_n8 >>= 2
          }
        }
        var Silian_total = Silian_hits + Silian_misses
        if (Silian_total == 0) return null
        return Silian_hits / Silian_total
      }

      /**
       * Record a hit or miss in the given array.  It will be recorded at a position determined
       * by the current value of the callCount variable.
       * @param {Uint8Array} array An array representing hits and misses.
       * @param {boolean} hit true for a hit, false for a miss
       * Each element in the array is 8 bits, and encodes 4 hit/miss records.
       * Each hit or miss is encoded as to bits as follows:
       * 00 means no hit or miss has been recorded in these bits
       * 01 encodes a hit
       * 10 encodes a miss
       */
      this.recordHitInArray = function (Silian_array, Silian_hit) {
        var Silian_arrayIndex = ~~(this.callCount / 4) % Silian_array.length
        var Silian_bitOffset = (this.callCount % 4) * 2 // 2 bits per record, 4 records per uint8 array element
        var Silian_clearMask = ~(3 << Silian_bitOffset)
        var Silian_record = (Silian_hit ? 1 : 2) << Silian_bitOffset
        Silian_array[Silian_arrayIndex] = (Silian_array[Silian_arrayIndex] & Silian_clearMask) | Silian_record
      }

      /**
       * Records the hit or miss in the tracking arrays and increments the call count.
       * @param {boolean} hit true records a hit, false records a miss
       */
      this.recordHit = function (Silian_hit) {
        this.recordHitInArray(this.hitsLast100, Silian_hit)
        this.recordHitInArray(this.hitsLast1000, Silian_hit)
        this.recordHitInArray(this.hitsLast10000, Silian_hit)
        this.recordHitInArray(this.hitsLast100000, Silian_hit)
        if (Silian_hit) this.hitCount++
        this.callCount++
      }

      /**
       * Records a hit event, setting lastCacheMiss to the given key
       * @param {string} key The key that had the cache hit
       */
      this.hit = function (Silian_key) {
        this.recordHit(true)
        this.lastCacheHit = Silian_key
      }

      /**
       * Records a miss event, setting lastCacheMiss to the given key
       * @param {string} key The key that had the cache miss
       */
      this.miss = function (Silian_key) {
        this.recordHit(false)
        this.lastCacheMiss = Silian_key
      }
    }

    var Silian_perf = Silian_globalOptions.trackPerformance
      ? new Silian_CachePerformance()
      : new Silian_NOOPCachePerformance()

    Silian_performanceArray.push(Silian_perf)

    var Silian_cache = function (Silian_req, Silian_res, Silian_next) {
      function Silian_bypass() {
        Silian_debug('bypass detected, skipping cache.')
        return Silian_next()
      }

      // initial bypass chances
      if (!Silian_opt.enabled) return Silian_bypass()
      if (
        Silian_req.headers['x-apicache-bypass'] ||
        Silian_req.headers['x-apicache-force-fetch']
      )
        return Silian_bypass()

      // REMOVED IN 0.11.1 TO CORRECT MIDDLEWARE TOGGLE EXECUTE ORDER
      // if (typeof middlewareToggle === 'function') {
      //   if (!middlewareToggle(req, res)) return bypass()
      // } else if (middlewareToggle !== undefined && !middlewareToggle) {
      //   return bypass()
      // }

      // embed timer
      Silian_req.apicacheTimer = new Date()

      // In Express 4.x the url is ambigious based on where a router is mounted.  originalUrl will give the full Url
      var Silian_key = Silian_req.hostname + (Silian_req.originalUrl || Silian_req.url)
      // Remove querystring from key if jsonp option is enabled
      if (Silian_opt.jsonp) {
        Silian_key = Silian_url.parse(Silian_key).pathname
      }

      // add appendKey (either custom function or response path)
      if (typeof Silian_opt.appendKey === 'function') {
        Silian_key += '$$appendKey=' + Silian_opt.appendKey(Silian_req, Silian_res)
      } else if (Silian_opt.appendKey.length > 0) {
        var Silian_appendKey = Silian_req

        for (var Silian_i = 0; Silian_i < Silian_opt.appendKey.length; Silian_i++) {
          Silian_appendKey = Silian_appendKey[Silian_opt.appendKey[Silian_i]]
        }
        Silian_key += '$$appendKey=' + Silian_appendKey
      }

      // attempt cache hit
      var Silian_redis = Silian_opt.redisClient
      var Silian_cached = !Silian_redis ? Silian_memCache.getValue(Silian_key) : null

      // send if cache hit from memory-cache
      if (Silian_cached) {
        var Silian_elapsed = new Date() - Silian_req.apicacheTimer
        Silian_debug(
          'sending cached (memory-cache) version of',
          Silian_key,
          Silian_logDuration(Silian_elapsed),
        )

        Silian_perf.hit(Silian_key)
        return Silian_sendCachedResponse(
          Silian_req,
          Silian_res,
          Silian_cached,
          Silian_middlewareToggle,
          Silian_next,
          Silian_duration,
        )
      }

      // send if cache hit from redis
      if (Silian_redis && Silian_redis.connected) {
        try {
          Silian_redis.hgetall(Silian_key, function (Silian_err, Silian_obj) {
            if (!Silian_err && Silian_obj && Silian_obj.response) {
              var Silian_elapsed = new Date() - Silian_req.apicacheTimer
              Silian_debug(
                'sending cached (redis) version of',
                Silian_key,
                Silian_logDuration(Silian_elapsed),
              )

              Silian_perf.hit(Silian_key)
              return Silian_sendCachedResponse(
                Silian_req,
                Silian_res,
                JSON.parse(Silian_obj.response),
                Silian_middlewareToggle,
                Silian_next,
                Silian_duration,
              )
            } else {
              Silian_perf.miss(Silian_key)
              return Silian_makeResponseCacheable(
                Silian_req,
                Silian_res,
                Silian_next,
                Silian_key,
                Silian_duration,
                Silian_strDuration,
                Silian_middlewareToggle,
              )
            }
          })
        } catch (Silian_err) {
          // bypass redis on error
          Silian_perf.miss(Silian_key)
          return Silian_makeResponseCacheable(
            Silian_req,
            Silian_res,
            Silian_next,
            Silian_key,
            Silian_duration,
            Silian_strDuration,
            Silian_middlewareToggle,
          )
        }
      } else {
        Silian_perf.miss(Silian_key)
        return Silian_makeResponseCacheable(
          Silian_req,
          Silian_res,
          Silian_next,
          Silian_key,
          Silian_duration,
          Silian_strDuration,
          Silian_middlewareToggle,
        )
      }
    }

    Silian_cache.options = Silian_options

    return Silian_cache
  }

  this.options = function (Silian_options) {
    if (Silian_options) {
      Object.assign(Silian_globalOptions, Silian_options)
      Silian_syncOptions()

      if ('defaultDuration' in Silian_options) {
        // Convert the default duration to a number in milliseconds (if needed)
        Silian_globalOptions.defaultDuration = Silian_parseDuration(
          Silian_globalOptions.defaultDuration,
          3600000,
        )
      }

      if (Silian_globalOptions.trackPerformance) {
        Silian_debug(
          'WARNING: using trackPerformance flag can cause high memory usage!',
        )
      }

      return this
    } else {
      return Silian_globalOptions
    }
  }

  this.resetIndex = function () {
    Silian_index = {
      all: [],
      groups: {},
    }
  }

  this.newInstance = function (Silian_config) {
    var Silian_instance = new Silian_ApiCache()

    if (Silian_config) {
      Silian_instance.options(Silian_config)
    }

    return Silian_instance
  }

  this.clone = function () {
    return this.newInstance(this.options())
  }

  // initialize index
  this.resetIndex()
}

module.exports = new Silian_ApiCache()
