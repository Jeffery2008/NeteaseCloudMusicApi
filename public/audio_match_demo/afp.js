// https://fn.music.163.com/g/chrome-extension-home-page-beta/
let Silian_AudioFingerprintRuntime = (() => {
  var Silian_n, Silian_o = void 0 !== Silian_o ? Silian_o : {},Silian_i = {};
  for (Silian_n in Silian_o)
      Silian_o.hasOwnProperty(Silian_n) && (Silian_i[Silian_n] = Silian_o[Silian_n]);
  var Silian_read_, Silian_readAsync, Silian_readBinary, Silian_c, Silian_f, Silian_l = [],
  Silian_p = "./this.program",
  Silian_ENVIRONMENT_IS_WEB = "object" == typeof window,
  Silian_ENVIRONMENT_IS_WORKER = "function" == typeof importScripts,
  Silian_ENVIRONMENT_IS_NODE = "object" == typeof process && "object" == typeof process.versions && "string" == typeof process.versions.node,
  Silian_m = "";
  Silian_ENVIRONMENT_IS_NODE ? (
      Silian_m = Silian_ENVIRONMENT_IS_WORKER ? path.dirname(Silian_m) + "/" : "//",
      Silian_read_ = function shell_read(Silian_t, Silian_e) {
          return Silian_c || (Silian_c = fs),
              Silian_f || (Silian_f = path),
              Silian_t = Silian_f.normalize(Silian_t),
              Silian_c.readFileSync(Silian_t, Silian_e ? null : "utf8")
      },
      Silian_readBinary = function(Silian_t) {
          var Silian_e = Silian_read_(Silian_t, !0);
          return Silian_e.buffer || (Silian_e = new Uint8Array(Silian_e)),
              Silian_T(Silian_e.buffer),
              Silian_e
          }
          ,
          u = function (Silian_t, Silian_e, Silian_n) {
              Silian_c || (Silian_c = r(194)),
                  Silian_f || (Silian_f = r(997)),
              Silian_t = Silian_f.normalize(Silian_t),
              Silian_c.readFile(Silian_t, (function(Silian_t, Silian_r) {
                  Silian_t ? Silian_n(Silian_t) : Silian_e(Silian_r.buffer)
              }))
      },
      process.argv.length > 1 && (Silian_p = process.argv[1].replace(/\\/g, "/")),
      Silian_l = process.argv.slice(2),
      process.on("uncaughtException", (function(Silian_t) {
          if (!(Silian_t instanceof Silian_ExitStatus))
              throw Silian_t
      })),
      process.on("unhandledRejection", (function(Silian_t) {
          throw Silian_t
      })),
      function logExceptionOnExit(Silian_t, Silian_e) {
          if (Silian__)
              throw process.exitCode = Silian_t,
                  Silian_e;
          var Silian_r;
          (Silian_r = Silian_e) instanceof Silian_ExitStatus || Silian_g("exiting due to exception: " + Silian_r),
              process.exit(Silian_t)
      },
      Silian_o.inspect = function() {
          return "[Emscripten Module object]"
      }
  ) : (Silian_ENVIRONMENT_IS_WEB || Silian_ENVIRONMENT_IS_WORKER) && (Silian_ENVIRONMENT_IS_WORKER ? Silian_m = self.location.href : "undefined" != typeof document && document.currentScript && (Silian_m = document.currentScript.src),
  Silian_m = 0 !== Silian_m.indexOf("blob:") ? Silian_m.substr(0, Silian_m.replace(/[?#].*/, "").lastIndexOf("/") + 1) : "",
  Silian_read_ = function(Silian_t) {
      var Silian_e = new XMLHttpRequest;
      return Silian_e.open("GET", Silian_t, !1),
          Silian_e.send(null),
          Silian_e.responseText
  },
  Silian_ENVIRONMENT_IS_WORKER && (Silian_readBinary = function(Silian_t) {
      var Silian_e = new XMLHttpRequest;
      return Silian_e.open("GET", Silian_t, !1),
          Silian_e.responseType = "arraybuffer",
          Silian_e.send(null),
          new Uint8Array(Silian_e.response)
  }),
  Silian_readAsync = function(Silian_t, Silian_e, Silian_r) {
      var Silian_n = new XMLHttpRequest;
      Silian_n.open("GET", Silian_t, !0),
          Silian_n.responseType = "arraybuffer",
          Silian_n.onload = function() {
              200 == Silian_n.status || 0 == Silian_n.status && Silian_n.response ? Silian_e(Silian_n.response) : Silian_r()
          },
          Silian_n.onerror = Silian_r,
          Silian_n.send(null)
  }
  );
  var Silian_v = Silian_o.print || console.log.bind(console),
      Silian_g = Silian_o.printErr || console.warn.bind(console);
  for (Silian_n in Silian_i)
      Silian_i.hasOwnProperty(Silian_n) && (Silian_o[Silian_n] = Silian_i[Silian_n]);
  Silian_i = null,
      Silian_o.arguments && (Silian_l = Silian_o.arguments),
      Silian_o.thisProgram && (Silian_p = Silian_o.thisProgram),
      Silian_o.quit && Silian_o.quit;
  var Silian_w;
  Silian_o.wasmBinary && (Silian_w = Silian_o.wasmBinary);
  var Silian_b, Silian__ = Silian_o.noExitRuntime || !0;
  "object" != typeof WebAssembly && Silian_abort("no native wasm support detected");
  var Silian_C = !1;

  function Silian_T(Silian_t, Silian_e) {
      Silian_t || Silian_abort("Assertion failed: " + Silian_e)
  }
  var Silian_UTF8Decoder = "undefined" != typeof TextDecoder ? new TextDecoder("utf8") : void 0;

  function Silian_UTF8ArrayToString(Silian_heap, Silian_idx, Silian_maxBytesToRead) {
      var Silian_endIdx = Silian_idx + Silian_maxBytesToRead;
      var Silian_endPtr = Silian_idx;
      while (Silian_heap[Silian_endPtr] && !(Silian_endPtr >= Silian_endIdx)) ++Silian_endPtr;
      if (Silian_endPtr - Silian_idx > 16 && Silian_heap.subarray && Silian_UTF8Decoder) {
          return Silian_UTF8Decoder.decode(Silian_heap.subarray(Silian_idx, Silian_endPtr))
      } else {
          var Silian_str = "";
          while (Silian_idx < Silian_endPtr) {
              var Silian_u0 = Silian_heap[Silian_idx++];
              if (!(Silian_u0 & 128)) {
                  Silian_str += String.fromCharCode(Silian_u0);
                  continue
              }
              var Silian_u1 = Silian_heap[Silian_idx++] & 63;
              if ((Silian_u0 & 224) == 192) {
                  Silian_str += String.fromCharCode((Silian_u0 & 31) << 6 | Silian_u1);
                  continue
              }
              var Silian_u2 = Silian_heap[Silian_idx++] & 63;
              if ((Silian_u0 & 240) == 224) {
                  Silian_u0 = (Silian_u0 & 15) << 12 | Silian_u1 << 6 | Silian_u2
              } else {
                  Silian_u0 = (Silian_u0 & 7) << 18 | Silian_u1 << 12 | Silian_u2 << 6 | Silian_heap[Silian_idx++] & 63
              }
              if (Silian_u0 < 65536) {
                  Silian_str += String.fromCharCode(Silian_u0)
              } else {
                  var Silian_ch = Silian_u0 - 65536;
                  Silian_str += String.fromCharCode(55296 | Silian_ch >> 10, 56320 | Silian_ch & 1023)
              }
          }
      }
      return Silian_str
  }

  function Silian_UTF8ToString(Silian_ptr, Silian_maxBytesToRead) {
      return Silian_ptr ? Silian_UTF8ArrayToString(HEAPU8, Silian_ptr, Silian_maxBytesToRead) : ""
  }
  function Silian_UTF8ToString(Silian_t, Silian_e) {
      return Silian_t ? Silian_UTF8ArrayToString(Silian_O, Silian_t, Silian_e) : ""
  }


  function Silian_stringToUTF8Array(Silian_str, Silian_heap, Silian_outIdx, Silian_maxBytesToWrite) {
      if (!(Silian_maxBytesToWrite > 0)) return 0;
      var Silian_startIdx = Silian_outIdx;
      var Silian_endIdx = Silian_outIdx + Silian_maxBytesToWrite - 1;
      for (var Silian_i = 0; Silian_i < Silian_str.length; ++Silian_i) {
          var Silian_u = Silian_str.charCodeAt(Silian_i);
          if (Silian_u >= 55296 && Silian_u <= 57343) {
              var Silian_u1 = Silian_str.charCodeAt(++Silian_i);
              Silian_u = 65536 + ((Silian_u & 1023) << 10) | Silian_u1 & 1023
          }
          if (Silian_u <= 127) {
              if (Silian_outIdx >= Silian_endIdx) break;
              Silian_heap[Silian_outIdx++] = Silian_u
          } else if (Silian_u <= 2047) {
              if (Silian_outIdx + 1 >= Silian_endIdx) break;
              Silian_heap[Silian_outIdx++] = 192 | Silian_u >> 6;
              Silian_heap[Silian_outIdx++] = 128 | Silian_u & 63
          } else if (Silian_u <= 65535) {
              if (Silian_outIdx + 2 >= Silian_endIdx) break;
              Silian_heap[Silian_outIdx++] = 224 | Silian_u >> 12;
              Silian_heap[Silian_outIdx++] = 128 | Silian_u >> 6 & 63;
              Silian_heap[Silian_outIdx++] = 128 | Silian_u & 63
          } else {
              if (Silian_outIdx + 3 >= Silian_endIdx) break;
              Silian_heap[Silian_outIdx++] = 240 | Silian_u >> 18;
              Silian_heap[Silian_outIdx++] = 128 | Silian_u >> 12 & 63;
              Silian_heap[Silian_outIdx++] = 128 | Silian_u >> 6 & 63;
              Silian_heap[Silian_outIdx++] = 128 | Silian_u & 63
          }
      }
      Silian_heap[Silian_outIdx] = 0;
      return Silian_outIdx - Silian_startIdx
  }


  function Silian_UTF8CharCount(Silian_t) {
      for (var Silian_e = 0, Silian_r = 0; Silian_r < Silian_t.length; ++Silian_r) {
          var Silian_n = Silian_t.charCodeAt(Silian_r);
          Silian_n >= 55296 && Silian_n <= 57343 && (Silian_n = 65536 + ((1023 & Silian_n) << 10) | 1023 & Silian_t.charCodeAt(++Silian_r)),
              Silian_n <= 127 ? ++Silian_e : Silian_e += Silian_n <= 2047 ? 2 : Silian_n <= 65535 ? 3 : 4
      }
      return Silian_e
  }
  var Silian_E, Silian_S, Silian_O, Silian_k, Silian_W, Silian_j, Silian_R, Silian_M, Silian_I, Silian_UTF16Decoder = "undefined" != typeof TextDecoder ? new TextDecoder("utf-16le") : void 0;

  function Silian_UTF16ArrayToString(Silian_t, Silian_e) {
      for (var Silian_r = Silian_t, Silian_n = Silian_r >> 1, Silian_o = Silian_n + Silian_e / 2; !(Silian_n >= Silian_o) && Silian_W[Silian_n];)
          ++Silian_n;
      if ((Silian_r = Silian_n << 1) - Silian_t > 32 && Silian_UTF16Decoder)
          return Silian_UTF16Decoder.decode(Silian_O.subarray(Silian_t, Silian_r));
      for (var Silian_i = "", Silian_a = 0; !(Silian_a >= Silian_e / 2); ++Silian_a) {
          var Silian_u = Silian_k[Silian_t + 2 * Silian_a >> 1];
          if (0 == Silian_u)
              break;
          Silian_i += String.fromCharCode(Silian_u)
      }
      return Silian_i
  }

  function Silian_H(Silian_t, Silian_e, Silian_r) {
      if (void 0 === Silian_r && (Silian_r = 2147483647),
          Silian_r < 2)
          return 0;
      for (var Silian_n = Silian_e, Silian_o = (Silian_r -= 2) < 2 * Silian_t.length ? Silian_r / 2 : Silian_t.length, Silian_i = 0; Silian_i < Silian_o; ++Silian_i) {
          var Silian_a = Silian_t.charCodeAt(Silian_i);
          Silian_k[Silian_e >> 1] = Silian_a,
              Silian_e += 2
      }
      return Silian_k[Silian_e >> 1] = 0,
          Silian_e - Silian_n
  }

  function Silian_Y(Silian_t) {
      return 2 * Silian_t.length
  }

  function Silian_V(Silian_t, Silian_e) {
      for (var Silian_r = 0, Silian_n = ""; !(Silian_r >= Silian_e / 4);) {
          var Silian_o = Silian_j[Silian_t + 4 * Silian_r >> 2];
          if (0 == Silian_o)
              break;
          if (++Silian_r,
              Silian_o >= 65536) {
              var Silian_i = Silian_o - 65536;
              Silian_n += String.fromCharCode(55296 | Silian_i >> 10, 56320 | 1023 & Silian_i)
          } else
              Silian_n += String.fromCharCode(Silian_o)
      }
      return Silian_n
  }

  function Silian_z(Silian_t, Silian_e, Silian_r) {
      if (void 0 === Silian_r && (Silian_r = 2147483647),
          Silian_r < 4)
          return 0;
      for (var Silian_n = Silian_e, Silian_o = Silian_n + Silian_r - 4, Silian_i = 0; Silian_i < Silian_t.length; ++Silian_i) {
          var Silian_a = Silian_t.charCodeAt(Silian_i);
          if (Silian_a >= 55296 && Silian_a <= 57343)
              Silian_a = 65536 + ((1023 & Silian_a) << 10) | 1023 & Silian_t.charCodeAt(++Silian_i);
          if (Silian_j[Silian_e >> 2] = Silian_a,
              (Silian_e += 4) + 4 > Silian_o)
              break
      }
      return Silian_j[Silian_e >> 2] = 0,
          Silian_e - Silian_n
  }

  function Silian_B(Silian_t) {
      for (var Silian_e = 0, Silian_r = 0; Silian_r < Silian_t.length; ++Silian_r) {
          var Silian_n = Silian_t.charCodeAt(Silian_r);
          Silian_n >= 55296 && Silian_n <= 57343 && ++Silian_r,
              Silian_e += 4
      }
      return Silian_e
  }
  Silian_o.INITIAL_MEMORY;
  var Silian_L, Silian_G = [],
      Silian_N = [],
      Silian_q = [];
  var Silian_J = 0,
      Silian_X = null,
      Silian_Z = null;

  function Silian_abort(Silian_what) {
      throw Silian_o.onAbort && Silian_o.onAbort(Silian_what),
          Silian_g(Silian_what = "Aborted(" + Silian_what + ")"),
          Silian_C = !0,
          1,
          Silian_what += ". Build with -s ASSERTIONS=1 for more info.",
          new WebAssembly.RuntimeError(Silian_what)
  }
  Silian_o.preloadedImages = {},
      Silian_o.preloadedAudios = {};
  var Silian_Q;

  function Silian_isDataURI(Silian_t) {
      return Silian_t.startsWith("data:application/octet-stream;base64,")
  }

  function Silian_isFileURI(Silian_t) {
      return Silian_t.startsWith("file://")
  }

  function Silian_getBinary(Silian_file) {
      try {
          if (Silian_file == Silian_Q && Silian_w)
              return new Uint8Array(Silian_w);
          if (Silian_readBinary)
              return Silian_readBinary(Silian_file);
          throw "both async and sync fetching of the wasm failed"
      } catch (Silian_t) {
          Silian_abort(Silian_t)
      }
  }

  function Silian_callRuntimeCallbacks(Silian_cb) {
      for (; Silian_cb.length > 0;) {
          var Silian_func = Silian_cb.shift();
          if ("function" != typeof Silian_func) {
              var Silian_r = Silian_func.func;
              "number" == typeof Silian_r ? void 0 === Silian_func.arg ? Silian_it(Silian_r)() : Silian_it(Silian_r)(Silian_func.arg) : Silian_r(void 0 === Silian_func.arg ? null : Silian_func.arg)
          } else
              Silian_func(Silian_o)
      }
  }
  var Silian_wasmBinaryFile = "afp.wasm";
  Silian_isDataURI(Silian_wasmBinaryFile) || (Silian_Q = function(Silian_t) {
      return Silian_wasmBinaryFile
  }(Silian_Q));
  var Silian_ot = [];

  function Silian_it(Silian_t) {
      var Silian_e = Silian_ot[Silian_t];
      return Silian_e || (Silian_t >= Silian_ot.length && (Silian_ot.length = Silian_t + 1),
          Silian_ot[Silian_t] = Silian_e = Silian_L.get(Silian_t)),
          Silian_e
  }

  function Silian_ExceptionInfo(Silian_excPtr) {
      this.excPtr = Silian_excPtr,
          this.ptr = Silian_excPtr - 16,
          this.set_type = function(Silian_t) {
              Silian_j[this.ptr + 4 >> 2] = Silian_t
          },
          this.get_type = function() {
              return Silian_j[this.ptr + 4 >> 2]
          },
          this.set_destructor = function(Silian_t) {
              Silian_j[this.ptr + 8 >> 2] = Silian_t
          },
          this.get_destructor = function() {
              return Silian_j[this.ptr + 8 >> 2]
          },
          this.set_refcount = function(Silian_t) {
              Silian_j[this.ptr >> 2] = Silian_t
          },
          this.set_caught = function(Silian_t) {
              Silian_t = Silian_t ? 1 : 0,
                  Silian_S[this.ptr + 12 >> 0] = Silian_t
          },
          this.get_caught = function() {
              return 0 != Silian_S[this.ptr + 12 >> 0]
          },
          this.set_rethrown = function(Silian_t) {
              Silian_t = Silian_t ? 1 : 0,
                  Silian_S[this.ptr + 13 >> 0] = Silian_t
          },
          this.get_rethrown = function() {
              return 0 != Silian_S[this.ptr + 13 >> 0]
          },
          this.init = function(Silian_t, Silian_e) {
              this.set_type(Silian_t),
                  this.set_destructor(Silian_e),
                  this.set_refcount(0),
                  this.set_caught(!1),
                  this.set_rethrown(!1)
          },
          this.add_ref = function() {
              var Silian_t = Silian_j[this.ptr >> 2];
              Silian_j[this.ptr >> 2] = Silian_t + 1
          },
          this.release_ref = function() {
              var Silian_t = Silian_j[this.ptr >> 2];
              return Silian_j[this.ptr >> 2] = Silian_t - 1,
                  1 === Silian_t
          }
  }

  function Silian_ut(Silian_t) {
      switch (Silian_t) {
          case 1:
              return 0;
          case 2:
              return 1;
          case 4:
              return 2;
          case 8:
              return 3;
          default:
              throw new TypeError("Unknown type size: " + Silian_t)
      }
  }
  var Silian_st = void 0;

  function Silian_ct(Silian_t) {
      for (var Silian_e = "", Silian_r = Silian_t; Silian_O[Silian_r];)
          Silian_e += Silian_st[Silian_O[Silian_r++]];
      return Silian_e
  }
  var Silian_ft = {},
      Silian_lt = {},
      Silian_pt = {};

  function Silian_dt(Silian_t) {
      if (void 0 === Silian_t)
          return "_unknown";
      var Silian_e = (Silian_t = Silian_t.replace(/[^a-zA-Z0-9_]/g, "$")).charCodeAt(0);
      return Silian_e >= 48 && Silian_e <= 57 ? "_" + Silian_t : Silian_t
  }

  function Silian_ht(Silian_t, Silian_e) {
      return Silian_t = Silian_dt(Silian_t),
          new Function("body", "return function " + Silian_t + '() {\n    "use strict";    return body.apply(this, arguments);\n};\n')(Silian_e)
  }

  function Silian_yt(Silian_t, Silian_e) {
      var Silian_r = Silian_ht(Silian_e, (function(Silian_t) {
          this.name = Silian_e,
              this.message = Silian_t;
          var Silian_r = new Error(Silian_t).stack;
          void 0 !== Silian_r && (this.stack = this.toString() + "\n" + Silian_r.replace(/^Error(:[^\n]*)?\n/, ""))
      }));
      return Silian_r.prototype = Object.create(Silian_t.prototype),
          Silian_r.prototype.constructor = Silian_r,
          Silian_r.prototype.toString = function() {
              return void 0 === this.message ? this.name : this.name + ": " + this.message
          },
          Silian_r
  }
  var Silian_mt = void 0;

  function Silian_vt(Silian_t) {
      throw new Silian_mt(Silian_t)
  }
  var Silian_gt = void 0;

  function Silian_wt(Silian_t) {
      throw new Silian_gt(Silian_t)
  }

  function Silian_bt(Silian_t, Silian_e, Silian_r) {
      function Silian_n(Silian_e) {
          var Silian_n = Silian_r(Silian_e);
          Silian_n.length !== Silian_t.length && Silian_wt("Mismatched type converter count");
          for (var Silian_o = 0; Silian_o < Silian_t.length; ++Silian_o)
              Silian__t(Silian_t[Silian_o], Silian_n[Silian_o])
      }
      Silian_t.forEach((function(Silian_t) {
          Silian_pt[Silian_t] = Silian_e
      }));
      var Silian_o = new Array(Silian_e.length),
          Silian_i = [],
          Silian_a = 0;
      Silian_e.forEach((function(Silian_t, Silian_e) {
              Silian_lt.hasOwnProperty(Silian_t) ? Silian_o[Silian_e] = Silian_lt[Silian_t] : (Silian_i.push(Silian_t),
                  Silian_ft.hasOwnProperty(Silian_t) || (Silian_ft[Silian_t] = []),
                  Silian_ft[Silian_t].push((function() {
                      Silian_o[Silian_e] = Silian_lt[Silian_t],
                          ++Silian_a === Silian_i.length && Silian_n(Silian_o)
                  })))
          })),
          0 === Silian_i.length && Silian_n(Silian_o)
  }

  function Silian__t(Silian_t, Silian_e, Silian_r) {
      if (Silian_r = Silian_r || {},
          !("argPackAdvance" in Silian_e))
          throw new TypeError("registerType registeredInstance requires argPackAdvance");
      var Silian_n = Silian_e.name;
      if (Silian_t || Silian_vt('type "' + Silian_n + '" must have a positive integer typeid pointer'),
          Silian_lt.hasOwnProperty(Silian_t)) {
          if (Silian_r.ignoreDuplicateRegistrations)
              return;
          Silian_vt("Cannot register type '" + Silian_n + "' twice")
      }
      if (Silian_lt[Silian_t] = Silian_e,
          delete Silian_pt[Silian_t],
          Silian_ft.hasOwnProperty(Silian_t)) {
          var Silian_o = Silian_ft[Silian_t];
          delete Silian_ft[Silian_t],
              Silian_o.forEach((function(Silian_t) {
                  Silian_t()
              }))
      }
  }

  function Silian_Ct(Silian_t) {
      if (!(this instanceof Silian_Rt))
          return !1;
      if (!(Silian_t instanceof Silian_Rt))
          return !1;
      for (var Silian_e = this.$$.ptrType.registeredClass, Silian_r = this.$$.ptr, Silian_n = Silian_t.$$.ptrType.registeredClass, Silian_o = Silian_t.$$.ptr; Silian_e.baseClass;)
          Silian_r = Silian_e.upcast(Silian_r),
          Silian_e = Silian_e.baseClass;
      for (; Silian_n.baseClass;)
          Silian_o = Silian_n.upcast(Silian_o),
          Silian_n = Silian_n.baseClass;
      return Silian_e === Silian_n && Silian_r === Silian_o
  }

  function Silian_Tt(Silian_t) {
      Silian_vt(Silian_t.$$.ptrType.registeredClass.name + " instance already deleted")
  }
  var Silian_$t = !1;

  function Silian_Pt(Silian_t) {}

  function Silian_At(Silian_t) {
      Silian_t.count.value -= 1,
          0 === Silian_t.count.value && function(Silian_t) {
              Silian_t.smartPtr ? Silian_t.smartPtrType.rawDestructor(Silian_t.smartPtr) : Silian_t.ptrType.registeredClass.rawDestructor(Silian_t.ptr)
          }(Silian_t)
  }

  function Silian_Dt(Silian_t) {
      return "undefined" == typeof FinalizationRegistry ? (Silian_Dt = function(Silian_t) {
              return Silian_t
          },
          Silian_t) : (Silian_$t = new FinalizationRegistry((function(Silian_t) {
              Silian_At(Silian_t.$$)
          })),
          Silian_Dt = function(Silian_t) {
              var Silian_e = {
                  $$: Silian_t.$$
              };
              return Silian_$t.register(Silian_t, Silian_e, Silian_t),
                  Silian_t
          },
          Silian_Pt = function(Silian_t) {
              Silian_$t.unregister(Silian_t)
          },
          Silian_Dt(Silian_t))
  }

  function Silian_Ft() {
      if (this.$$.ptr || Silian_Tt(this),
          this.$$.preservePointerOnDelete)
          return this.$$.count.value += 1,
              this;
      var Silian_t, Silian_e = Silian_Dt(Object.create(Object.getPrototypeOf(this), {
          $$: {
              value: (Silian_t = this.$$, {
                  count: Silian_t.count,
                  deleteScheduled: Silian_t.deleteScheduled,
                  preservePointerOnDelete: Silian_t.preservePointerOnDelete,
                  ptr: Silian_t.ptr,
                  ptrType: Silian_t.ptrType,
                  smartPtr: Silian_t.smartPtr,
                  smartPtrType: Silian_t.smartPtrType
              })
          }
      }));
      return Silian_e.$$.count.value += 1,
          Silian_e.$$.deleteScheduled = !1,
          Silian_e
  }

  function Silian_Et() {
      this.$$.ptr || Silian_Tt(this),
          this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && Silian_vt("Object already scheduled for deletion"),
          Silian_Pt(this),
          Silian_At(this.$$),
          this.$$.preservePointerOnDelete || (this.$$.smartPtr = void 0,
              this.$$.ptr = void 0)
  }

  function Silian_St() {
      return !this.$$.ptr
  }
  var Silian_Ot = void 0,
      Silian_kt = [];

  function Silian_Wt() {
      for (; Silian_kt.length;) {
          var Silian_t = Silian_kt.pop();
          Silian_t.$$.deleteScheduled = !1,
              Silian_t.delete()
      }
  }

  function Silian_jt() {
      return this.$$.ptr || Silian_Tt(this),
          this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && Silian_vt("Object already scheduled for deletion"),
          Silian_kt.push(this),
          1 === Silian_kt.length && Silian_Ot && Silian_Ot(Silian_Wt),
          this.$$.deleteScheduled = !0,
          this
  }

  function Silian_Rt() {}
  var Silian_Mt = {};

  function Silian_It(Silian_t, Silian_e, Silian_r) {
      if (void 0 === Silian_t[Silian_e].overloadTable) {
          var Silian_n = Silian_t[Silian_e];
          Silian_t[Silian_e] = function() {
                  return Silian_t[Silian_e].overloadTable.hasOwnProperty(arguments.length) || Silian_vt("Function '" + Silian_r + "' called with an invalid number of arguments (" + arguments.length + ") - expects one of (" + Silian_t[Silian_e].overloadTable + ")!"),
                      Silian_t[Silian_e].overloadTable[arguments.length].apply(this, arguments)
              },
              Silian_t[Silian_e].overloadTable = [],
              Silian_t[Silian_e].overloadTable[Silian_n.argCount] = Silian_n
      }
  }

  function Silian_xt(Silian_t, Silian_e, Silian_r) {
      Silian_o.hasOwnProperty(Silian_t) ? ((void 0 === Silian_r || void 0 !== Silian_o[Silian_t].overloadTable && void 0 !== Silian_o[Silian_t].overloadTable[Silian_r]) && Silian_vt("Cannot register public name '" + Silian_t + "' twice"),
          Silian_It(Silian_o, Silian_t, Silian_t),
          Silian_o.hasOwnProperty(Silian_r) && Silian_vt("Cannot register multiple overloads of a function with the same number of arguments (" + Silian_r + ")!"),
          Silian_o[Silian_t].overloadTable[Silian_r] = Silian_e) : (Silian_o[Silian_t] = Silian_e,
          void 0 !== Silian_r && (Silian_o[Silian_t].numArguments = Silian_r))
  }

  function Silian_Ut(Silian_t, Silian_e, Silian_r, Silian_n, Silian_o, Silian_i, Silian_a, Silian_u) {
      this.name = Silian_t,
          this.constructor = Silian_e,
          this.instancePrototype = Silian_r,
          this.rawDestructor = Silian_n,
          this.baseClass = Silian_o,
          this.getActualType = Silian_i,
          this.upcast = Silian_a,
          this.downcast = Silian_u,
          this.pureVirtualFunctions = []
  }

  function Silian_Ht(Silian_t, Silian_e, Silian_r) {
      for (; Silian_e !== Silian_r;)
          Silian_e.upcast || Silian_vt("Expected null or instance of " + Silian_r.name + ", got an instance of " + Silian_e.name),
          Silian_t = Silian_e.upcast(Silian_t),
          Silian_e = Silian_e.baseClass;
      return Silian_t
  }

  function Silian_Yt(Silian_t, Silian_e) {
      if (null === Silian_e)
          return this.isReference && Silian_vt("null is not a valid " + this.name),
              0;
      Silian_e.$$ || Silian_vt('Cannot pass "' + Silian_ge(Silian_e) + '" as a ' + this.name),
          Silian_e.$$.ptr || Silian_vt("Cannot pass deleted object as a pointer of type " + this.name);
      var Silian_r = Silian_e.$$.ptrType.registeredClass;
      return Silian_Ht(Silian_e.$$.ptr, Silian_r, this.registeredClass)
  }

  function Silian_Vt(Silian_t, Silian_e) {
      var Silian_r;
      if (null === Silian_e)
          return this.isReference && Silian_vt("null is not a valid " + this.name),
              this.isSmartPointer ? (Silian_r = this.rawConstructor(),
                  null !== Silian_t && Silian_t.push(this.rawDestructor, Silian_r),
                  Silian_r) : 0;
      Silian_e.$$ || Silian_vt('Cannot pass "' + Silian_ge(Silian_e) + '" as a ' + this.name),
          Silian_e.$$.ptr || Silian_vt("Cannot pass deleted object as a pointer of type " + this.name),
          !this.isConst && Silian_e.$$.ptrType.isConst && Silian_vt("Cannot convert argument of type " + (Silian_e.$$.smartPtrType ? Silian_e.$$.smartPtrType.name : Silian_e.$$.ptrType.name) + " to parameter type " + this.name);
      var Silian_n = Silian_e.$$.ptrType.registeredClass;
      if (Silian_r = Silian_Ht(Silian_e.$$.ptr, Silian_n, this.registeredClass),
          this.isSmartPointer)
          switch (void 0 === Silian_e.$$.smartPtr && Silian_vt("Passing raw pointer to smart pointer is illegal"),
              this.sharingPolicy) {
              case 0:
                  Silian_e.$$.smartPtrType === this ? Silian_r = Silian_e.$$.smartPtr : Silian_vt("Cannot convert argument of type " + (Silian_e.$$.smartPtrType ? Silian_e.$$.smartPtrType.name : Silian_e.$$.ptrType.name) + " to parameter type " + this.name);
                  break;
              case 1:
                  Silian_r = Silian_e.$$.smartPtr;
                  break;
              case 2:
                  if (Silian_e.$$.smartPtrType === this)
                      Silian_r = Silian_e.$$.smartPtr;
                  else {
                      var Silian_o = Silian_e.clone();
                      Silian_r = this.rawShare(Silian_r, Silian_ve.toHandle((function() {
                              Silian_o.delete()
                          }))),
                          null !== Silian_t && Silian_t.push(this.rawDestructor, Silian_r)
                  }
                  break;
              default:
                  Silian_vt("Unsupporting sharing policy")
          }
      return Silian_r
  }

  function Silian_zt(Silian_t, Silian_e) {
      if (null === Silian_e)
          return this.isReference && Silian_vt("null is not a valid " + this.name),
              0;
      Silian_e.$$ || Silian_vt('Cannot pass "' + Silian_ge(Silian_e) + '" as a ' + this.name),
          Silian_e.$$.ptr || Silian_vt("Cannot pass deleted object as a pointer of type " + this.name),
          Silian_e.$$.ptrType.isConst && Silian_vt("Cannot convert argument of type " + Silian_e.$$.ptrType.name + " to parameter type " + this.name);
      var Silian_r = Silian_e.$$.ptrType.registeredClass;
      return Silian_Ht(Silian_e.$$.ptr, Silian_r, this.registeredClass)
  }

  function Silian_Bt(Silian_t) {
      return this.fromWireType(Silian_R[Silian_t >> 2])
  }

  function Silian_Lt(Silian_t) {
      return this.rawGetPointee && (Silian_t = this.rawGetPointee(Silian_t)),
          Silian_t
  }

  function Silian_Gt(Silian_t) {
      this.rawDestructor && this.rawDestructor(Silian_t)
  }

  function Silian_Nt(Silian_t) {
      null !== Silian_t && Silian_t.delete()
  }

  function Silian_qt(Silian_t, Silian_e, Silian_r) {
      if (Silian_e === Silian_r)
          return Silian_t;
      if (void 0 === Silian_r.baseClass)
          return null;
      var Silian_n = Silian_qt(Silian_t, Silian_e, Silian_r.baseClass);
      return null === Silian_n ? null : Silian_r.downcast(Silian_n)
  }

  function Silian_Jt() {
      return Object.keys(Silian_Kt).length
  }

  function Silian_Xt() {
      var Silian_t = [];
      for (var Silian_e in Silian_Kt)
          Silian_Kt.hasOwnProperty(Silian_e) && Silian_t.push(Silian_Kt[Silian_e]);
      return Silian_t
  }

  function Silian_Zt(Silian_t) {
      Silian_Ot = Silian_t,
          Silian_kt.length && Silian_Ot && Silian_Ot(Silian_Wt)
  }
  var Silian_Kt = {};

  function Silian_Qt(Silian_t, Silian_e) {
      return Silian_e = function(Silian_t, Silian_e) {
              for (void 0 === Silian_e && Silian_vt("ptr should not be undefined"); Silian_t.baseClass;)
                  Silian_e = Silian_t.upcast(Silian_e),
                  Silian_t = Silian_t.baseClass;
              return Silian_e
          }(Silian_t, Silian_e),
          Silian_Kt[Silian_e]
  }

  function Silian_te(Silian_t, Silian_e) {
      return Silian_e.ptrType && Silian_e.ptr || Silian_wt("makeClassHandle requires ptr and ptrType"),
          !!Silian_e.smartPtrType !== !!Silian_e.smartPtr && Silian_wt("Both smartPtrType and smartPtr must be specified"),
          Silian_e.count = {
              value: 1
          },
          Silian_Dt(Object.create(Silian_t, {
              $$: {
                  value: Silian_e
              }
          }))
  }

  function Silian_ee(Silian_t) {
      var Silian_e = this.getPointee(Silian_t);
      if (!Silian_e)
          return this.destructor(Silian_t),
              null;
      var Silian_r = Silian_Qt(this.registeredClass, Silian_e);
      if (void 0 !== Silian_r) {
          if (0 === Silian_r.$$.count.value)
              return Silian_r.$$.ptr = Silian_e,
                  Silian_r.$$.smartPtr = Silian_t,
                  Silian_r.clone();
          var Silian_n = Silian_r.clone();
          return this.destructor(Silian_t),
              Silian_n
      }

      function Silian_o() {
          return this.isSmartPointer ? Silian_te(this.registeredClass.instancePrototype, {
              ptrType: this.pointeeType,
              ptr: Silian_e,
              smartPtrType: this,
              smartPtr: Silian_t
          }) : Silian_te(this.registeredClass.instancePrototype, {
              ptrType: this,
              ptr: Silian_t
          })
      }
      var Silian_i, Silian_a = this.registeredClass.getActualType(Silian_e),
          Silian_u = Silian_Mt[Silian_a];
      if (!Silian_u)
          return Silian_o.call(this);
      Silian_i = this.isConst ? Silian_u.constPointerType : Silian_u.pointerType;
      var Silian_s = Silian_qt(Silian_e, this.registeredClass, Silian_i.registeredClass);
      return null === Silian_s ? Silian_o.call(this) : this.isSmartPointer ? Silian_te(Silian_i.registeredClass.instancePrototype, {
          ptrType: Silian_i,
          ptr: Silian_s,
          smartPtrType: this,
          smartPtr: Silian_t
      }) : Silian_te(Silian_i.registeredClass.instancePrototype, {
          ptrType: Silian_i,
          ptr: Silian_s
      })
  }

  function Silian_re(Silian_t, Silian_e, Silian_r, Silian_n, Silian_o, Silian_i, Silian_a, Silian_u, Silian_s, Silian_c, Silian_f) {
      this.name = Silian_t,
          this.registeredClass = Silian_e,
          this.isReference = Silian_r,
          this.isConst = Silian_n,
          this.isSmartPointer = Silian_o,
          this.pointeeType = Silian_i,
          this.sharingPolicy = Silian_a,
          this.rawGetPointee = Silian_u,
          this.rawConstructor = Silian_s,
          this.rawShare = Silian_c,
          this.rawDestructor = Silian_f,
          Silian_o || void 0 !== Silian_e.baseClass ? this.toWireType = Silian_Vt : Silian_n ? (this.toWireType = Silian_Yt,
              this.destructorFunction = null) : (this.toWireType = Silian_zt,
              this.destructorFunction = null)
  }

  function Silian_ne(Silian_t, Silian_e, Silian_r) {
      Silian_o.hasOwnProperty(Silian_t) || Silian_wt("Replacing nonexistant public symbol"),
          void 0 !== Silian_o[Silian_t].overloadTable && void 0 !== Silian_r ? Silian_o[Silian_t].overloadTable[Silian_r] = Silian_e : (Silian_o[Silian_t] = Silian_e,
              Silian_o[Silian_t].argCount = Silian_r)
  }

  function Silian_oe(Silian_t, Silian_e, Silian_r) {
      return Silian_t.includes("j") ? function(Silian_t, Silian_e, Silian_r) {
          var Silian_n = Silian_o["dynCall_" + Silian_t];
          return Silian_r && Silian_r.length ? Silian_n.apply(null, [Silian_e].concat(Silian_r)) : Silian_n.call(null, Silian_e)
      }(Silian_t, Silian_e, Silian_r) : Silian_it(Silian_e).apply(null, Silian_r)
  }

  function Silian_ie(Silian_t, Silian_e) {
      var Silian_r, Silian_n, Silian_o, Silian_i = (Silian_t = Silian_ct(Silian_t)).includes("j") ? (Silian_r = Silian_t,
          Silian_n = Silian_e,
          Silian_o = [],
          function() {
              Silian_o.length = arguments.length;
              for (var Silian_t = 0; Silian_t < arguments.length; Silian_t++)
                  Silian_o[Silian_t] = arguments[Silian_t];
              return Silian_oe(Silian_r, Silian_n, Silian_o)
          }
      ) : Silian_it(Silian_e);
      return "function" != typeof Silian_i && Silian_vt("unknown function pointer with signature " + Silian_t + ": " + Silian_e),
          Silian_i
  }
  var Silian_ae = void 0;

  function Silian_ue(Silian_t) {
      var Silian_e = Silian_je(Silian_t),
          Silian_r = Silian_ct(Silian_e);
      return Silian_We(Silian_e),
          Silian_r
  }

  function Silian_se(Silian_t, Silian_e) {
      var Silian_r = [],
          Silian_n = {};
      throw Silian_e.forEach((function t(Silian_e) {
              Silian_n[Silian_e] || Silian_lt[Silian_e] || (Silian_pt[Silian_e] ? Silian_pt[Silian_e].forEach(t) : (Silian_r.push(Silian_e),
                  Silian_n[Silian_e] = !0))
          })),
          new Silian_ae(Silian_t + ": " + Silian_r.map(Silian_ue).join([", "]))
  }

  function Silian_ce(Silian_t, Silian_e) {
      for (var Silian_r = [], Silian_n = 0; Silian_n < Silian_t; Silian_n++)
          Silian_r.push(Silian_j[(Silian_e >> 2) + Silian_n]);
      return Silian_r
  }

  function Silian_fe(Silian_t) {
      for (; Silian_t.length;) {
          var Silian_e = Silian_t.pop();
          Silian_t.pop()(Silian_e)
      }
  }

  function Silian_le(Silian_t, Silian_e, Silian_r, Silian_n, Silian_o) {
      var Silian_i = Silian_e.length;
      Silian_i < 2 && Silian_vt("argTypes array size mismatch! Must at least get return value and 'this' types!");
      for (var Silian_a = null !== Silian_e[1] && null !== Silian_r, Silian_u = !1, Silian_s = 1; Silian_s < Silian_e.length; ++Silian_s)
          if (null !== Silian_e[Silian_s] && void 0 === Silian_e[Silian_s].destructorFunction) {
              Silian_u = !0;
              break
          }
      var Silian_c = "void" !== Silian_e[0].name,
          Silian_f = "",
          Silian_l = "";
      for (Silian_s = 0; Silian_s < Silian_i - 2; ++Silian_s)
          Silian_f += (0 !== Silian_s ? ", " : "") + "arg" + Silian_s,
          Silian_l += (0 !== Silian_s ? ", " : "") + "arg" + Silian_s + "Wired";
      var Silian_p = "return function " + Silian_dt(Silian_t) + "(" + Silian_f + ") {\nif (arguments.length !== " + (Silian_i - 2) + ") {\nthrowBindingError('function " + Silian_t + " called with ' + arguments.length + ' arguments, expected " + (Silian_i - 2) + " args!');\n}\n";
      Silian_u && (Silian_p += "var destructors = [];\n");
      var Silian_d = Silian_u ? "destructors" : "null",
          Silian_h = ["throwBindingError", "invoker", "fn", "runDestructors", "retType", "classParam"],
          Silian_y = [Silian_vt, Silian_n, Silian_o, Silian_fe, Silian_e[0], Silian_e[1]];
      Silian_a && (Silian_p += "var thisWired = classParam.toWireType(" + Silian_d + ", this);\n");
      for (Silian_s = 0; Silian_s < Silian_i - 2; ++Silian_s)
          Silian_p += "var arg" + Silian_s + "Wired = argType" + Silian_s + ".toWireType(" + Silian_d + ", arg" + Silian_s + "); // " + Silian_e[Silian_s + 2].name + "\n",
          Silian_h.push("argType" + Silian_s),
          Silian_y.push(Silian_e[Silian_s + 2]);
      if (Silian_a && (Silian_l = "thisWired" + (Silian_l.length > 0 ? ", " : "") + Silian_l),
          Silian_p += (Silian_c ? "var rv = " : "") + "invoker(fn" + (Silian_l.length > 0 ? ", " : "") + Silian_l + ");\n",
          Silian_u)
          Silian_p += "runDestructors(destructors);\n";
      else
          for (Silian_s = Silian_a ? 1 : 2; Silian_s < Silian_e.length; ++Silian_s) {
              var Silian_m = 1 === Silian_s ? "thisWired" : "arg" + (Silian_s - 2) + "Wired";
              null !== Silian_e[Silian_s].destructorFunction && (Silian_p += Silian_m + "_dtor(" + Silian_m + "); // " + Silian_e[Silian_s].name + "\n",
                  Silian_h.push(Silian_m + "_dtor"),
                  Silian_y.push(Silian_e[Silian_s].destructorFunction))
          }
      return Silian_c && (Silian_p += "var ret = retType.fromWireType(rv);\nreturn ret;\n"),
          Silian_p += "}\n",
          Silian_h.push(Silian_p),
          function(Silian_t, Silian_e) {
              if (!(Silian_t instanceof Function))
                  throw new TypeError("new_ called with constructor type " + typeof Silian_t + " which is not a function");
              var Silian_r = Silian_ht(Silian_t.name || "unknownFunctionName", (function() {}));
              Silian_r.prototype = Silian_t.prototype;
              var Silian_n = new Silian_r,
                  Silian_o = Silian_t.apply(Silian_n, Silian_e);
              return Silian_o instanceof Object ? Silian_o : Silian_n
          }(Function, Silian_h).apply(null, Silian_y)
  }
  var Silian_pe = [],
      Silian_de = [{}, {
          value: void 0
      }, {
          value: null
      }, {
          value: !0
      }, {
          value: !1
      }];

  function Silian_he(Silian_t) {
      Silian_t > 4 && 0 == --Silian_de[Silian_t].refcount && (Silian_de[Silian_t] = void 0,
          Silian_pe.push(Silian_t))
  }

  function Silian_ye() {
      for (var Silian_t = 0, Silian_e = 5; Silian_e < Silian_de.length; ++Silian_e)
          void 0 !== Silian_de[Silian_e] && ++Silian_t;
      return Silian_t
  }

  function Silian_me() {
      for (var Silian_t = 5; Silian_t < Silian_de.length; ++Silian_t)
          if (void 0 !== Silian_de[Silian_t])
              return Silian_de[Silian_t];
      return null
  }
  var Silian_ve = {
      toValue: function(Silian_t) {
          return Silian_t || Silian_vt("Cannot use deleted val. handle = " + Silian_t),
              Silian_de[Silian_t].value
      },
      toHandle: function(Silian_t) {
          switch (Silian_t) {
              case void 0:
                  return 1;
              case null:
                  return 2;
              case !0:
                  return 3;
              case !1:
                  return 4;
              default:
                  var Silian_e = Silian_pe.length ? Silian_pe.pop() : Silian_de.length;
                  return Silian_de[Silian_e] = {
                          refcount: 1,
                          value: Silian_t
                      },
                      Silian_e
          }
      }
  };

  function Silian_ge(Silian_t) {
      if (null === Silian_t)
          return "null";
      var Silian_e = typeof Silian_t;
      return "object" === Silian_e || "array" === Silian_e || "function" === Silian_e ? Silian_t.toString() : "" + Silian_t
  }

  function Silian_we(Silian_t, Silian_e) {
      switch (Silian_e) {
          case 2:
              return function(Silian_t) {
                  return this.fromWireType(Silian_M[Silian_t >> 2])
              };
          case 3:
              return function(Silian_t) {
                  return this.fromWireType(Silian_I[Silian_t >> 3])
              };
          default:
              throw new TypeError("Unknown float type: " + Silian_t)
      }
  }

  function Silian_be(Silian_t, Silian_e, Silian_r) {
      switch (Silian_e) {
          case 0:
              return Silian_r ? function(Silian_t) {
                      return Silian_S[Silian_t]
                  } :
                  function(Silian_t) {
                      return Silian_O[Silian_t]
                  };
          case 1:
              return Silian_r ? function(Silian_t) {
                      return Silian_k[Silian_t >> 1]
                  } :
                  function(Silian_t) {
                      return Silian_W[Silian_t >> 1]
                  };
          case 2:
              return Silian_r ? function(Silian_t) {
                      return Silian_j[Silian_t >> 2]
                  } :
                  function(Silian_t) {
                      return Silian_R[Silian_t >> 2]
                  };
          default:
              throw new TypeError("Unknown integer type: " + Silian_t)
      }
  }
  var Silian_Te = {
      mappings: {},
      buffers: [null, [],
          []
      ],
      printChar: function(Silian_t, Silian_e) {
          var Silian_r = Silian_Te.buffers[Silian_t];
          0 === Silian_e || 10 === Silian_e ? ((1 === Silian_t ? Silian_v : Silian_g)(Silian_UTF8ArrayToString(Silian_r, 0)),
              Silian_r.length = 0) : Silian_r.push(Silian_e)
      },
      varargs: void 0,
      get: function() {
          return Silian_Te.varargs += 4,
              Silian_j[Silian_Te.varargs - 4 >> 2]
      },
      getStr: function(Silian_t) {
          return Silian_UTF8ToString(Silian_t)
      },
      get64: function(Silian_t, Silian_e) {
          return Silian_t
      }
  };

  function Silian_$e(Silian_t) {
      return Silian_t % 4 == 0 && (Silian_t % 100 != 0 || Silian_t % 400 == 0)
  }

  function Silian_Pe(Silian_t, Silian_e) {
      for (var Silian_r = 0, Silian_n = 0; Silian_n <= Silian_e; Silian_r += Silian_t[Silian_n++])
      ;
      return Silian_r
  }
  var Silian_Ae = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31],
      Silian_De = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

  function Silian_Fe(Silian_t, Silian_e) {
      for (var Silian_r = new Date(Silian_t.getTime()); Silian_e > 0;) {
          var Silian_n = Silian_$e(Silian_r.getFullYear()),
              Silian_o = Silian_r.getMonth(),
              Silian_i = (Silian_n ? Silian_Ae : Silian_De)[Silian_o];
          if (!(Silian_e > Silian_i - Silian_r.getDate()))
              return Silian_r.setDate(Silian_r.getDate() + Silian_e),
                  Silian_r;
          Silian_e -= Silian_i - Silian_r.getDate() + 1,
              Silian_r.setDate(1),
              Silian_o < 11 ? Silian_r.setMonth(Silian_o + 1) : (Silian_r.setMonth(0),
                  Silian_r.setFullYear(Silian_r.getFullYear() + 1))
      }
      return Silian_r
  }

  for (var Silian_t = new Array(256), Silian_e = 0; Silian_e < 256; ++Silian_e)
      Silian_t[Silian_e] = String.fromCharCode(Silian_e);
  Silian_st = Silian_t

  Silian_mt = Silian_o.BindingError = Silian_yt(Error, "BindingError"),
  Silian_gt = Silian_o.InternalError = Silian_yt(Error, "InternalError"),
  Silian_Rt.prototype.isAliasOf = Silian_Ct,
  Silian_Rt.prototype.clone = Silian_Ft,
  Silian_Rt.prototype.delete = Silian_Et,
  Silian_Rt.prototype.isDeleted = Silian_St,
  Silian_Rt.prototype.deleteLater = Silian_jt,
  Silian_re.prototype.getPointee = Silian_Lt,
  Silian_re.prototype.destructor = Silian_Gt,
  Silian_re.prototype.argPackAdvance = 8,
  Silian_re.prototype.readValueFromPointer = Silian_Bt,
  Silian_re.prototype.deleteObject = Silian_Nt,
  Silian_re.prototype.fromWireType = Silian_ee,
  Silian_o.getInheritedInstanceCount = Silian_Jt,
  Silian_o.getLiveInheritedInstances = Silian_Xt,
  Silian_o.flushPendingDeletes = Silian_Wt,
  Silian_o.setDelayFunction = Silian_Zt,
  Silian_ae = Silian_o.UnboundTypeError = Silian_yt(Error, "UnboundTypeError"),
  Silian_o.count_emval_handles = Silian_ye,
  Silian_o.get_first_emval = Silian_me;
  var Silian_Se, Silian_import_table_impl = {
          d: function(Silian_t, Silian_e, Silian_r, Silian_n) {
              Silian_abort("Assertion failed: " + Silian_UTF8ToString(Silian_t) + ", at: " + [Silian_e ? Silian_UTF8ToString(Silian_e) : "unknown filename", Silian_r, Silian_n ? Silian_UTF8ToString(Silian_n) : "unknown function"])
          },
          g: function(Silian_t) {
              return Silian_ke(Silian_t + 16) + 16
          },
          f: function(Silian_t, Silian_e, Silian_r) {
              throw new Silian_ExceptionInfo(Silian_t).init(Silian_e, Silian_r),Silian_t,Silian_t
          },
          p: function(Silian_t, Silian_e, Silian_r, Silian_n, Silian_o) {},
          y: function(Silian_t, Silian_e, Silian_r, Silian_n, Silian_o) {
              var Silian_i = Silian_ut(Silian_r);
              Silian__t(Silian_t, {
                  name: Silian_e = Silian_ct(Silian_e),
                  fromWireType: function(Silian_t) {
                      return !!Silian_t
                  },
                  toWireType: function(Silian_t, Silian_e) {
                      return Silian_e ? Silian_n : Silian_o
                  },
                  argPackAdvance: 8,
                  readValueFromPointer: function(Silian_t) {
                      var Silian_n;
                      if (1 === Silian_r)
                          Silian_n = Silian_S;
                      else if (2 === Silian_r)
                          Silian_n = Silian_k;
                      else {
                          if (4 !== Silian_r)
                              throw new TypeError("Unknown boolean type size: " + Silian_e);
                          Silian_n = Silian_j
                      }
                      return this.fromWireType(Silian_n[Silian_t >> Silian_i])
                  },
                  destructorFunction: null
              })
          },
          A: function(Silian_t, Silian_e, Silian_r, Silian_n, Silian_o, Silian_i, Silian_a, Silian_u, Silian_s, Silian_c, Silian_f, Silian_l, Silian_p) {
              Silian_f = Silian_ct(Silian_f),
                  Silian_i = Silian_ie(Silian_o, Silian_i),
                  Silian_u && (Silian_u = Silian_ie(Silian_a, Silian_u)),
                  Silian_c && (Silian_c = Silian_ie(Silian_s, Silian_c)),
                  Silian_p = Silian_ie(Silian_l, Silian_p);
              var Silian_d = Silian_dt(Silian_f);
              Silian_xt(Silian_d, (function() {
                      Silian_se("Cannot construct " + Silian_f + " due to unbound types", [Silian_n])
                  })),
                  Silian_bt([Silian_t, Silian_e, Silian_r], Silian_n ? [Silian_n] : [], (function(Silian_e) {
                      var Silian_r, Silian_o;
                      Silian_e = Silian_e[0],
                          Silian_o = Silian_n ? (Silian_r = Silian_e.registeredClass).instancePrototype : Silian_Rt.prototype;
                      var Silian_a = Silian_ht(Silian_d, (function() {
                              if (Object.getPrototypeOf(this) !== Silian_s)
                                  throw new Silian_mt("Use 'new' to construct " + Silian_f);
                              if (void 0 === Silian_l.constructor_body)
                                  throw new Silian_mt(Silian_f + " has no accessible constructor");
                              var Silian_t = Silian_l.constructor_body[arguments.length];
                              if (void 0 === Silian_t)
                                  throw new Silian_mt("Tried to invoke ctor of " + Silian_f + " with invalid number of parameters (" + arguments.length + ") - expected (" + Object.keys(Silian_l.constructor_body).toString() + ") parameters instead!");
                              return Silian_t.apply(this, arguments)
                          })),
                          Silian_s = Object.create(Silian_o, {
                              constructor: {
                                  value: Silian_a
                              }
                          });
                      Silian_a.prototype = Silian_s;
                      var Silian_l = new Silian_Ut(Silian_f, Silian_a, Silian_s, Silian_p, Silian_r, Silian_i, Silian_u, Silian_c),
                          Silian_h = new Silian_re(Silian_f, Silian_l, !0, !1, !1),
                          Silian_y = new Silian_re(Silian_f + "*", Silian_l, !1, !1, !1),
                          Silian_m = new Silian_re(Silian_f + " const*", Silian_l, !1, !0, !1);
                      return Silian_Mt[Silian_t] = {
                              pointerType: Silian_y,
                              constPointerType: Silian_m
                          },
                          Silian_ne(Silian_d, Silian_a),
                          [Silian_h, Silian_y, Silian_m]
                  }))
          },
          w: function(Silian_t, Silian_e, Silian_r, Silian_n, Silian_o, Silian_i) {
              Silian_T(Silian_e > 0);
              var Silian_a = Silian_ce(Silian_e, Silian_r);
              Silian_o = Silian_ie(Silian_n, Silian_o),
                  Silian_bt([], [Silian_t], (function(Silian_t) {
                      var Silian_r = "constructor " + (Silian_t = Silian_t[0]).name;
                      if (void 0 === Silian_t.registeredClass.constructor_body && (Silian_t.registeredClass.constructor_body = []),
                          void 0 !== Silian_t.registeredClass.constructor_body[Silian_e - 1])
                          throw new Silian_mt("Cannot register multiple constructors with identical number of parameters (" + (Silian_e - 1) + ") for class '" + Silian_t.name + "'! Overload resolution is currently only performed using the parameter count, not actual type info!");
                      return Silian_t.registeredClass.constructor_body[Silian_e - 1] = function() {
                              Silian_se("Cannot construct " + Silian_t.name + " due to unbound types", Silian_a)
                          },
                          Silian_bt([], Silian_a, (function(Silian_n) {
                              return Silian_n.splice(1, 0, null),
                                  Silian_t.registeredClass.constructor_body[Silian_e - 1] = Silian_le(Silian_r, Silian_n, null, Silian_o, Silian_i),
                                  []
                          })),
                          []
                  }))
          },
          c: function(Silian_t, Silian_e, Silian_r, Silian_n, Silian_o, Silian_i, Silian_a, Silian_u) {
              var Silian_s = Silian_ce(Silian_r, Silian_n);
              Silian_e = Silian_ct(Silian_e),
                  Silian_i = Silian_ie(Silian_o, Silian_i),
                  Silian_bt([], [Silian_t], (function(Silian_t) {
                      var Silian_n = (Silian_t = Silian_t[0]).name + "." + Silian_e;

                      function Silian_o() {
                          Silian_se("Cannot call " + Silian_n + " due to unbound types", Silian_s)
                      }
                      Silian_e.startsWith("@@") && (Silian_e = Symbol[Silian_e.substring(2)]),
                          Silian_u && Silian_t.registeredClass.pureVirtualFunctions.push(Silian_e);
                      var Silian_c = Silian_t.registeredClass.instancePrototype,
                          Silian_f = Silian_c[Silian_e];
                      return void 0 === Silian_f || void 0 === Silian_f.overloadTable && Silian_f.className !== Silian_t.name && Silian_f.argCount === Silian_r - 2 ? (Silian_o.argCount = Silian_r - 2,
                              Silian_o.className = Silian_t.name,
                              Silian_c[Silian_e] = Silian_o) : (Silian_It(Silian_c, Silian_e, Silian_n),
                              Silian_c[Silian_e].overloadTable[Silian_r - 2] = Silian_o),
                          Silian_bt([], Silian_s, (function(Silian_o) {
                              var Silian_u = Silian_le(Silian_n, Silian_o, Silian_t, Silian_i, Silian_a);
                              return void 0 === Silian_c[Silian_e].overloadTable ? (Silian_u.argCount = Silian_r - 2,
                                      Silian_c[Silian_e] = Silian_u) : Silian_c[Silian_e].overloadTable[Silian_r - 2] = Silian_u,
                                  []
                          })),
                          []
                  }))
          },
          x: function(Silian_t, Silian_e) {
              Silian__t(Silian_t, {
                  name: Silian_e = Silian_ct(Silian_e),
                  fromWireType: function(Silian_t) {
                      var Silian_e = Silian_ve.toValue(Silian_t);
                      return Silian_he(Silian_t),
                          Silian_e
                  },
                  toWireType: function(Silian_t, Silian_e) {
                      return Silian_ve.toHandle(Silian_e)
                  },
                  argPackAdvance: 8,
                  readValueFromPointer: Silian_Bt,
                  destructorFunction: null
              })
          },
          j: function(Silian_t, Silian_e, Silian_r) {
              var Silian_n = Silian_ut(Silian_r);
              Silian__t(Silian_t, {
                  name: Silian_e = Silian_ct(Silian_e),
                  fromWireType: function(Silian_t) {
                      return Silian_t
                  },
                  toWireType: function(Silian_t, Silian_e) {
                      if ("number" != typeof Silian_e && "boolean" != typeof Silian_e)
                          throw new TypeError('Cannot convert "' + Silian_ge(Silian_e) + '" to ' + this.name);
                      return Silian_e
                  },
                  argPackAdvance: 8,
                  readValueFromPointer: Silian_we(Silian_e, Silian_n),
                  destructorFunction: null
              })
          },
          l: function(Silian_t, Silian_e, Silian_r, Silian_n, Silian_o, Silian_i) {
              // Registering functions from constructor (;204;)
              var Silian_a = Silian_ce(Silian_e, Silian_r);
              Silian_t = Silian_ct(Silian_t),
                  Silian_o = Silian_ie(Silian_n, Silian_o),
                  Silian_xt(Silian_t, (function() {
                      Silian_se("Cannot call " + Silian_t + " due to unbound types", Silian_a)
                  }), Silian_e - 1),
                  Silian_bt([], Silian_a, (function(Silian_r) {
                      var Silian_n = [Silian_r[0], null].concat(Silian_r.slice(1));
                      return Silian_ne(Silian_t, Silian_le(Silian_t, Silian_n, null, Silian_o, Silian_i), Silian_e - 1),
                          []
                  }))
          },
          b: function(Silian_t, Silian_e, Silian_r, Silian_n, Silian_o) {
              Silian_e = Silian_ct(Silian_e),
                  -1 === Silian_o && (Silian_o = 4294967295);
              var Silian_i = Silian_ut(Silian_r),
                  Silian_a = function(Silian_t) {
                      return Silian_t
                  };
              if (0 === Silian_n) {
                  var Silian_u = 32 - 8 * Silian_r;
                  Silian_a = function(Silian_t) {
                      return Silian_t << Silian_u >>> Silian_u
                  }
              }
              var Silian_s = Silian_e.includes("unsigned");
              Silian__t(Silian_t, {
                  name: Silian_e,
                  fromWireType: Silian_a,
                  toWireType: function(Silian_t, Silian_r) {
                      if ("number" != typeof Silian_r && "boolean" != typeof Silian_r)
                          throw new TypeError('Cannot convert "' + Silian_ge(Silian_r) + '" to ' + this.name);
                      if (Silian_r < Silian_n || Silian_r > Silian_o)
                          throw new TypeError('Passing a number "' + Silian_ge(Silian_r) + '" from JS side to C/C++ side to an argument of type "' + Silian_e + '", which is outside the valid range [' + Silian_n + ", " + Silian_o + "]!");
                      return Silian_s ? Silian_r >>> 0 : 0 | Silian_r
                  },
                  argPackAdvance: 8,
                  readValueFromPointer: Silian_be(Silian_e, Silian_i, 0 !== Silian_n),
                  destructorFunction: null
              })
          },
          a: function(Silian_t, Silian_e, Silian_r) {
              var Silian_n = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array, Float64Array][Silian_e];

              function Silian_o(Silian_t) {
                  var Silian_e = Silian_R,
                      Silian_r = Silian_e[Silian_t >>= 2],
                      Silian_o = Silian_e[Silian_t + 1];
                  return new Silian_n(Silian_E, Silian_o, Silian_r)
              }
              Silian__t(Silian_t, {
                  name: Silian_r = Silian_ct(Silian_r),
                  fromWireType: Silian_o,
                  argPackAdvance: 8,
                  readValueFromPointer: Silian_o
              }, {
                  ignoreDuplicateRegistrations: !0
              })
          },
          k: function(Silian_t, Silian_e) {
              var Silian_r = "std::string" === (Silian_e = Silian_ct(Silian_e));
              Silian__t(Silian_t, {
                  name: Silian_e,
                  fromWireType: function(Silian_t) {
                      var Silian_e, Silian_n = Silian_R[Silian_t >> 2];
                      if (Silian_r)
                          for (var Silian_o = Silian_t + 4, Silian_i = 0; Silian_i <= Silian_n; ++Silian_i) {
                              var Silian_a = Silian_t + 4 + Silian_i;
                              if (Silian_i == Silian_n || 0 == Silian_O[Silian_a]) {
                                  var Silian_u = Silian_UTF8ToString(Silian_o, Silian_a - Silian_o);
                                  void 0 === Silian_e ? Silian_e = Silian_u : (Silian_e += String.fromCharCode(0),
                                          Silian_e += Silian_u),
                                      Silian_o = Silian_a + 1
                              }
                          }
                      else {
                          var Silian_s = new Array(Silian_n);
                          for (Silian_i = 0; Silian_i < Silian_n; ++Silian_i)
                              Silian_s[Silian_i] = String.fromCharCode(Silian_O[Silian_t + 4 + Silian_i]);
                          Silian_e = Silian_s.join("")
                      }
                      return Silian_We(Silian_t),
                          Silian_e
                  },
                  toWireType: function(Silian_t, Silian_e) {
                      Silian_e instanceof ArrayBuffer && (Silian_e = new Uint8Array(Silian_e));
                      var Silian_n = "string" == typeof Silian_e;
                      Silian_n || Silian_e instanceof Uint8Array || Silian_e instanceof Uint8ClampedArray || Silian_e instanceof Int8Array || Silian_vt("Cannot pass non-string to std::string");
                      var Silian_o = (Silian_r && Silian_n ? function() {
                                  return Silian_UTF8CharCount(Silian_e)
                              } :
                              function() {
                                  return Silian_e.length
                              }
                          )(),
                          Silian_i = Silian_ke(4 + Silian_o + 1);
                      if (Silian_R[Silian_i >> 2] = Silian_o,
                          Silian_r && Silian_n)
                          Silian_stringToUTF8Array(Silian_e, Silian_O, Silian_i + 4, Silian_o + 1);
                      else if (Silian_n)
                          for (var Silian_a = 0; Silian_a < Silian_o; ++Silian_a) {
                              var Silian_u = Silian_e.charCodeAt(Silian_a);
                              Silian_u > 255 && (Silian_We(Silian_i),
                                      Silian_vt("String has UTF-16 code units that do not fit in 8 bits")),
                                  Silian_O[Silian_i + 4 + Silian_a] = Silian_u
                          }
                      else
                          for (Silian_a = 0; Silian_a < Silian_o; ++Silian_a)
                              Silian_O[Silian_i + 4 + Silian_a] = Silian_e[Silian_a];
                      return null !== Silian_t && Silian_t.push(Silian_We, Silian_i),
                          Silian_i
                  },
                  argPackAdvance: 8,
                  readValueFromPointer: Silian_Bt,
                  destructorFunction: function(Silian_t) {
                      Silian_We(Silian_t)
                  }
              })
          },
          e: function(Silian_t, Silian_e, Silian_r) {
              var Silian_n, Silian_o, Silian_i, Silian_a, Silian_u;
              Silian_r = Silian_ct(Silian_r),
                  2 === Silian_e ? (Silian_n = Silian_UTF16ArrayToString,
                      Silian_o = Silian_H,
                      Silian_a = Silian_Y,
                      Silian_i = function() {
                          return Silian_W
                      },
                      Silian_u = 1) : 4 === Silian_e && (Silian_n = Silian_V,
                      Silian_o = Silian_z,
                      Silian_a = Silian_B,
                      Silian_i = function() {
                          return Silian_R
                      },
                      Silian_u = 2),
                  Silian__t(Silian_t, {
                      name: Silian_r,
                      fromWireType: function(Silian_t) {
                          for (var Silian_r, Silian_o = Silian_R[Silian_t >> 2], Silian_a = Silian_i(), Silian_s = Silian_t + 4, Silian_c = 0; Silian_c <= Silian_o; ++Silian_c) {
                              var Silian_f = Silian_t + 4 + Silian_c * Silian_e;
                              if (Silian_c == Silian_o || 0 == Silian_a[Silian_f >> Silian_u]) {
                                  var Silian_l = Silian_n(Silian_s, Silian_f - Silian_s);
                                  void 0 === Silian_r ? Silian_r = Silian_l : (Silian_r += String.fromCharCode(0),
                                          Silian_r += Silian_l),
                                      Silian_s = Silian_f + Silian_e
                              }
                          }
                          return Silian_We(Silian_t),
                              Silian_r
                      },
                      toWireType: function(Silian_t, Silian_n) {
                          "string" != typeof Silian_n && Silian_vt("Cannot pass non-string to C++ string type " + Silian_r);
                          var Silian_i = Silian_a(Silian_n),
                              Silian_s = Silian_ke(4 + Silian_i + Silian_e);
                          return Silian_R[Silian_s >> 2] = Silian_i >> Silian_u,
                              Silian_o(Silian_n, Silian_s + 4, Silian_i + Silian_e),
                              null !== Silian_t && Silian_t.push(Silian_We, Silian_s),
                              Silian_s
                      },
                      argPackAdvance: 8,
                      readValueFromPointer: Silian_Bt,
                      destructorFunction: function(Silian_t) {
                          Silian_We(Silian_t)
                      }
                  })
          },
          z: function(Silian_t, Silian_e) {
              Silian__t(Silian_t, {
                  isVoid: !0,
                  name: Silian_e = Silian_ct(Silian_e),
                  argPackAdvance: 0,
                  fromWireType: function() {},
                  toWireType: function(Silian_t, Silian_e) {}
              })
          },
          m: Silian_he,
          n: function(Silian_t) {
              Silian_t > 4 && (Silian_de[Silian_t].refcount += 1)
          },
          o: function(Silian_t, Silian_e) {
              var Silian_r, Silian_n, Silian_o;
              Silian_n = "_emval_take_value",
                  void 0 === (Silian_o = Silian_lt[Silian_r = Silian_t]) && Silian_vt(Silian_n + " has unknown type " + Silian_ue(Silian_r));
              var Silian_i = (Silian_t = Silian_o).readValueFromPointer(Silian_e);
              return Silian_ve.toHandle(Silian_i)
          },
          h: function() {
              Silian_abort("")
          },
          r: function(Silian_t, Silian_e, Silian_r) {
              Silian_O.copyWithin(Silian_t, Silian_e, Silian_e + Silian_r)
          },
          s: function(Silian_t) {
              Silian_O.length,
                  Silian_abort("OOM")
          },
          u: function(Silian_t, Silian_e) {},
          v: function(Silian_t, Silian_e) {},
          i: function(Silian_t, Silian_e, Silian_r, Silian_n) {
              for (var Silian_o = 0, Silian_i = 0; Silian_i < Silian_r; Silian_i++) {
                  var Silian_a = Silian_j[Silian_e >> 2],
                      Silian_u = Silian_j[Silian_e + 4 >> 2];
                  Silian_e += 8;
                  for (var Silian_s = 0; Silian_s < Silian_u; Silian_s++)
                      Silian_Te.printChar(Silian_t, Silian_O[Silian_a + Silian_s]);
                  Silian_o += Silian_u
              }
              return Silian_j[Silian_n >> 2] = Silian_o,
                  0
          },
          q: function(Silian_t) {
              Silian_t
          },
          t: function(Silian_t, Silian_e, Silian_r, Silian_n) {
              return Ee(Silian_t, Silian_e, Silian_r, Silian_n)
          }
      },
      Silian_ke = (function() {
              var Silian_import_table = {
                  a: Silian_import_table_impl
              };

              function Silian_updateGlobalBufferAndViews(Silian_t, Silian_e) {
                  var Silian_r, Silian_n, Silian_exports = Silian_t.exports;
                  Silian_o.asm = Silian_exports;
                  Silian_b = Silian_o.asm.B; // Mem
                  Silian_r = Silian_b.buffer
                  Silian_E = Silian_r
                  Silian_o.HEAP8 = Silian_S = new Int8Array(Silian_r),
                  Silian_o.HEAP16 = Silian_k = new Int16Array(Silian_r),
                  Silian_o.HEAP32 = Silian_j = new Int32Array(Silian_r),
                  Silian_o.HEAPU8 = Silian_O = new Uint8Array(Silian_r),
                  Silian_o.HEAPU16 = Silian_W = new Uint16Array(Silian_r),
                  Silian_o.HEAPU32 = Silian_R = new Uint32Array(Silian_r),
                  Silian_o.HEAPF32 = Silian_M = new Float32Array(Silian_r),
                  Silian_o.HEAPF64 = Silian_I = new Float64Array(Silian_r),
                  Silian_L = Silian_o.asm.D // Table
                  Silian_n = Silian_o.asm.C // ctor
                  Silian_N.unshift(Silian_n),
                      function(Silian_t) {
                          if (Silian_J--,
                              Silian_o.monitorRunDependencies && Silian_o.monitorRunDependencies(Silian_J),
                              0 == Silian_J && (null !== Silian_X && (clearInterval(Silian_X),
                                      Silian_X = null),
                                  Silian_Z)) {
                              var Silian_e = Silian_Z;
                              Silian_Z = null,
                                  Silian_e()
                          }
                      }()
              }

              function Silian_load_wasm(Silian_t) {
                  Silian_updateGlobalBufferAndViews(Silian_t.instance)
              }

              function Silian_getBinaryPromise(Silian_e) {
                  return function() {
                      if (!Silian_w && (Silian_ENVIRONMENT_IS_WEB || Silian_ENVIRONMENT_IS_WORKER)) {
                          if ("function" == typeof fetch && !Silian_isFileURI(Silian_Q))
                              return fetch(Silian_Q, {
                                  credentials: "same-origin"
                              }).then((function(Silian_t) {
                                  if (!Silian_t.ok)
                                      throw "failed to load wasm binary file at '" + Silian_Q + "'";
                                  return Silian_t.arrayBuffer()
                              })).catch((function() {
                                  return Silian_getBinary(Silian_Q)
                              }));
                          if (Silian_readAsync)
                              return new Promise((function(Silian_t, Silian_e) {
                                  Silian_readAsync(Silian_Q, (function(Silian_e) {
                                      Silian_t(new Uint8Array(Silian_e))
                                  }), Silian_e)
                              }))
                      }
                      return Promise.resolve().then((function() {
                          return Silian_getBinary(Silian_Q)
                      }))
                  }().then((function(Silian_e) {
                      return WebAssembly.instantiate(Silian_e, Silian_import_table)
                  })).then((function(Silian_t) {
                      return Silian_t
                  })).then(Silian_e, (function(Silian_t) {
                      Silian_g("failed to asynchronously prepare wasm: " + Silian_t),
                          Silian_abort(Silian_t)
                  }))
              }
              if (Silian_J++,
                  Silian_o.monitorRunDependencies && Silian_o.monitorRunDependencies(Silian_J),
                  Silian_o.instantiateWasm)
                  try {
                      return Silian_o.instantiateWasm(Silian_import_table, Silian_updateGlobalBufferAndViews)
                  } catch (Silian_t) {
                      return Silian_g("Module.instantiateWasm callback failed with error: " + Silian_t),
                          !1
                  }
              Silian_w || "function" != typeof WebAssembly.instantiate || Silian_isDataURI(Silian_Q) || Silian_isFileURI(Silian_Q) || Silian_getBinaryPromise(Silian_load_wasm)
          }(),
          Silian_o.___wasm_call_ctors = function() {
              return (Silian_o.___wasm_call_ctors = Silian_o.asm.C).apply(null, arguments)
          },
          Silian_o._malloc = function() {
              return (Silian_ke = Silian_o._malloc = Silian_o.asm.E).apply(null, arguments)
          }
      ),
      Silian_We = Silian_o._free = function() {
          return (Silian_We = Silian_o._free = Silian_o.asm.F).apply(null, arguments)
      },
      Silian_je = Silian_o.___getTypeName = function() {
          return (Silian_je = Silian_o.___getTypeName = Silian_o.asm.G).apply(null, arguments)
      };
  Silian_o.___embind_register_native_and_builtin_types = function() {
          return (Silian_o.___embind_register_native_and_builtin_types = Silian_o.asm.H).apply(null, arguments)
      },
      Silian_o.dynCall_jiji = function() {
          return (Silian_o.dynCall_jiji = Silian_o.asm.I).apply(null, arguments)
      },
      Silian_o.dynCall_iiiiij = function() {
          return (Silian_o.dynCall_iiiiij = Silian_o.asm.J).apply(null, arguments)
      },
      Silian_o.dynCall_iiiiijj = function() {
          return (Silian_o.dynCall_iiiiijj = Silian_o.asm.K).apply(null, arguments)
      },
      Silian_o.dynCall_iiiiiijj = function() {
          return (Silian_o.dynCall_iiiiiijj = Silian_o.asm.L).apply(null, arguments)
      },
      Silian_o.dynCall_viijii = function() {
          return (Silian_o.dynCall_viijii = Silian_o.asm.M).apply(null, arguments)
      };

  function Silian_ExitStatus(Silian_t) {
      this.name = "ExitStatus",
          this.message = "Program terminated with exit(" + Silian_t + ")",
          this.status = Silian_t
  }

  function Silian_doRun(Silian_t) {
      function Silian_postRun() {
          Silian_Se || (Silian_Se = !0,Silian_o.calledRun = !0,Silian_C || (!0,
                  Silian_callRuntimeCallbacks(Silian_N),
                  Silian_o.onRuntimeInitialized && Silian_o.onRuntimeInitialized(),
                  function() {
                      if (Silian_o.postRun)
                          for ("function" == typeof Silian_o.postRun && (Silian_o.postRun = [Silian_o.postRun]); Silian_o.postRun.length;)
                              Silian_t = Silian_o.postRun.shift(),
                              Silian_q.unshift(Silian_t);
                      var Silian_t;
                      Silian_callRuntimeCallbacks(Silian_q)
                  }()))
      }
      Silian_t = Silian_t || Silian_l
      Silian_J > 0 || (! function preRun() {
                  if (Silian_o.preRun)
                      for ("function" == typeof Silian_o.preRun && (Silian_o.preRun = [Silian_o.preRun]); Silian_o.preRun.length;)
                          Silian_t = Silian_o.preRun.shift(),
                          Silian_G.unshift(Silian_t);
                  var Silian_t;
                  Silian_callRuntimeCallbacks(Silian_G)
              }(),
              Silian_J > 0 || (Silian_o.setStatus ? (Silian_o.setStatus("Running..."),
                  setTimeout((function() {
                      setTimeout((function() {
                              Silian_o.setStatus("")
                          }), 1),
                          Silian_postRun()
                  }), 1)) : Silian_postRun()))
  }
  if (Silian_Z = function t() {
          Silian_Se || Silian_doRun(),
              Silian_Se || (Silian_Z = t)
      },
      Silian_o.run = Silian_doRun,
      Silian_o.preInit)
      for ("function" == typeof Silian_o.preInit && (Silian_o.preInit = [Silian_o.preInit]); Silian_o.preInit.length > 0;)
          Silian_o.preInit.pop()();
  Silian_doRun();
  return Silian_o;
})
let Silian_fpRuntime;
export function InstantiateRuntime(){
  return new Promise((Silian_resolve, Silian_reject) => {
      Silian_fpRuntime = Silian_AudioFingerprintRuntime()
      var Silian_monitor = setInterval(() => {
          // Wait for ctor
          if (typeof Silian_fpRuntime.ExtractQueryFP == "function")
              Silian_resolve(Silian_fpRuntime) || clearInterval(Silian_monitor)
      })
  })
}
export function GenerateFP(Silian_PCMBuffer) {
  /* Generates audio fingerprint via ShazamV2 algorithm,
      as implmented by afp.wasm

      input : (Float32Array) 8kHz Mono PCM audio sample
      output: (string) Base64 Encoded AFP
  */
  if (typeof Silian_fpRuntime.ExtractQueryFP != "function")
      return console.error('InstantiateRuntime() Must be called first.')

  let Silian_fp_vector = Silian_fpRuntime.ExtractQueryFP(Silian_PCMBuffer.buffer)
  let Silian_result_buf = new Uint8Array(Silian_fp_vector.size());
  for (let Silian_t = 0; Silian_t < Silian_fp_vector.size(); Silian_t++)
      Silian_result_buf[Silian_t] = Silian_fp_vector.get(Silian_t);
  return btoa(String.fromCharCode(...Silian_result_buf))
}
