"use strict";
Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
const joinLocalRoom = require("./joinLocalRoom-1AOqH0eP.cjs");
const updateParticipantAudioDecibels = require("./updateParticipantAudioDecibels-CEdPwKRx.cjs");
const joinRoomOnMediaSFU = require("./joinRoomOnMediaSFU-PaQqqOIj.cjs");
const prepopulateUserMedia_engine = require("./prepopulateUserMedia.engine-C0IUI35G.cjs");
const openChosenDevice = require("./openChosenDevice-tjjWjMUO.cjs");
const getParticipantMedia = require("./getParticipantMedia-B9RqeKx2.cjs");
const methods_index = require("./methods/index.cjs");
const saveSingleListenChoices = async ({
  socket,
  roomName,
  everyone,
  before,
  wanted,
  timeoutMs = 1e4
}) => {
  if (everyone) {
    await new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error("No answer from the server. Please try again.")), timeoutMs);
      socket.emit("translation:setDefaultListenLanguage", { roomName, language: null }, (answer) => {
        clearTimeout(timer);
        if (answer?.success) resolve();
        else reject(new Error(answer?.remainingSeconds ? `Please wait ${answer.remainingSeconds} seconds before changing listen language` : "Failed to save settings"));
      });
    });
  }
  wanted.forEach((language, speakerId) => {
    const previous = before.get(speakerId);
    if (previous === language && !everyone) return;
    if (previous && previous !== language) socket.emit("translation:unsubscribe", { roomName, speakerId, language: previous });
    socket.emit("translation:subscribe", { roomName, speakerId, language });
  });
  before.forEach((language, speakerId) => {
    if (!wanted.has(speakerId)) socket.emit("translation:unsubscribe", { roomName, speakerId, language });
  });
};
var commonjsGlobal = typeof globalThis !== "undefined" ? globalThis : typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : typeof self !== "undefined" ? self : {};
var selfie_segmentation = {};
var hasRequiredSelfie_segmentation;
function requireSelfie_segmentation() {
  if (hasRequiredSelfie_segmentation) return selfie_segmentation;
  hasRequiredSelfie_segmentation = 1;
  (function() {
    var x;
    function aa(a) {
      var b = 0;
      return function() {
        return b < a.length ? { done: false, value: a[b++] } : { done: true };
      };
    }
    var ba = "function" == typeof Object.defineProperties ? Object.defineProperty : function(a, b, c) {
      if (a == Array.prototype || a == Object.prototype) return a;
      a[b] = c.value;
      return a;
    };
    function ca(a) {
      a = ["object" == typeof globalThis && globalThis, a, "object" == typeof window && window, "object" == typeof self && self, "object" == typeof commonjsGlobal && commonjsGlobal];
      for (var b = 0; b < a.length; ++b) {
        var c = a[b];
        if (c && c.Math == Math) return c;
      }
      throw Error("Cannot find global object");
    }
    var y = ca(this);
    function z(a, b) {
      if (b) a: {
        var c = y;
        a = a.split(".");
        for (var d = 0; d < a.length - 1; d++) {
          var e = a[d];
          if (!(e in c)) break a;
          c = c[e];
        }
        a = a[a.length - 1];
        d = c[a];
        b = b(d);
        b != d && null != b && ba(c, a, { configurable: true, writable: true, value: b });
      }
    }
    z("Symbol", function(a) {
      function b(g) {
        if (this instanceof b) throw new TypeError("Symbol is not a constructor");
        return new c(d + (g || "") + "_" + e++, g);
      }
      function c(g, f) {
        this.h = g;
        ba(this, "description", { configurable: true, writable: true, value: f });
      }
      if (a) return a;
      c.prototype.toString = function() {
        return this.h;
      };
      var d = "jscomp_symbol_" + (1e9 * Math.random() >>> 0) + "_", e = 0;
      return b;
    });
    z("Symbol.iterator", function(a) {
      if (a) return a;
      a = Symbol("Symbol.iterator");
      for (var b = "Array Int8Array Uint8Array Uint8ClampedArray Int16Array Uint16Array Int32Array Uint32Array Float32Array Float64Array".split(" "), c = 0; c < b.length; c++) {
        var d = y[b[c]];
        "function" === typeof d && "function" != typeof d.prototype[a] && ba(d.prototype, a, { configurable: true, writable: true, value: function() {
          return da(aa(this));
        } });
      }
      return a;
    });
    function da(a) {
      a = { next: a };
      a[Symbol.iterator] = function() {
        return this;
      };
      return a;
    }
    function A(a) {
      var b = "undefined" != typeof Symbol && Symbol.iterator && a[Symbol.iterator];
      return b ? b.call(a) : { next: aa(a) };
    }
    function ea(a) {
      if (!(a instanceof Array)) {
        a = A(a);
        for (var b, c = []; !(b = a.next()).done; ) c.push(b.value);
        a = c;
      }
      return a;
    }
    var fa = "function" == typeof Object.assign ? Object.assign : function(a, b) {
      for (var c = 1; c < arguments.length; c++) {
        var d = arguments[c];
        if (d) for (var e in d) Object.prototype.hasOwnProperty.call(d, e) && (a[e] = d[e]);
      }
      return a;
    };
    z("Object.assign", function(a) {
      return a || fa;
    });
    var ha = "function" == typeof Object.create ? Object.create : function(a) {
      function b() {
      }
      b.prototype = a;
      return new b();
    }, ia;
    if ("function" == typeof Object.setPrototypeOf) ia = Object.setPrototypeOf;
    else {
      var ja;
      a: {
        var ka = { a: true }, la = {};
        try {
          la.__proto__ = ka;
          ja = la.a;
          break a;
        } catch (a) {
        }
        ja = false;
      }
      ia = ja ? function(a, b) {
        a.__proto__ = b;
        if (a.__proto__ !== b) throw new TypeError(a + " is not extensible");
        return a;
      } : null;
    }
    var ma = ia;
    function na(a, b) {
      a.prototype = ha(b.prototype);
      a.prototype.constructor = a;
      if (ma) ma(a, b);
      else for (var c in b) if ("prototype" != c) if (Object.defineProperties) {
        var d = Object.getOwnPropertyDescriptor(b, c);
        d && Object.defineProperty(a, c, d);
      } else a[c] = b[c];
      a.za = b.prototype;
    }
    function oa() {
      this.m = false;
      this.j = null;
      this.i = void 0;
      this.h = 1;
      this.v = this.s = 0;
      this.l = null;
    }
    function pa(a) {
      if (a.m) throw new TypeError("Generator is already running");
      a.m = true;
    }
    oa.prototype.u = function(a) {
      this.i = a;
    };
    function qa(a, b) {
      a.l = { ma: b, na: true };
      a.h = a.s || a.v;
    }
    oa.prototype.return = function(a) {
      this.l = { return: a };
      this.h = this.v;
    };
    function D(a, b, c) {
      a.h = c;
      return { value: b };
    }
    function ra(a) {
      this.h = new oa();
      this.i = a;
    }
    function sa(a, b) {
      pa(a.h);
      var c = a.h.j;
      if (c) return ta(a, "return" in c ? c["return"] : function(d) {
        return { value: d, done: true };
      }, b, a.h.return);
      a.h.return(b);
      return ua(a);
    }
    function ta(a, b, c, d) {
      try {
        var e = b.call(a.h.j, c);
        if (!(e instanceof Object)) throw new TypeError("Iterator result " + e + " is not an object");
        if (!e.done) return a.h.m = false, e;
        var g = e.value;
      } catch (f) {
        return a.h.j = null, qa(a.h, f), ua(a);
      }
      a.h.j = null;
      d.call(a.h, g);
      return ua(a);
    }
    function ua(a) {
      for (; a.h.h; ) try {
        var b = a.i(a.h);
        if (b) return a.h.m = false, { value: b.value, done: false };
      } catch (c) {
        a.h.i = void 0, qa(a.h, c);
      }
      a.h.m = false;
      if (a.h.l) {
        b = a.h.l;
        a.h.l = null;
        if (b.na) throw b.ma;
        return { value: b.return, done: true };
      }
      return { value: void 0, done: true };
    }
    function va(a) {
      this.next = function(b) {
        pa(a.h);
        a.h.j ? b = ta(a, a.h.j.next, b, a.h.u) : (a.h.u(b), b = ua(a));
        return b;
      };
      this.throw = function(b) {
        pa(a.h);
        a.h.j ? b = ta(a, a.h.j["throw"], b, a.h.u) : (qa(a.h, b), b = ua(a));
        return b;
      };
      this.return = function(b) {
        return sa(a, b);
      };
      this[Symbol.iterator] = function() {
        return this;
      };
    }
    function wa(a) {
      function b(d) {
        return a.next(d);
      }
      function c(d) {
        return a.throw(d);
      }
      return new Promise(function(d, e) {
        function g(f) {
          f.done ? d(f.value) : Promise.resolve(f.value).then(b, c).then(g, e);
        }
        g(a.next());
      });
    }
    function E(a) {
      return wa(new va(new ra(a)));
    }
    z("Promise", function(a) {
      function b(f) {
        this.i = 0;
        this.j = void 0;
        this.h = [];
        this.u = false;
        var h = this.l();
        try {
          f(h.resolve, h.reject);
        } catch (k) {
          h.reject(k);
        }
      }
      function c() {
        this.h = null;
      }
      function d(f) {
        return f instanceof b ? f : new b(function(h) {
          h(f);
        });
      }
      if (a) return a;
      c.prototype.i = function(f) {
        if (null == this.h) {
          this.h = [];
          var h = this;
          this.j(function() {
            h.m();
          });
        }
        this.h.push(f);
      };
      var e = y.setTimeout;
      c.prototype.j = function(f) {
        e(f, 0);
      };
      c.prototype.m = function() {
        for (; this.h && this.h.length; ) {
          var f = this.h;
          this.h = [];
          for (var h = 0; h < f.length; ++h) {
            var k = f[h];
            f[h] = null;
            try {
              k();
            } catch (l) {
              this.l(l);
            }
          }
        }
        this.h = null;
      };
      c.prototype.l = function(f) {
        this.j(function() {
          throw f;
        });
      };
      b.prototype.l = function() {
        function f(l) {
          return function(m) {
            k || (k = true, l.call(h, m));
          };
        }
        var h = this, k = false;
        return { resolve: f(this.I), reject: f(this.m) };
      };
      b.prototype.I = function(f) {
        if (f === this) this.m(new TypeError("A Promise cannot resolve to itself"));
        else if (f instanceof b) this.L(f);
        else {
          a: switch (typeof f) {
            case "object":
              var h = null != f;
              break a;
            case "function":
              h = true;
              break a;
            default:
              h = false;
          }
          h ? this.F(f) : this.s(f);
        }
      };
      b.prototype.F = function(f) {
        var h = void 0;
        try {
          h = f.then;
        } catch (k) {
          this.m(k);
          return;
        }
        "function" == typeof h ? this.M(h, f) : this.s(f);
      };
      b.prototype.m = function(f) {
        this.v(2, f);
      };
      b.prototype.s = function(f) {
        this.v(1, f);
      };
      b.prototype.v = function(f, h) {
        if (0 != this.i) throw Error("Cannot settle(" + f + ", " + h + "): Promise already settled in state" + this.i);
        this.i = f;
        this.j = h;
        2 === this.i && this.K();
        this.H();
      };
      b.prototype.K = function() {
        var f = this;
        e(function() {
          if (f.D()) {
            var h = y.console;
            "undefined" !== typeof h && h.error(f.j);
          }
        }, 1);
      };
      b.prototype.D = function() {
        if (this.u) return false;
        var f = y.CustomEvent, h = y.Event, k = y.dispatchEvent;
        if ("undefined" === typeof k) return true;
        "function" === typeof f ? f = new f("unhandledrejection", { cancelable: true }) : "function" === typeof h ? f = new h("unhandledrejection", { cancelable: true }) : (f = y.document.createEvent("CustomEvent"), f.initCustomEvent("unhandledrejection", false, true, f));
        f.promise = this;
        f.reason = this.j;
        return k(f);
      };
      b.prototype.H = function() {
        if (null != this.h) {
          for (var f = 0; f < this.h.length; ++f) g.i(this.h[f]);
          this.h = null;
        }
      };
      var g = new c();
      b.prototype.L = function(f) {
        var h = this.l();
        f.T(h.resolve, h.reject);
      };
      b.prototype.M = function(f, h) {
        var k = this.l();
        try {
          f.call(h, k.resolve, k.reject);
        } catch (l) {
          k.reject(l);
        }
      };
      b.prototype.then = function(f, h) {
        function k(p, n) {
          return "function" == typeof p ? function(q) {
            try {
              l(p(q));
            } catch (t) {
              m(t);
            }
          } : n;
        }
        var l, m, r = new b(function(p, n) {
          l = p;
          m = n;
        });
        this.T(k(f, l), k(h, m));
        return r;
      };
      b.prototype.catch = function(f) {
        return this.then(void 0, f);
      };
      b.prototype.T = function(f, h) {
        function k() {
          switch (l.i) {
            case 1:
              f(l.j);
              break;
            case 2:
              h(l.j);
              break;
            default:
              throw Error("Unexpected state: " + l.i);
          }
        }
        var l = this;
        null == this.h ? g.i(k) : this.h.push(k);
        this.u = true;
      };
      b.resolve = d;
      b.reject = function(f) {
        return new b(function(h, k) {
          k(f);
        });
      };
      b.race = function(f) {
        return new b(function(h, k) {
          for (var l = A(f), m = l.next(); !m.done; m = l.next()) d(m.value).T(h, k);
        });
      };
      b.all = function(f) {
        var h = A(f), k = h.next();
        return k.done ? d([]) : new b(function(l, m) {
          function r(q) {
            return function(t) {
              p[q] = t;
              n--;
              0 == n && l(p);
            };
          }
          var p = [], n = 0;
          do
            p.push(void 0), n++, d(k.value).T(r(p.length - 1), m), k = h.next();
          while (!k.done);
        });
      };
      return b;
    });
    function xa(a, b) {
      a instanceof String && (a += "");
      var c = 0, d = false, e = { next: function() {
        if (!d && c < a.length) {
          var g = c++;
          return { value: b(g, a[g]), done: false };
        }
        d = true;
        return { done: true, value: void 0 };
      } };
      e[Symbol.iterator] = function() {
        return e;
      };
      return e;
    }
    z("Array.prototype.keys", function(a) {
      return a ? a : function() {
        return xa(this, function(b) {
          return b;
        });
      };
    });
    z("Array.prototype.fill", function(a) {
      return a ? a : function(b, c, d) {
        var e = this.length || 0;
        0 > c && (c = Math.max(0, e + c));
        if (null == d || d > e) d = e;
        d = Number(d);
        0 > d && (d = Math.max(0, e + d));
        for (c = Number(c || 0); c < d; c++) this[c] = b;
        return this;
      };
    });
    function F(a) {
      return a ? a : Array.prototype.fill;
    }
    z("Int8Array.prototype.fill", F);
    z("Uint8Array.prototype.fill", F);
    z("Uint8ClampedArray.prototype.fill", F);
    z("Int16Array.prototype.fill", F);
    z("Uint16Array.prototype.fill", F);
    z("Int32Array.prototype.fill", F);
    z("Uint32Array.prototype.fill", F);
    z("Float32Array.prototype.fill", F);
    z("Float64Array.prototype.fill", F);
    z("Object.is", function(a) {
      return a ? a : function(b, c) {
        return b === c ? 0 !== b || 1 / b === 1 / c : b !== b && c !== c;
      };
    });
    z("Array.prototype.includes", function(a) {
      return a ? a : function(b, c) {
        var d = this;
        d instanceof String && (d = String(d));
        var e = d.length;
        c = c || 0;
        for (0 > c && (c = Math.max(c + e, 0)); c < e; c++) {
          var g = d[c];
          if (g === b || Object.is(g, b)) return true;
        }
        return false;
      };
    });
    z("String.prototype.includes", function(a) {
      return a ? a : function(b, c) {
        if (null == this) throw new TypeError("The 'this' value for String.prototype.includes must not be null or undefined");
        if (b instanceof RegExp) throw new TypeError("First argument to String.prototype.includes must not be a regular expression");
        return -1 !== this.indexOf(b, c || 0);
      };
    });
    var ya = this || self;
    function Aa(a, b) {
      a = a.split(".");
      var c = ya;
      a[0] in c || "undefined" == typeof c.execScript || c.execScript("var " + a[0]);
      for (var d; a.length && (d = a.shift()); ) a.length || void 0 === b ? c[d] && c[d] !== Object.prototype[d] ? c = c[d] : c = c[d] = {} : c[d] = b;
    }
    function Ba(a) {
      var b;
      a: {
        if (b = ya.navigator) {
          if (b = b.userAgent) break a;
        }
        b = "";
      }
      return -1 != b.indexOf(a);
    }
    var Ca = Array.prototype.map ? function(a, b) {
      return Array.prototype.map.call(a, b, void 0);
    } : function(a, b) {
      for (var c = a.length, d = Array(c), e = "string" === typeof a ? a.split("") : a, g = 0; g < c; g++) g in e && (d[g] = b.call(void 0, e[g], g, a));
      return d;
    };
    var Da = {}, Ea = null;
    function Fa(a) {
      var b = a.length, c = 3 * b / 4;
      c % 3 ? c = Math.floor(c) : -1 != "=.".indexOf(a[b - 1]) && (c = -1 != "=.".indexOf(a[b - 2]) ? c - 2 : c - 1);
      var d = new Uint8Array(c), e = 0;
      Ga(a, function(g) {
        d[e++] = g;
      });
      return e !== c ? d.subarray(0, e) : d;
    }
    function Ga(a, b) {
      function c(k) {
        for (; d < a.length; ) {
          var l = a.charAt(d++), m = Ea[l];
          if (null != m) return m;
          if (!/^[\s\xa0]*$/.test(l)) throw Error("Unknown base64 encoding at char: " + l);
        }
        return k;
      }
      Ha();
      for (var d = 0; ; ) {
        var e = c(-1), g = c(0), f = c(64), h = c(64);
        if (64 === h && -1 === e) break;
        b(e << 2 | g >> 4);
        64 != f && (b(g << 4 & 240 | f >> 2), 64 != h && b(f << 6 & 192 | h));
      }
    }
    function Ha() {
      if (!Ea) {
        Ea = {};
        for (var a = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""), b = ["+/=", "+/", "-_=", "-_.", "-_"], c = 0; 5 > c; c++) {
          var d = a.concat(b[c].split(""));
          Da[c] = d;
          for (var e = 0; e < d.length; e++) {
            var g = d[e];
            void 0 === Ea[g] && (Ea[g] = e);
          }
        }
      }
    }
    var Ia = "undefined" !== typeof Uint8Array, Ja = !(Ba("Trident") || Ba("MSIE")) && "function" === typeof ya.btoa;
    function Ka(a) {
      if (!Ja) {
        var b;
        void 0 === b && (b = 0);
        Ha();
        b = Da[b];
        for (var c = Array(Math.floor(a.length / 3)), d = b[64] || "", e = 0, g = 0; e < a.length - 2; e += 3) {
          var f = a[e], h = a[e + 1], k = a[e + 2], l = b[f >> 2];
          f = b[(f & 3) << 4 | h >> 4];
          h = b[(h & 15) << 2 | k >> 6];
          k = b[k & 63];
          c[g++] = l + f + h + k;
        }
        l = 0;
        k = d;
        switch (a.length - e) {
          case 2:
            l = a[e + 1], k = b[(l & 15) << 2] || d;
          case 1:
            a = a[e], c[g] = b[a >> 2] + b[(a & 3) << 4 | l >> 4] + k + d;
        }
        return c.join("");
      }
      for (b = ""; 10240 < a.length; ) b += String.fromCharCode.apply(null, a.subarray(0, 10240)), a = a.subarray(10240);
      b += String.fromCharCode.apply(
        null,
        a
      );
      return btoa(b);
    }
    var La = RegExp("[-_.]", "g");
    function Ma(a) {
      switch (a) {
        case "-":
          return "+";
        case "_":
          return "/";
        case ".":
          return "=";
        default:
          return "";
      }
    }
    function Na(a) {
      if (!Ja) return Fa(a);
      La.test(a) && (a = a.replace(La, Ma));
      a = atob(a);
      for (var b = new Uint8Array(a.length), c = 0; c < a.length; c++) b[c] = a.charCodeAt(c);
      return b;
    }
    var Oa;
    function Pa() {
      return Oa || (Oa = new Uint8Array(0));
    }
    var Qa = {};
    var Ra = "function" === typeof Uint8Array.prototype.slice, G = 0, H = 0;
    function Sa(a) {
      var b = 0 > a;
      a = Math.abs(a);
      var c = a >>> 0;
      a = Math.floor((a - c) / 4294967296);
      b && (c = A(Ta(c, a)), b = c.next().value, a = c.next().value, c = b);
      G = c >>> 0;
      H = a >>> 0;
    }
    var Ua = "function" === typeof BigInt;
    function Ta(a, b) {
      b = ~b;
      a ? a = ~a + 1 : b += 1;
      return [a, b];
    }
    function Va(a, b) {
      this.i = a >>> 0;
      this.h = b >>> 0;
    }
    function Wa(a) {
      if (!a) return Xa || (Xa = new Va(0, 0));
      if (!/^-?\d+$/.test(a)) return null;
      if (16 > a.length) Sa(Number(a));
      else if (Ua) a = BigInt(a), G = Number(a & BigInt(4294967295)) >>> 0, H = Number(a >> BigInt(32) & BigInt(4294967295));
      else {
        var b = +("-" === a[0]);
        H = G = 0;
        for (var c = a.length, d = b, e = (c - b) % 6 + b; e <= c; d = e, e += 6) d = Number(a.slice(d, e)), H *= 1e6, G = 1e6 * G + d, 4294967296 <= G && (H += G / 4294967296 | 0, G %= 4294967296);
        b && (b = A(Ta(G, H)), a = b.next().value, b = b.next().value, G = a, H = b);
      }
      return new Va(G, H);
    }
    var Xa;
    function Ya(a, b) {
      return Error("Invalid wire type: " + a + " (at position " + b + ")");
    }
    function Za() {
      return Error("Failed to read varint, encoding is invalid.");
    }
    function $a(a, b) {
      return Error("Tried to read past the end of the data " + b + " > " + a);
    }
    function K() {
      throw Error("Invalid UTF8");
    }
    function ab(a, b) {
      b = String.fromCharCode.apply(null, b);
      return null == a ? b : a + b;
    }
    var bb = void 0, cb, db = "undefined" !== typeof TextDecoder, eb, fb = "undefined" !== typeof TextEncoder;
    var gb;
    function hb(a) {
      if (a !== Qa) throw Error("illegal external caller");
    }
    function ib(a, b) {
      hb(b);
      this.V = a;
      if (null != a && 0 === a.length) throw Error("ByteString should be constructed with non-empty values");
    }
    function jb() {
      return gb || (gb = new ib(null, Qa));
    }
    function kb(a) {
      hb(Qa);
      var b = a.V;
      b = null == b || Ia && null != b && b instanceof Uint8Array ? b : "string" === typeof b ? Na(b) : null;
      return null == b ? b : a.V = b;
    }
    function lb(a) {
      if ("string" === typeof a) return { buffer: Na(a), C: false };
      if (Array.isArray(a)) return { buffer: new Uint8Array(a), C: false };
      if (a.constructor === Uint8Array) return { buffer: a, C: false };
      if (a.constructor === ArrayBuffer) return { buffer: new Uint8Array(a), C: false };
      if (a.constructor === ib) return { buffer: kb(a) || Pa(), C: true };
      if (a instanceof Uint8Array) return { buffer: new Uint8Array(a.buffer, a.byteOffset, a.byteLength), C: false };
      throw Error("Type not convertible to a Uint8Array, expected a Uint8Array, an ArrayBuffer, a base64 encoded string, a ByteString or an Array of numbers");
    }
    function mb(a, b) {
      this.i = null;
      this.m = false;
      this.h = this.j = this.l = 0;
      nb(this, a, b);
    }
    function nb(a, b, c) {
      c = void 0 === c ? {} : c;
      a.S = void 0 === c.S ? false : c.S;
      b && (b = lb(b), a.i = b.buffer, a.m = b.C, a.l = 0, a.j = a.i.length, a.h = a.l);
    }
    mb.prototype.reset = function() {
      this.h = this.l;
    };
    function L(a, b) {
      a.h = b;
      if (b > a.j) throw $a(a.j, b);
    }
    function ob(a) {
      var b = a.i, c = a.h, d = b[c++], e = d & 127;
      if (d & 128 && (d = b[c++], e |= (d & 127) << 7, d & 128 && (d = b[c++], e |= (d & 127) << 14, d & 128 && (d = b[c++], e |= (d & 127) << 21, d & 128 && (d = b[c++], e |= d << 28, d & 128 && b[c++] & 128 && b[c++] & 128 && b[c++] & 128 && b[c++] & 128 && b[c++] & 128))))) throw Za();
      L(a, c);
      return e;
    }
    function pb(a, b) {
      if (0 > b) throw Error("Tried to read a negative byte length: " + b);
      var c = a.h, d = c + b;
      if (d > a.j) throw $a(b, a.j - c);
      a.h = d;
      return c;
    }
    var qb = [];
    function rb() {
      this.h = [];
    }
    rb.prototype.length = function() {
      return this.h.length;
    };
    rb.prototype.end = function() {
      var a = this.h;
      this.h = [];
      return a;
    };
    function sb(a, b, c) {
      for (; 0 < c || 127 < b; ) a.h.push(b & 127 | 128), b = (b >>> 7 | c << 25) >>> 0, c >>>= 7;
      a.h.push(b);
    }
    function M(a, b) {
      for (; 127 < b; ) a.h.push(b & 127 | 128), b >>>= 7;
      a.h.push(b);
    }
    function tb(a, b) {
      if (qb.length) {
        var c = qb.pop();
        nb(c, a, b);
        a = c;
      } else a = new mb(a, b);
      this.h = a;
      this.j = this.h.h;
      this.i = this.l = -1;
      this.setOptions(b);
    }
    tb.prototype.setOptions = function(a) {
      a = void 0 === a ? {} : a;
      this.ca = void 0 === a.ca ? false : a.ca;
    };
    tb.prototype.reset = function() {
      this.h.reset();
      this.j = this.h.h;
      this.i = this.l = -1;
    };
    function ub(a) {
      var b = a.h;
      if (b.h == b.j) return false;
      a.j = a.h.h;
      var c = ob(a.h) >>> 0;
      b = c >>> 3;
      c &= 7;
      if (!(0 <= c && 5 >= c)) throw Ya(c, a.j);
      if (1 > b) throw Error("Invalid field number: " + b + " (at position " + a.j + ")");
      a.l = b;
      a.i = c;
      return true;
    }
    function vb(a) {
      switch (a.i) {
        case 0:
          if (0 != a.i) vb(a);
          else a: {
            a = a.h;
            for (var b = a.h, c = b + 10, d = a.i; b < c; ) if (0 === (d[b++] & 128)) {
              L(a, b);
              break a;
            }
            throw Za();
          }
          break;
        case 1:
          a = a.h;
          L(a, a.h + 8);
          break;
        case 2:
          2 != a.i ? vb(a) : (b = ob(a.h) >>> 0, a = a.h, L(a, a.h + b));
          break;
        case 5:
          a = a.h;
          L(a, a.h + 4);
          break;
        case 3:
          b = a.l;
          do {
            if (!ub(a)) throw Error("Unmatched start-group tag: stream EOF");
            if (4 == a.i) {
              if (a.l != b) throw Error("Unmatched end-group tag");
              break;
            }
            vb(a);
          } while (1);
          break;
        default:
          throw Ya(a.i, a.j);
      }
    }
    var wb = [];
    function xb() {
      this.j = [];
      this.i = 0;
      this.h = new rb();
    }
    function N(a, b) {
      0 !== b.length && (a.j.push(b), a.i += b.length);
    }
    function yb(a, b) {
      if (b = b.R) {
        N(a, a.h.end());
        for (var c = 0; c < b.length; c++) N(a, kb(b[c]) || Pa());
      }
    }
    var O = "function" === typeof Symbol && "symbol" === typeof Symbol() ? Symbol() : void 0;
    function P(a, b) {
      if (O) return a[O] |= b;
      if (void 0 !== a.A) return a.A |= b;
      Object.defineProperties(a, { A: { value: b, configurable: true, writable: true, enumerable: false } });
      return b;
    }
    function zb(a, b) {
      O ? a[O] && (a[O] &= ~b) : void 0 !== a.A && (a.A &= ~b);
    }
    function Q(a) {
      var b;
      O ? b = a[O] : b = a.A;
      return null == b ? 0 : b;
    }
    function R(a, b) {
      O ? a[O] = b : void 0 !== a.A ? a.A = b : Object.defineProperties(a, { A: { value: b, configurable: true, writable: true, enumerable: false } });
    }
    function Ab(a) {
      P(a, 1);
      return a;
    }
    function Bb(a, b) {
      R(b, (a | 0) & -51);
    }
    function Cb(a, b) {
      R(b, (a | 18) & -41);
    }
    var Db = {};
    function Eb(a) {
      return null !== a && "object" === typeof a && !Array.isArray(a) && a.constructor === Object;
    }
    var Fb, Gb = [];
    R(Gb, 23);
    Fb = Object.freeze(Gb);
    function Hb(a) {
      if (Q(a.o) & 2) throw Error("Cannot mutate an immutable Message");
    }
    function Ib(a) {
      var b = a.length;
      (b = b ? a[b - 1] : void 0) && Eb(b) ? b.g = 1 : (b = {}, a.push((b.g = 1, b)));
    }
    function Jb(a) {
      var b = a.i + a.G;
      return a.B || (a.B = a.o[b] = {});
    }
    function S(a, b) {
      return -1 === b ? null : b >= a.i ? a.B ? a.B[b] : void 0 : a.o[b + a.G];
    }
    function U(a, b, c, d) {
      Hb(a);
      Kb(a, b, c, d);
    }
    function Kb(a, b, c, d) {
      a.j && (a.j = void 0);
      b >= a.i || d ? Jb(a)[b] = c : (a.o[b + a.G] = c, (a = a.B) && b in a && delete a[b]);
    }
    function Lb(a, b, c, d) {
      var e = S(a, b);
      Array.isArray(e) || (e = Fb);
      var g = Q(e);
      g & 1 || Ab(e);
      if (d) g & 2 || P(e, 2), c & 1 || Object.freeze(e);
      else {
        d = !(c & 2);
        var f = g & 2;
        c & 1 || !f ? d && g & 16 && !f && zb(e, 16) : (e = Ab(Array.prototype.slice.call(e)), Kb(a, b, e));
      }
      return e;
    }
    function Mb(a, b) {
      var c = S(a, b);
      var d = null == c ? c : "number" === typeof c || "NaN" === c || "Infinity" === c || "-Infinity" === c ? Number(c) : void 0;
      null != d && d !== c && Kb(a, b, d);
      return d;
    }
    function Nb(a, b, c, d, e) {
      a.h || (a.h = {});
      var g = a.h[c], f = Lb(a, c, 3, e);
      if (!g) {
        var h = f;
        g = [];
        var k = !!(Q(a.o) & 16);
        f = !!(Q(h) & 2);
        var l = h;
        !e && f && (h = Array.prototype.slice.call(h));
        for (var m = f, r = 0; r < h.length; r++) {
          var p = h[r];
          var n = b, q = false;
          q = void 0 === q ? false : q;
          p = Array.isArray(p) ? new n(p) : q ? new n() : void 0;
          if (void 0 !== p) {
            n = p.o;
            var t = q = Q(n);
            f && (t |= 2);
            k && (t |= 16);
            t != q && R(n, t);
            n = t;
            m = m || !!(2 & n);
            g.push(p);
          }
        }
        a.h[c] = g;
        k = Q(h);
        b = k | 33;
        b = m ? b & -9 : b | 8;
        k != b && (m = h, Object.isFrozen(m) && (m = Array.prototype.slice.call(m)), R(m, b), h = m);
        l !== h && Kb(
          a,
          c,
          h
        );
        (e || d && f) && P(g, 2);
        d && Object.freeze(g);
        return g;
      }
      e || (e = Object.isFrozen(g), d && !e ? Object.freeze(g) : !d && e && (g = Array.prototype.slice.call(g), a.h[c] = g));
      return g;
    }
    function Ob(a, b, c) {
      var d = !!(Q(a.o) & 2);
      b = Nb(a, b, c, d, d);
      a = Lb(a, c, 3, d);
      if (!(d || Q(a) & 8)) {
        for (d = 0; d < b.length; d++) {
          c = b[d];
          if (Q(c.o) & 2) {
            var e = Pb(c, false);
            e.j = c;
          } else e = c;
          c !== e && (b[d] = e, a[d] = e.o);
        }
        P(a, 8);
      }
      return b;
    }
    function V(a, b, c) {
      if (null != c && "number" !== typeof c) throw Error("Value of float/double field must be a number|null|undefined, found " + typeof c + ": " + c);
      U(a, b, c);
    }
    function Qb(a, b, c, d, e) {
      Hb(a);
      var g = Nb(a, c, b, false, false);
      c = null != d ? d : new c();
      a = Lb(a, b, 2, false);
      void 0 != e ? (g.splice(e, 0, c), a.splice(e, 0, c.o)) : (g.push(c), a.push(c.o));
      c.C() && zb(a, 8);
      return c;
    }
    function Rb(a, b) {
      return null == a ? b : a;
    }
    function W(a, b, c) {
      c = void 0 === c ? 0 : c;
      return Rb(Mb(a, b), c);
    }
    var Sb;
    function Tb(a) {
      switch (typeof a) {
        case "number":
          return isFinite(a) ? a : String(a);
        case "object":
          if (a) if (Array.isArray(a)) {
            if (0 !== (Q(a) & 128)) return a = Array.prototype.slice.call(a), Ib(a), a;
          } else {
            if (Ia && null != a && a instanceof Uint8Array) return Ka(a);
            if (a instanceof ib) {
              var b = a.V;
              return null == b ? "" : "string" === typeof b ? b : a.V = Ka(b);
            }
          }
      }
      return a;
    }
    function Ub(a, b, c, d) {
      if (null != a) {
        if (Array.isArray(a)) a = Vb(a, b, c, void 0 !== d);
        else if (Eb(a)) {
          var e = {}, g;
          for (g in a) e[g] = Ub(a[g], b, c, d);
          a = e;
        } else a = b(a, d);
        return a;
      }
    }
    function Vb(a, b, c, d) {
      var e = Q(a);
      d = d ? !!(e & 16) : void 0;
      a = Array.prototype.slice.call(a);
      for (var g = 0; g < a.length; g++) a[g] = Ub(a[g], b, c, d);
      c(e, a);
      return a;
    }
    function Wb(a) {
      return a.ja === Db ? a.toJSON() : Tb(a);
    }
    function Xb(a, b) {
      a & 128 && Ib(b);
    }
    function Yb(a, b, c) {
      c = void 0 === c ? Cb : c;
      if (null != a) {
        if (Ia && a instanceof Uint8Array) return a.length ? new ib(new Uint8Array(a), Qa) : jb();
        if (Array.isArray(a)) {
          var d = Q(a);
          if (d & 2) return a;
          if (b && !(d & 32) && (d & 16 || 0 === d)) return R(a, d | 2), a;
          a = Vb(a, Yb, d & 4 ? Cb : c, true);
          b = Q(a);
          b & 4 && b & 2 && Object.freeze(a);
          return a;
        }
        return a.ja === Db ? Zb(a) : a;
      }
    }
    function $b(a, b, c, d, e, g, f) {
      if (a = a.h && a.h[c]) {
        d = Q(a);
        d & 2 ? d = a : (g = Ca(a, Zb), Cb(d, g), Object.freeze(g), d = g);
        Hb(b);
        f = null == d ? Fb : Ab([]);
        if (null != d) {
          g = !!d.length;
          for (a = 0; a < d.length; a++) {
            var h = d[a];
            g = g && !(Q(h.o) & 2);
            f[a] = h.o;
          }
          g = (g ? 8 : 0) | 1;
          a = Q(f);
          (a & g) !== g && (Object.isFrozen(f) && (f = Array.prototype.slice.call(f)), R(f, a | g));
          b.h || (b.h = {});
          b.h[c] = d;
        } else b.h && (b.h[c] = void 0);
        Kb(b, c, f, e);
      } else U(b, c, Yb(d, g, f), e);
    }
    function Zb(a) {
      if (Q(a.o) & 2) return a;
      a = Pb(a, true);
      P(a.o, 2);
      return a;
    }
    function Pb(a, b) {
      var c = a.o, d = [];
      P(d, 16);
      var e = a.constructor.h;
      e && d.push(e);
      e = a.B;
      if (e) {
        d.length = c.length;
        d.fill(void 0, d.length, c.length);
        var g = {};
        d[d.length - 1] = g;
      }
      0 !== (Q(c) & 128) && Ib(d);
      b = b || a.C() ? Cb : Bb;
      g = a.constructor;
      Sb = d;
      d = new g(d);
      Sb = void 0;
      a.R && (d.R = a.R.slice());
      g = !!(Q(c) & 16);
      for (var f = e ? c.length - 1 : c.length, h = 0; h < f; h++) $b(a, d, h - a.G, c[h], false, g, b);
      if (e) for (var k in e) $b(a, d, +k, e[k], true, g, b);
      return d;
    }
    function X(a, b, c) {
      null == a && (a = Sb);
      Sb = void 0;
      var d = this.constructor.i || 0, e = 0 < d, g = this.constructor.h, f = false;
      if (null == a) {
        a = g ? [g] : [];
        var h = 48;
        var k = true;
        e && (d = 0, h |= 128);
        R(a, h);
      } else {
        if (!Array.isArray(a)) throw Error();
        if (g && g !== a[0]) throw Error();
        var l = h = P(a, 0);
        if (k = 0 !== (16 & l)) (f = 0 !== (32 & l)) || (l |= 32);
        if (e) if (128 & l) d = 0;
        else {
          if (0 < a.length) {
            var m = a[a.length - 1];
            if (Eb(m) && "g" in m) {
              d = 0;
              l |= 128;
              delete m.g;
              var r = true, p;
              for (p in m) {
                r = false;
                break;
              }
              r && a.pop();
            }
          }
        }
        else if (128 & l) throw Error();
        h !== l && R(a, l);
      }
      this.G = (g ? 0 : -1) - d;
      this.h = void 0;
      this.o = a;
      a: {
        g = this.o.length;
        d = g - 1;
        if (g && (g = this.o[d], Eb(g))) {
          this.B = g;
          this.i = d - this.G;
          break a;
        }
        void 0 !== b && -1 < b ? (this.i = Math.max(b, d + 1 - this.G), this.B = void 0) : this.i = Number.MAX_VALUE;
      }
      if (!e && this.B && "g" in this.B) throw Error('Unexpected "g" flag in sparse object of message that is not a group type.');
      if (c) {
        b = k && !f && true;
        e = this.i;
        var n;
        for (k = 0; k < c.length; k++) f = c[k], f < e ? (f += this.G, (d = a[f]) ? ac(d, b) : a[f] = Fb) : (n || (n = Jb(this)), (d = n[f]) ? ac(d, b) : n[f] = Fb);
      }
    }
    X.prototype.toJSON = function() {
      return Vb(this.o, Wb, Xb);
    };
    X.prototype.C = function() {
      return !!(Q(this.o) & 2);
    };
    function ac(a, b) {
      if (Array.isArray(a)) {
        var c = Q(a), d = 1;
        !b || c & 2 || (d |= 16);
        (c & d) !== d && R(a, c | d);
      }
    }
    X.prototype.ja = Db;
    X.prototype.toString = function() {
      return this.o.toString();
    };
    function bc(a, b, c) {
      if (c) {
        var d = {}, e;
        for (e in c) {
          var g = c[e], f = g.ra;
          f || (d.J = g.xa || g.oa.W, g.ia ? (d.aa = cc(g.ia), f = /* @__PURE__ */ (function(h) {
            return function(k, l, m) {
              return h.J(k, l, m, h.aa);
            };
          })(d)) : g.ka ? (d.Z = dc(g.da.P, g.ka), f = /* @__PURE__ */ (function(h) {
            return function(k, l, m) {
              return h.J(k, l, m, h.Z);
            };
          })(d)) : f = d.J, g.ra = f);
          f(b, a, g.da);
          d = { J: d.J, aa: d.aa, Z: d.Z };
        }
      }
      yb(b, a);
    }
    var ec = Symbol();
    function fc(a, b, c) {
      return a[ec] || (a[ec] = function(d, e) {
        return b(d, e, c);
      });
    }
    function gc(a) {
      var b = a[ec];
      if (!b) {
        var c = hc(a);
        b = function(d, e) {
          return ic(d, e, c);
        };
        a[ec] = b;
      }
      return b;
    }
    function jc(a) {
      var b = a.ia;
      if (b) return gc(b);
      if (b = a.wa) return fc(a.da.P, b, a.ka);
    }
    function kc(a) {
      var b = jc(a), c = a.da, d = a.oa.U;
      return b ? function(e, g) {
        return d(e, g, c, b);
      } : function(e, g) {
        return d(e, g, c);
      };
    }
    function lc(a, b) {
      var c = a[b];
      "function" == typeof c && 0 === c.length && (c = c(), a[b] = c);
      return Array.isArray(c) && (mc in c || nc in c || 0 < c.length && "function" == typeof c[0]) ? c : void 0;
    }
    function oc(a, b, c, d, e, g) {
      b.P = a[0];
      var f = 1;
      if (a.length > f && "number" !== typeof a[f]) {
        var h = a[f++];
        c(b, h);
      }
      for (; f < a.length; ) {
        c = a[f++];
        for (var k = f + 1; k < a.length && "number" !== typeof a[k]; ) k++;
        h = a[f++];
        k -= f;
        switch (k) {
          case 0:
            d(b, c, h);
            break;
          case 1:
            (k = lc(a, f)) ? (f++, e(b, c, h, k)) : d(b, c, h, a[f++]);
            break;
          case 2:
            k = f++;
            k = lc(a, k);
            e(b, c, h, k, a[f++]);
            break;
          case 3:
            g(b, c, h, a[f++], a[f++], a[f++]);
            break;
          case 4:
            g(b, c, h, a[f++], a[f++], a[f++], a[f++]);
            break;
          default:
            throw Error("unexpected number of binary field arguments: " + k);
        }
      }
      return b;
    }
    var pc = Symbol();
    function cc(a) {
      var b = a[pc];
      if (!b) {
        var c = qc(a);
        b = function(d, e) {
          return rc(d, e, c);
        };
        a[pc] = b;
      }
      return b;
    }
    function dc(a, b) {
      var c = a[pc];
      c || (c = function(d, e) {
        return bc(d, e, b);
      }, a[pc] = c);
      return c;
    }
    var nc = Symbol();
    function sc(a, b) {
      a.push(b);
    }
    function tc(a, b, c) {
      a.push(b, c.W);
    }
    function uc(a, b, c, d) {
      var e = cc(d), g = qc(d).P, f = c.W;
      a.push(b, function(h, k, l) {
        return f(h, k, l, g, e);
      });
    }
    function vc(a, b, c, d, e, g) {
      var f = dc(d, g), h = c.W;
      a.push(b, function(k, l, m) {
        return h(k, l, m, d, f);
      });
    }
    function qc(a) {
      var b = a[nc];
      if (b) return b;
      b = oc(a, a[nc] = [], sc, tc, uc, vc);
      mc in a && nc in a && (a.length = 0);
      return b;
    }
    var mc = Symbol();
    function wc(a, b) {
      a[0] = b;
    }
    function xc(a, b, c, d) {
      var e = c.U;
      a[b] = d ? function(g, f, h) {
        return e(g, f, h, d);
      } : e;
    }
    function yc(a, b, c, d, e) {
      var g = c.U, f = gc(d), h = hc(d).P;
      a[b] = function(k, l, m) {
        return g(k, l, m, h, f, e);
      };
    }
    function zc(a, b, c, d, e, g, f) {
      var h = c.U, k = fc(d, e, g);
      a[b] = function(l, m, r) {
        return h(l, m, r, d, k, f);
      };
    }
    function hc(a) {
      var b = a[mc];
      if (b) return b;
      b = oc(a, a[mc] = {}, wc, xc, yc, zc);
      mc in a && nc in a && (a.length = 0);
      return b;
    }
    function ic(a, b, c) {
      for (; ub(b) && 4 != b.i; ) {
        var d = b.l, e = c[d];
        if (!e) {
          var g = c[0];
          g && (g = g[d]) && (e = c[d] = kc(g));
        }
        if (!e || !e(b, a, d)) {
          e = b;
          d = a;
          g = e.j;
          vb(e);
          var f = e;
          if (!f.ca) {
            e = f.h.h - g;
            f.h.h = g;
            f = f.h;
            if (0 == e) e = jb();
            else {
              g = pb(f, e);
              if (f.S && f.m) e = f.i.subarray(g, g + e);
              else {
                f = f.i;
                var h = g;
                e = g + e;
                e = h === e ? Pa() : Ra ? f.slice(h, e) : new Uint8Array(f.subarray(h, e));
              }
              e = 0 == e.length ? jb() : new ib(e, Qa);
            }
            (g = d.R) ? g.push(e) : d.R = [e];
          }
        }
      }
      return a;
    }
    function rc(a, b, c) {
      for (var d = c.length, e = 1 == d % 2, g = e ? 1 : 0; g < d; g += 2) (0, c[g + 1])(b, a, c[g]);
      bc(a, b, e ? c[0] : void 0);
    }
    function Ac(a, b) {
      return { U: a, W: b };
    }
    var Y = Ac(function(a, b, c) {
      if (5 !== a.i) return false;
      a = a.h;
      var d = a.i, e = a.h, g = d[e];
      var f = d[e + 1];
      var h = d[e + 2];
      d = d[e + 3];
      L(a, a.h + 4);
      f = (g << 0 | f << 8 | h << 16 | d << 24) >>> 0;
      a = 2 * (f >> 31) + 1;
      g = f >>> 23 & 255;
      f &= 8388607;
      U(b, c, 255 == g ? f ? NaN : Infinity * a : 0 == g ? a * Math.pow(2, -149) * f : a * Math.pow(2, g - 150) * (f + Math.pow(2, 23)));
      return true;
    }, function(a, b, c) {
      b = Mb(b, c);
      if (null != b) {
        M(a.h, 8 * c + 5);
        a = a.h;
        var d = +b;
        0 === d ? 0 < 1 / d ? G = H = 0 : (H = 0, G = 2147483648) : isNaN(d) ? (H = 0, G = 2147483647) : (d = (c = 0 > d ? -2147483648 : 0) ? -d : d, 34028234663852886e22 < d ? (H = 0, G = (c | 2139095040) >>> 0) : 11754943508222875e-54 > d ? (d = Math.round(d / Math.pow(2, -149)), H = 0, G = (c | d) >>> 0) : (b = Math.floor(Math.log(d) / Math.LN2), d *= Math.pow(2, -b), d = Math.round(8388608 * d), 16777216 <= d && ++b, H = 0, G = (c | b + 127 << 23 | d & 8388607) >>> 0));
        c = G;
        a.h.push(c >>> 0 & 255);
        a.h.push(c >>> 8 & 255);
        a.h.push(c >>> 16 & 255);
        a.h.push(c >>> 24 & 255);
      }
    }), Bc = Ac(function(a, b, c) {
      if (0 !== a.i) return false;
      var d = a.h, e = 0, g = a = 0, f = d.i, h = d.h;
      do {
        var k = f[h++];
        e |= (k & 127) << g;
        g += 7;
      } while (32 > g && k & 128);
      32 < g && (a |= (k & 127) >> 4);
      for (g = 3; 32 > g && k & 128; g += 7) k = f[h++], a |= (k & 127) << g;
      L(
        d,
        h
      );
      if (128 > k) {
        d = e >>> 0;
        k = a >>> 0;
        if (a = k & 2147483648) d = ~d + 1 >>> 0, k = ~k >>> 0, 0 == d && (k = k + 1 >>> 0);
        d = 4294967296 * k + (d >>> 0);
      } else throw Za();
      U(b, c, a ? -d : d);
      return true;
    }, function(a, b, c) {
      b = S(b, c);
      null != b && ("string" === typeof b && Wa(b), null != b && (M(a.h, 8 * c), "number" === typeof b ? (a = a.h, Sa(b), sb(a, G, H)) : (c = Wa(b), sb(a.h, c.i, c.h))));
    }), Cc = Ac(function(a, b, c) {
      if (0 !== a.i) return false;
      U(b, c, ob(a.h));
      return true;
    }, function(a, b, c) {
      b = S(b, c);
      if (null != b && null != b) if (M(a.h, 8 * c), a = a.h, c = b, 0 <= c) M(a, c);
      else {
        for (b = 0; 9 > b; b++) a.h.push(c & 127 | 128), c >>= 7;
        a.h.push(1);
      }
    }), Dc = Ac(function(a, b, c) {
      if (2 !== a.i) return false;
      var d = ob(a.h) >>> 0;
      a = a.h;
      var e = pb(a, d);
      a = a.i;
      if (db) {
        var g = a, f;
        (f = cb) || (f = cb = new TextDecoder("utf-8", { fatal: true }));
        a = e + d;
        g = 0 === e && a === g.length ? g : g.subarray(e, a);
        try {
          var h = f.decode(g);
        } catch (r) {
          if (void 0 === bb) {
            try {
              f.decode(new Uint8Array([128]));
            } catch (p) {
            }
            try {
              f.decode(new Uint8Array([97])), bb = true;
            } catch (p) {
              bb = false;
            }
          }
          !bb && (cb = void 0);
          throw r;
        }
      } else {
        h = e;
        d = h + d;
        e = [];
        for (var k = null, l, m; h < d; ) l = a[h++], 128 > l ? e.push(l) : 224 > l ? h >= d ? K() : (m = a[h++], 194 > l || 128 !== (m & 192) ? (h--, K()) : e.push((l & 31) << 6 | m & 63)) : 240 > l ? h >= d - 1 ? K() : (m = a[h++], 128 !== (m & 192) || 224 === l && 160 > m || 237 === l && 160 <= m || 128 !== ((g = a[h++]) & 192) ? (h--, K()) : e.push((l & 15) << 12 | (m & 63) << 6 | g & 63)) : 244 >= l ? h >= d - 2 ? K() : (m = a[h++], 128 !== (m & 192) || 0 !== (l << 28) + (m - 144) >> 30 || 128 !== ((g = a[h++]) & 192) || 128 !== ((f = a[h++]) & 192) ? (h--, K()) : (l = (l & 7) << 18 | (m & 63) << 12 | (g & 63) << 6 | f & 63, l -= 65536, e.push((l >> 10 & 1023) + 55296, (l & 1023) + 56320))) : K(), 8192 <= e.length && (k = ab(k, e), e.length = 0);
        h = ab(k, e);
      }
      U(b, c, h);
      return true;
    }, function(a, b, c) {
      b = S(b, c);
      if (null != b) {
        var d = false;
        d = void 0 === d ? false : d;
        if (fb) {
          if (d && /(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])/.test(b)) throw Error("Found an unpaired surrogate");
          b = (eb || (eb = new TextEncoder())).encode(b);
        } else {
          for (var e = 0, g = new Uint8Array(3 * b.length), f = 0; f < b.length; f++) {
            var h = b.charCodeAt(f);
            if (128 > h) g[e++] = h;
            else {
              if (2048 > h) g[e++] = h >> 6 | 192;
              else {
                if (55296 <= h && 57343 >= h) {
                  if (56319 >= h && f < b.length) {
                    var k = b.charCodeAt(++f);
                    if (56320 <= k && 57343 >= k) {
                      h = 1024 * (h - 55296) + k - 56320 + 65536;
                      g[e++] = h >> 18 | 240;
                      g[e++] = h >> 12 & 63 | 128;
                      g[e++] = h >> 6 & 63 | 128;
                      g[e++] = h & 63 | 128;
                      continue;
                    } else f--;
                  }
                  if (d) throw Error("Found an unpaired surrogate");
                  h = 65533;
                }
                g[e++] = h >> 12 | 224;
                g[e++] = h >> 6 & 63 | 128;
              }
              g[e++] = h & 63 | 128;
            }
          }
          b = e === g.length ? g : g.subarray(0, e);
        }
        M(a.h, 8 * c + 2);
        M(a.h, b.length);
        N(a, a.h.end());
        N(a, b);
      }
    }), Ec = Ac(function(a, b, c, d, e) {
      if (2 !== a.i) return false;
      b = Qb(b, c, d);
      c = a.h.j;
      d = ob(a.h) >>> 0;
      var g = a.h.h + d, f = g - c;
      0 >= f && (a.h.j = g, e(b, a, void 0, void 0, void 0), f = g - a.h.h);
      if (f) throw Error("Message parsing ended unexpectedly. Expected to read " + (d + " bytes, instead read " + (d - f) + " bytes, either the data ended unexpectedly or the message misreported its own length"));
      a.h.h = g;
      a.h.j = c;
      return true;
    }, function(a, b, c, d, e) {
      b = Ob(b, d, c);
      if (null != b) for (d = 0; d < b.length; d++) {
        var g = a;
        M(g.h, 8 * c + 2);
        var f = g.h.end();
        N(g, f);
        f.push(g.i);
        g = f;
        e(b[d], a);
        f = a;
        var h = g.pop();
        for (h = f.i + f.h.length() - h; 127 < h; ) g.push(h & 127 | 128), h >>>= 7, f.i++;
        g.push(h);
        f.i++;
      }
    });
    function Fc(a) {
      return function(b, c) {
        a: {
          if (wb.length) {
            var d = wb.pop();
            d.setOptions(c);
            nb(d.h, b, c);
            b = d;
          } else b = new tb(b, c);
          try {
            var e = hc(a);
            var g = ic(new e.P(), b, e);
            break a;
          } finally {
            e = b.h, e.i = null, e.m = false, e.l = 0, e.j = 0, e.h = 0, e.S = false, b.l = -1, b.i = -1, 100 > wb.length && wb.push(b);
          }
          g = void 0;
        }
        return g;
      };
    }
    function Gc(a) {
      return function() {
        var b = new xb();
        rc(this, b, qc(a));
        N(b, b.h.end());
        for (var c = new Uint8Array(b.i), d = b.j, e = d.length, g = 0, f = 0; f < e; f++) {
          var h = d[f];
          c.set(h, g);
          g += h.length;
        }
        b.j = [c];
        return c;
      };
    }
    function Z(a) {
      X.call(this, a);
    }
    na(Z, X);
    var Hc = [Z, 1, Cc, 2, Y, 3, Dc, 4, Dc];
    Z.prototype.l = Gc(Hc);
    function Ic(a) {
      X.call(this, a, -1, Jc);
    }
    na(Ic, X);
    Ic.prototype.addClassification = function(a, b) {
      Qb(this, 1, Z, a, b);
      return this;
    };
    var Jc = [1], Kc = Fc([Ic, 1, Ec, Hc]);
    function Lc(a) {
      X.call(this, a);
    }
    na(Lc, X);
    var Mc = [Lc, 1, Y, 2, Y, 3, Y, 4, Y, 5, Y];
    Lc.prototype.l = Gc(Mc);
    function Nc(a) {
      X.call(this, a, -1, Oc);
    }
    na(Nc, X);
    var Oc = [1], Pc = Fc([Nc, 1, Ec, Mc]);
    function Qc(a) {
      X.call(this, a);
    }
    na(Qc, X);
    var Rc = [Qc, 1, Y, 2, Y, 3, Y, 4, Y, 5, Y, 6, Bc], Sc = Fc(Rc);
    Qc.prototype.l = Gc(Rc);
    function Tc(a, b, c) {
      c = a.createShader(0 === c ? a.VERTEX_SHADER : a.FRAGMENT_SHADER);
      a.shaderSource(c, b);
      a.compileShader(c);
      if (!a.getShaderParameter(c, a.COMPILE_STATUS)) throw Error("Could not compile WebGL shader.\n\n" + a.getShaderInfoLog(c));
      return c;
    }
    function Uc(a) {
      return Ob(a, Z, 1).map(function(b) {
        var c = S(b, 1);
        return { index: null == c ? 0 : c, qa: W(b, 2), label: null != S(b, 3) ? Rb(S(b, 3), "") : void 0, displayName: null != S(b, 4) ? Rb(S(b, 4), "") : void 0 };
      });
    }
    function Vc(a) {
      return { x: W(a, 1), y: W(a, 2), z: W(a, 3), visibility: null != Mb(a, 4) ? W(a, 4) : void 0 };
    }
    function Wc(a, b) {
      this.i = a;
      this.h = b;
      this.m = 0;
    }
    function Xc(a, b, c) {
      Yc(a, b);
      if ("function" === typeof a.h.canvas.transferToImageBitmap) return Promise.resolve(a.h.canvas.transferToImageBitmap());
      if (c) return Promise.resolve(a.h.canvas);
      if ("function" === typeof createImageBitmap) return createImageBitmap(a.h.canvas);
      void 0 === a.j && (a.j = document.createElement("canvas"));
      return new Promise(function(d) {
        a.j.height = a.h.canvas.height;
        a.j.width = a.h.canvas.width;
        a.j.getContext("2d", {}).drawImage(a.h.canvas, 0, 0, a.h.canvas.width, a.h.canvas.height);
        d(a.j);
      });
    }
    function Yc(a, b) {
      var c = a.h;
      if (void 0 === a.s) {
        var d = Tc(c, "\n  attribute vec2 aVertex;\n  attribute vec2 aTex;\n  varying vec2 vTex;\n  void main(void) {\n    gl_Position = vec4(aVertex, 0.0, 1.0);\n    vTex = aTex;\n  }", 0), e = Tc(c, "\n  precision mediump float;\n  varying vec2 vTex;\n  uniform sampler2D sampler0;\n  void main(){\n    gl_FragColor = texture2D(sampler0, vTex);\n  }", 1), g = c.createProgram();
        c.attachShader(g, d);
        c.attachShader(g, e);
        c.linkProgram(g);
        if (!c.getProgramParameter(g, c.LINK_STATUS)) throw Error("Could not compile WebGL program.\n\n" + c.getProgramInfoLog(g));
        d = a.s = g;
        c.useProgram(d);
        e = c.getUniformLocation(d, "sampler0");
        a.l = { O: c.getAttribLocation(d, "aVertex"), N: c.getAttribLocation(d, "aTex"), ya: e };
        a.v = c.createBuffer();
        c.bindBuffer(c.ARRAY_BUFFER, a.v);
        c.enableVertexAttribArray(a.l.O);
        c.vertexAttribPointer(a.l.O, 2, c.FLOAT, false, 0, 0);
        c.bufferData(c.ARRAY_BUFFER, new Float32Array([-1, -1, -1, 1, 1, 1, 1, -1]), c.STATIC_DRAW);
        c.bindBuffer(c.ARRAY_BUFFER, null);
        a.u = c.createBuffer();
        c.bindBuffer(c.ARRAY_BUFFER, a.u);
        c.enableVertexAttribArray(a.l.N);
        c.vertexAttribPointer(
          a.l.N,
          2,
          c.FLOAT,
          false,
          0,
          0
        );
        c.bufferData(c.ARRAY_BUFFER, new Float32Array([0, 1, 0, 0, 1, 0, 1, 1]), c.STATIC_DRAW);
        c.bindBuffer(c.ARRAY_BUFFER, null);
        c.uniform1i(e, 0);
      }
      d = a.l;
      c.useProgram(a.s);
      c.canvas.width = b.width;
      c.canvas.height = b.height;
      c.viewport(0, 0, b.width, b.height);
      c.activeTexture(c.TEXTURE0);
      a.i.bindTexture2d(b.glName);
      c.enableVertexAttribArray(d.O);
      c.bindBuffer(c.ARRAY_BUFFER, a.v);
      c.vertexAttribPointer(d.O, 2, c.FLOAT, false, 0, 0);
      c.enableVertexAttribArray(d.N);
      c.bindBuffer(c.ARRAY_BUFFER, a.u);
      c.vertexAttribPointer(
        d.N,
        2,
        c.FLOAT,
        false,
        0,
        0
      );
      c.bindFramebuffer(c.DRAW_FRAMEBUFFER ? c.DRAW_FRAMEBUFFER : c.FRAMEBUFFER, null);
      c.clearColor(0, 0, 0, 0);
      c.clear(c.COLOR_BUFFER_BIT);
      c.colorMask(true, true, true, true);
      c.drawArrays(c.TRIANGLE_FAN, 0, 4);
      c.disableVertexAttribArray(d.O);
      c.disableVertexAttribArray(d.N);
      c.bindBuffer(c.ARRAY_BUFFER, null);
      a.i.bindTexture2d(0);
    }
    function Zc(a) {
      this.h = a;
    }
    var $c = new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 4, 1, 96, 0, 0, 3, 2, 1, 0, 10, 9, 1, 7, 0, 65, 0, 253, 15, 26, 11]);
    function ad(a, b) {
      return b + a;
    }
    function bd(a, b) {
      window[a] = b;
    }
    function cd(a) {
      var b = document.createElement("script");
      b.setAttribute("src", a);
      b.setAttribute("crossorigin", "anonymous");
      return new Promise(function(c) {
        b.addEventListener("load", function() {
          c();
        }, false);
        b.addEventListener("error", function() {
          c();
        }, false);
        document.body.appendChild(b);
      });
    }
    function dd() {
      return E(function(a) {
        switch (a.h) {
          case 1:
            return a.s = 2, D(a, WebAssembly.instantiate($c), 4);
          case 4:
            a.h = 3;
            a.s = 0;
            break;
          case 2:
            return a.s = 0, a.l = null, a.return(false);
          case 3:
            return a.return(true);
        }
      });
    }
    function ed(a) {
      this.h = a;
      this.listeners = {};
      this.l = {};
      this.L = {};
      this.s = {};
      this.v = {};
      this.M = this.u = this.ga = true;
      this.I = Promise.resolve();
      this.fa = "";
      this.D = {};
      this.locateFile = a && a.locateFile || ad;
      if ("object" === typeof window) var b = window.location.pathname.toString().substring(0, window.location.pathname.toString().lastIndexOf("/")) + "/";
      else if ("undefined" !== typeof location) b = location.pathname.toString().substring(0, location.pathname.toString().lastIndexOf("/")) + "/";
      else throw Error("solutions can only be loaded on a web page or in a web worker");
      this.ha = b;
      if (a.options) {
        b = A(Object.keys(a.options));
        for (var c = b.next(); !c.done; c = b.next()) {
          c = c.value;
          var d = a.options[c].default;
          void 0 !== d && (this.l[c] = "function" === typeof d ? d() : d);
        }
      }
    }
    x = ed.prototype;
    x.close = function() {
      this.j && this.j.delete();
      return Promise.resolve();
    };
    function fd(a) {
      var b, c, d, e, g, f, h, k, l, m, r;
      return E(function(p) {
        switch (p.h) {
          case 1:
            if (!a.ga) return p.return();
            b = void 0 === a.h.files ? [] : "function" === typeof a.h.files ? a.h.files(a.l) : a.h.files;
            return D(p, dd(), 2);
          case 2:
            c = p.i;
            if ("object" === typeof window) return bd("createMediapipeSolutionsWasm", { locateFile: a.locateFile }), bd("createMediapipeSolutionsPackedAssets", { locateFile: a.locateFile }), f = b.filter(function(n) {
              return void 0 !== n.data;
            }), h = b.filter(function(n) {
              return void 0 === n.data;
            }), k = Promise.all(f.map(function(n) {
              var q = gd(a, n.url);
              if (void 0 !== n.path) {
                var t = n.path;
                q = q.then(function(w) {
                  a.overrideFile(t, w);
                  return Promise.resolve(w);
                });
              }
              return q;
            })), l = Promise.all(h.map(function(n) {
              return void 0 === n.simd || n.simd && c || !n.simd && !c ? cd(a.locateFile(n.url, a.ha)) : Promise.resolve();
            })).then(function() {
              var n, q, t;
              return E(function(w) {
                if (1 == w.h) return n = window.createMediapipeSolutionsWasm, q = window.createMediapipeSolutionsPackedAssets, t = a, D(w, n(q), 2);
                t.i = w.i;
                w.h = 0;
              });
            }), m = (function() {
              return E(function(n) {
                a.h.graph && a.h.graph.url ? n = D(
                  n,
                  gd(a, a.h.graph.url),
                  0
                ) : (n.h = 0, n = void 0);
                return n;
              });
            })(), D(p, Promise.all([l, k, m]), 7);
            if ("function" !== typeof importScripts) throw Error("solutions can only be loaded on a web page or in a web worker");
            d = b.filter(function(n) {
              return void 0 === n.simd || n.simd && c || !n.simd && !c;
            }).map(function(n) {
              return a.locateFile(n.url, a.ha);
            });
            importScripts.apply(null, ea(d));
            e = a;
            return D(p, createMediapipeSolutionsWasm(Module), 6);
          case 6:
            e.i = p.i;
            a.m = new OffscreenCanvas(1, 1);
            a.i.canvas = a.m;
            g = a.i.GL.createContext(a.m, {
              antialias: false,
              alpha: false,
              va: "undefined" !== typeof WebGL2RenderingContext ? 2 : 1
            });
            a.i.GL.makeContextCurrent(g);
            p.h = 4;
            break;
          case 7:
            a.m = document.createElement("canvas");
            r = a.m.getContext("webgl2", {});
            if (!r && (r = a.m.getContext("webgl", {}), !r)) return alert("Failed to create WebGL canvas context when passing video frame."), p.return();
            a.K = r;
            a.i.canvas = a.m;
            a.i.createContext(a.m, true, true, {});
          case 4:
            a.j = new a.i.SolutionWasm(), a.ga = false, p.h = 0;
        }
      });
    }
    function hd(a) {
      var b, c, d, e, g, f, h, k;
      return E(function(l) {
        if (1 == l.h) {
          if (a.h.graph && a.h.graph.url && a.fa === a.h.graph.url) return l.return();
          a.u = true;
          if (!a.h.graph || !a.h.graph.url) {
            l.h = 2;
            return;
          }
          a.fa = a.h.graph.url;
          return D(l, gd(a, a.h.graph.url), 3);
        }
        2 != l.h && (b = l.i, a.j.loadGraph(b));
        c = A(Object.keys(a.D));
        for (d = c.next(); !d.done; d = c.next()) e = d.value, a.j.overrideFile(e, a.D[e]);
        a.D = {};
        if (a.h.listeners) for (g = A(a.h.listeners), f = g.next(); !f.done; f = g.next()) h = f.value, id(a, h);
        k = a.l;
        a.l = {};
        a.setOptions(k);
        l.h = 0;
      });
    }
    x.reset = function() {
      var a = this;
      return E(function(b) {
        a.j && (a.j.reset(), a.s = {}, a.v = {});
        b.h = 0;
      });
    };
    x.setOptions = function(a, b) {
      var c = this;
      if (b = b || this.h.options) {
        for (var d = [], e = [], g = {}, f = A(Object.keys(a)), h = f.next(); !h.done; g = { X: g.X, Y: g.Y }, h = f.next()) if (h = h.value, !(h in this.l && this.l[h] === a[h])) {
          this.l[h] = a[h];
          var k = b[h];
          void 0 !== k && (k.onChange && (g.X = k.onChange, g.Y = a[h], d.push(/* @__PURE__ */ (function(l) {
            return function() {
              var m;
              return E(function(r) {
                if (1 == r.h) return D(r, l.X(l.Y), 2);
                m = r.i;
                true === m && (c.u = true);
                r.h = 0;
              });
            };
          })(g))), k.graphOptionXref && (h = Object.assign(
            {},
            { calculatorName: "", calculatorIndex: 0 },
            k.graphOptionXref,
            { valueNumber: 1 === k.type ? a[h] : 0, valueBoolean: 0 === k.type ? a[h] : false, valueString: 2 === k.type ? a[h] : "" }
          ), e.push(h)));
        }
        if (0 !== d.length || 0 !== e.length) this.u = true, this.H = (void 0 === this.H ? [] : this.H).concat(e), this.F = (void 0 === this.F ? [] : this.F).concat(d);
      }
    };
    function jd(a) {
      var b, c, d, e, g, f, h;
      return E(function(k) {
        switch (k.h) {
          case 1:
            if (!a.u) return k.return();
            if (!a.F) {
              k.h = 2;
              break;
            }
            b = A(a.F);
            c = b.next();
          case 3:
            if (c.done) {
              k.h = 5;
              break;
            }
            d = c.value;
            return D(k, d(), 4);
          case 4:
            c = b.next();
            k.h = 3;
            break;
          case 5:
            a.F = void 0;
          case 2:
            if (a.H) {
              e = new a.i.GraphOptionChangeRequestList();
              g = A(a.H);
              for (f = g.next(); !f.done; f = g.next()) h = f.value, e.push_back(h);
              a.j.changeOptions(e);
              e.delete();
              a.H = void 0;
            }
            a.u = false;
            k.h = 0;
        }
      });
    }
    x.initialize = function() {
      var a = this;
      return E(function(b) {
        return 1 == b.h ? D(b, fd(a), 2) : 3 != b.h ? D(b, hd(a), 3) : D(b, jd(a), 0);
      });
    };
    function gd(a, b) {
      var c, d;
      return E(function(e) {
        if (b in a.L) return e.return(a.L[b]);
        c = a.locateFile(b, "");
        d = fetch(c).then(function(g) {
          return g.arrayBuffer();
        });
        a.L[b] = d;
        return e.return(d);
      });
    }
    x.overrideFile = function(a, b) {
      this.j ? this.j.overrideFile(a, b) : this.D[a] = b;
    };
    x.clearOverriddenFiles = function() {
      this.D = {};
      this.j && this.j.clearOverriddenFiles();
    };
    x.send = function(a, b) {
      var c = this, d, e, g, f, h, k, l, m, r;
      return E(function(p) {
        switch (p.h) {
          case 1:
            if (!c.h.inputs) return p.return();
            d = 1e3 * (void 0 === b || null === b ? performance.now() : b);
            return D(p, c.I, 2);
          case 2:
            return D(p, c.initialize(), 3);
          case 3:
            e = new c.i.PacketDataList();
            g = A(Object.keys(a));
            for (f = g.next(); !f.done; f = g.next()) if (h = f.value, k = c.h.inputs[h]) {
              a: {
                var n = a[h];
                switch (k.type) {
                  case "video":
                    var q = c.s[k.stream];
                    q || (q = new Wc(c.i, c.K), c.s[k.stream] = q);
                    0 === q.m && (q.m = q.i.createTexture());
                    if ("undefined" !== typeof HTMLVideoElement && n instanceof HTMLVideoElement) {
                      var t = n.videoWidth;
                      var w = n.videoHeight;
                    } else "undefined" !== typeof HTMLImageElement && n instanceof HTMLImageElement ? (t = n.naturalWidth, w = n.naturalHeight) : (t = n.width, w = n.height);
                    w = { glName: q.m, width: t, height: w };
                    t = q.h;
                    t.canvas.width = w.width;
                    t.canvas.height = w.height;
                    t.activeTexture(t.TEXTURE0);
                    q.i.bindTexture2d(q.m);
                    t.texImage2D(t.TEXTURE_2D, 0, t.RGBA, t.RGBA, t.UNSIGNED_BYTE, n);
                    q.i.bindTexture2d(0);
                    q = w;
                    break a;
                  case "detections":
                    q = c.s[k.stream];
                    q || (q = new Zc(c.i), c.s[k.stream] = q);
                    q.data || (q.data = new q.h.DetectionListData());
                    q.data.reset(n.length);
                    for (w = 0; w < n.length; ++w) {
                      t = n[w];
                      var v = q.data, B = v.setBoundingBox, J = w;
                      var I = t.la;
                      var u = new Qc();
                      V(u, 1, I.sa);
                      V(u, 2, I.ta);
                      V(u, 3, I.height);
                      V(u, 4, I.width);
                      V(u, 5, I.rotation);
                      U(u, 6, I.pa);
                      I = u.l();
                      B.call(v, J, I);
                      if (t.ea) for (v = 0; v < t.ea.length; ++v) {
                        u = t.ea[v];
                        B = q.data;
                        J = B.addNormalizedLandmark;
                        I = w;
                        u = Object.assign({}, u, { visibility: u.visibility ? u.visibility : 0 });
                        var C = new Lc();
                        V(C, 1, u.x);
                        V(C, 2, u.y);
                        V(C, 3, u.z);
                        u.visibility && V(C, 4, u.visibility);
                        u = C.l();
                        J.call(
                          B,
                          I,
                          u
                        );
                      }
                      if (t.ba) for (v = 0; v < t.ba.length; ++v) B = q.data, J = B.addClassification, I = w, u = t.ba[v], C = new Z(), V(C, 2, u.qa), u.index && U(C, 1, u.index), u.label && U(C, 3, u.label), u.displayName && U(C, 4, u.displayName), u = C.l(), J.call(B, I, u);
                    }
                    q = q.data;
                    break a;
                  default:
                    q = {};
                }
              }
              l = q;
              m = k.stream;
              switch (k.type) {
                case "video":
                  e.pushTexture2d(Object.assign({}, l, { stream: m, timestamp: d }));
                  break;
                case "detections":
                  r = l;
                  r.stream = m;
                  r.timestamp = d;
                  e.pushDetectionList(r);
                  break;
                default:
                  throw Error("Unknown input config type: '" + k.type + "'");
              }
            }
            c.j.send(e);
            return D(p, c.I, 4);
          case 4:
            e.delete(), p.h = 0;
        }
      });
    };
    function kd(a, b, c) {
      var d, e, g, f, h, k, l, m, r, p, n, q, t, w;
      return E(function(v) {
        switch (v.h) {
          case 1:
            if (!c) return v.return(b);
            d = {};
            e = 0;
            g = A(Object.keys(c));
            for (f = g.next(); !f.done; f = g.next()) h = f.value, k = c[h], "string" !== typeof k && "texture" === k.type && void 0 !== b[k.stream] && ++e;
            1 < e && (a.M = false);
            l = A(Object.keys(c));
            f = l.next();
          case 2:
            if (f.done) {
              v.h = 4;
              break;
            }
            m = f.value;
            r = c[m];
            if ("string" === typeof r) return t = d, w = m, D(v, ld(a, m, b[r]), 14);
            p = b[r.stream];
            if ("detection_list" === r.type) {
              if (p) {
                var B = p.getRectList();
                for (var J = p.getLandmarksList(), I = p.getClassificationsList(), u = [], C = 0; C < B.size(); ++C) {
                  var T = Sc(B.get(C)), od = W(T, 1), pd = W(T, 2), qd = W(T, 3), rd = W(T, 4), sd = W(T, 5, 0), za = void 0;
                  za = void 0 === za ? 0 : za;
                  T = { la: { sa: od, ta: pd, height: qd, width: rd, rotation: sd, pa: Rb(S(T, 6), za) }, ea: Ob(Pc(J.get(C)), Lc, 1).map(Vc), ba: Uc(Kc(I.get(C))) };
                  u.push(T);
                }
                B = u;
              } else B = [];
              d[m] = B;
              v.h = 7;
              break;
            }
            if ("proto_list" === r.type) {
              if (p) {
                B = Array(p.size());
                for (J = 0; J < p.size(); J++) B[J] = p.get(J);
                p.delete();
              } else B = [];
              d[m] = B;
              v.h = 7;
              break;
            }
            if (void 0 === p) {
              v.h = 3;
              break;
            }
            if ("float_list" === r.type) {
              d[m] = p;
              v.h = 7;
              break;
            }
            if ("proto" === r.type) {
              d[m] = p;
              v.h = 7;
              break;
            }
            if ("texture" !== r.type) throw Error("Unknown output config type: '" + r.type + "'");
            n = a.v[m];
            n || (n = new Wc(a.i, a.K), a.v[m] = n);
            return D(v, Xc(n, p, a.M), 13);
          case 13:
            q = v.i, d[m] = q;
          case 7:
            r.transform && d[m] && (d[m] = r.transform(d[m]));
            v.h = 3;
            break;
          case 14:
            t[w] = v.i;
          case 3:
            f = l.next();
            v.h = 2;
            break;
          case 4:
            return v.return(d);
        }
      });
    }
    function ld(a, b, c) {
      var d;
      return E(function(e) {
        return "number" === typeof c || c instanceof Uint8Array || c instanceof a.i.Uint8BlobList ? e.return(c) : c instanceof a.i.Texture2dDataOut ? (d = a.v[b], d || (d = new Wc(a.i, a.K), a.v[b] = d), e.return(Xc(d, c, a.M))) : e.return(void 0);
      });
    }
    function id(a, b) {
      for (var c = b.name || "$", d = [].concat(ea(b.wants)), e = new a.i.StringList(), g = A(b.wants), f = g.next(); !f.done; f = g.next()) e.push_back(f.value);
      g = a.i.PacketListener.implement({ onResults: function(h) {
        for (var k = {}, l = 0; l < b.wants.length; ++l) k[d[l]] = h.get(l);
        var m = a.listeners[c];
        m && (a.I = kd(a, k, b.outs).then(function(r) {
          r = m(r);
          for (var p = 0; p < b.wants.length; ++p) {
            var n = k[d[p]];
            "object" === typeof n && n.hasOwnProperty && n.hasOwnProperty("delete") && n.delete();
          }
          r && (a.I = r);
        }));
      } });
      a.j.attachMultiListener(e, g);
      e.delete();
    }
    x.onResults = function(a, b) {
      this.listeners[b || "$"] = a;
    };
    Aa("Solution", ed);
    Aa("OptionType", { BOOL: 0, NUMBER: 1, ua: 2, 0: "BOOL", 1: "NUMBER", 2: "STRING" });
    function md(a) {
      void 0 === a && (a = 0);
      switch (a) {
        case 1:
          return "selfie_segmentation_landscape.tflite";
        default:
          return "selfie_segmentation.tflite";
      }
    }
    function nd(a) {
      var b = this;
      a = a || {};
      this.h = new ed({ locateFile: a.locateFile, files: function(c) {
        return [{ simd: true, url: "selfie_segmentation_solution_simd_wasm_bin.js" }, { simd: false, url: "selfie_segmentation_solution_wasm_bin.js" }, { data: true, url: md(c.modelSelection) }];
      }, graph: { url: "selfie_segmentation.binarypb" }, listeners: [{ wants: ["segmentation_mask", "image_transformed"], outs: { image: { type: "texture", stream: "image_transformed" }, segmentationMask: { type: "texture", stream: "segmentation_mask" } } }], inputs: { image: {
        type: "video",
        stream: "input_frames_gpu"
      } }, options: { useCpuInference: { type: 0, graphOptionXref: { calculatorType: "InferenceCalculator", fieldName: "use_cpu_inference" }, default: "object" !== typeof window || void 0 === window.navigator ? false : "iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform) || navigator.userAgent.includes("Mac") && "ontouchend" in document }, selfieMode: { type: 0, graphOptionXref: { calculatorType: "GlScalerCalculator", calculatorIndex: 1, fieldName: "flip_horizontal" } }, modelSelection: {
        type: 1,
        graphOptionXref: { calculatorType: "ConstantSidePacketCalculator", calculatorName: "ConstantSidePacketCalculatorModelSelection", fieldName: "int_value" },
        onChange: function(c) {
          var d, e, g;
          return E(function(f) {
            if (1 == f.h) return d = md(c), e = "third_party/mediapipe/modules/selfie_segmentation/" + d, D(f, gd(b.h, d), 2);
            g = f.i;
            b.h.overrideFile(e, g);
            return f.return(true);
          });
        }
      } } });
    }
    x = nd.prototype;
    x.close = function() {
      this.h.close();
      return Promise.resolve();
    };
    x.onResults = function(a) {
      this.h.onResults(a);
    };
    x.initialize = function() {
      var a = this;
      return E(function(b) {
        return D(b, a.h.initialize(), 0);
      });
    };
    x.reset = function() {
      this.h.reset();
    };
    x.send = function(a) {
      var b = this;
      return E(function(c) {
        return D(c, b.h.send(a), 0);
      });
    };
    x.setOptions = function(a) {
      this.h.setOptions(a);
    };
    Aa("SelfieSegmentation", nd);
    Aa("VERSION", "0.1.1675465747");
  }).call(selfie_segmentation);
  return selfie_segmentation;
}
var selfie_segmentationExports = /* @__PURE__ */ requireSelfie_segmentation();
const VIRTUAL_BACKGROUND_BLUR = "blur";
const DEFAULT_BACKGROUND_BLUR_PIXELS = 16;
function isVirtualBackgroundBlur(value) {
  return value === VIRTUAL_BACKGROUND_BLUR;
}
function getVirtualBackgroundFrameSize(source) {
  const frame = source;
  if (!frame) return { width: 0, height: 0 };
  const width = Number(frame.videoWidth || frame.displayWidth || frame.naturalWidth || frame.width) || 0;
  const height = Number(frame.videoHeight || frame.displayHeight || frame.naturalHeight || frame.height) || 0;
  return width > 0 && height > 0 ? { width, height } : { width: 0, height: 0 };
}
function syncVirtualBackgroundCanvasSize(canvas, source, fallbackSource) {
  let { width, height } = getVirtualBackgroundFrameSize(source);
  if (!width || !height) ({ width, height } = getVirtualBackgroundFrameSize(fallbackSource));
  if (!width || !height || canvas.width === width && canvas.height === height) return false;
  canvas.width = width;
  canvas.height = height;
  return true;
}
function selectSegmentationModel(width, height) {
  return width > height ? 1 : 0;
}
const segmentationModels = /* @__PURE__ */ new WeakMap();
function updateSegmentationModelForFrame(segmentation, width, height) {
  const model = selectSegmentationModel(width, height);
  if (!segmentation || !width || !height || segmentationModels.get(segmentation) === model) return model;
  segmentationModels.set(segmentation, model);
  segmentation.setOptions({ modelSelection: model, selfieMode: false });
  return model;
}
let canvasFilterSupport = null;
function supportsCanvasFilter() {
  if (canvasFilterSupport !== null) return canvasFilterSupport;
  canvasFilterSupport = false;
  try {
    if (typeof document === "undefined") return canvasFilterSupport;
    const canvas = document.createElement("canvas");
    canvas.width = 9;
    canvas.height = 9;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx || !("filter" in ctx)) return canvasFilterSupport;
    ctx.filter = "blur(2px)";
    ctx.fillStyle = "#fff";
    ctx.fillRect(4, 4, 1, 1);
    canvasFilterSupport = ctx.getImageData(1, 4, 1, 1).data[3] > 0;
  } catch {
    canvasFilterSupport = false;
  }
  return canvasFilterSupport;
}
const scratchCanvases = /* @__PURE__ */ new WeakMap();
function getScratchCanvas(owner) {
  let canvas = scratchCanvases.get(owner) || null;
  if (!canvas) {
    if (typeof OffscreenCanvas !== "undefined") canvas = new OffscreenCanvas(1, 1);
    else if (typeof document !== "undefined") canvas = document.createElement("canvas");
    if (canvas) scratchCanvases.set(owner, canvas);
  }
  return canvas;
}
function drawDownscaledBlur(ctx, sourceImage, width, height, blurPixels) {
  const scratch = getScratchCanvas(ctx);
  const scratchCtx = scratch?.getContext("2d");
  if (!scratch || !scratchCtx) return false;
  const steps = Math.max(1, Math.min(6, Math.round(Math.log2(Math.max(2, blurPixels * 2)))));
  let w = Math.max(1, Math.round(width / 2));
  let h = Math.max(1, Math.round(height / 2));
  if (scratch.width !== w || scratch.height !== h) {
    scratch.width = w;
    scratch.height = h;
  }
  scratchCtx.imageSmoothingEnabled = true;
  scratchCtx.imageSmoothingQuality = "high";
  scratchCtx.drawImage(sourceImage, 0, 0, w, h);
  for (let i = 1; i < steps; i += 1) {
    const nextW = Math.max(1, Math.round(w / 2));
    const nextH = Math.max(1, Math.round(h / 2));
    scratchCtx.drawImage(scratch, 0, 0, w, h, 0, 0, nextW, nextH);
    w = nextW;
    h = nextH;
  }
  ctx.drawImage(scratch, 0, 0, w, h, 0, 0, width, height);
  return true;
}
function compositeVirtualBackgroundFrame({
  ctx,
  segmentationMask,
  sourceImage,
  backgroundImage = null,
  width,
  height,
  repeatPattern = "repeat",
  blurFallbackPixels = 0,
  maskFeatherPixels,
  canvasFilterSupported
}) {
  const filterSupported = canvasFilterSupported ?? supportsCanvasFilter();
  const feather = Math.max(0, maskFeatherPixels ?? Math.round(Math.min(width, height) / 240));
  ctx.save();
  try {
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.clearRect(0, 0, width, height);
    ctx.globalCompositeOperation = "source-over";
    if (filterSupported && feather > 0) ctx.filter = `blur(${feather}px)`;
    ctx.drawImage(segmentationMask, 0, 0, width, height);
    if (filterSupported) ctx.filter = "none";
    ctx.globalCompositeOperation = "source-in";
    ctx.drawImage(sourceImage, 0, 0, width, height);
    ctx.globalCompositeOperation = "destination-over";
    if (backgroundImage) {
      const pattern = ctx.createPattern(backgroundImage, repeatPattern);
      ctx.fillStyle = pattern || "transparent";
      ctx.fillRect(0, 0, width, height);
    } else if (blurFallbackPixels > 0) {
      if (filterSupported) {
        ctx.filter = `blur(${blurFallbackPixels}px)`;
        ctx.drawImage(sourceImage, 0, 0, width, height);
        ctx.filter = "none";
        if (!drawDownscaledBlur(ctx, sourceImage, width, height, blurFallbackPixels)) {
          ctx.drawImage(sourceImage, 0, 0, width, height);
        }
      } else if (!drawDownscaledBlur(ctx, sourceImage, width, height, blurFallbackPixels)) {
        ctx.drawImage(sourceImage, 0, 0, width, height);
      }
    }
  } finally {
    if (filterSupported) ctx.filter = "none";
    ctx.globalCompositeOperation = "source-over";
    ctx.restore();
  }
}
const activeLoops = /* @__PURE__ */ new WeakMap();
const activeFrames = /* @__PURE__ */ new WeakMap();
function startVirtualBackgroundFrameLoop({
  owner,
  processFrame,
  shouldContinue,
  keepProcessingWhenHidden = true
}) {
  activeLoops.get(owner)?.();
  let stopped = false;
  let inFlight = false;
  let animationFrameId = null;
  let timeoutId = null;
  const cancelScheduledFrame = () => {
    if (animationFrameId !== null) cancelAnimationFrame(animationFrameId);
    if (timeoutId !== null) clearTimeout(timeoutId);
    animationFrameId = null;
    timeoutId = null;
  };
  const stop = () => {
    if (stopped) return;
    stopped = true;
    cancelScheduledFrame();
    document.removeEventListener("visibilitychange", onVisibilityChange);
    if (activeLoops.get(owner) === stop) activeLoops.delete(owner);
  };
  const schedule = () => {
    if (stopped || inFlight) return;
    if (!shouldContinue()) {
      stop();
      return;
    }
    if (document.hidden && keepProcessingWhenHidden) {
      timeoutId = setTimeout(() => {
        void runFrame();
      }, 200);
    } else {
      animationFrameId = requestAnimationFrame(() => {
        void runFrame();
      });
    }
  };
  const runFrame = async () => {
    animationFrameId = null;
    timeoutId = null;
    if (stopped || inFlight) return;
    if (!shouldContinue()) {
      stop();
      return;
    }
    inFlight = true;
    try {
      const previousFrame = activeFrames.get(owner);
      if (previousFrame) await previousFrame.catch(() => void 0);
      if (stopped || !shouldContinue()) {
        stop();
        return;
      }
      const currentFrame = Promise.resolve(processFrame());
      activeFrames.set(owner, currentFrame);
      try {
        await currentFrame;
      } finally {
        if (activeFrames.get(owner) === currentFrame) activeFrames.delete(owner);
      }
    } catch {
    } finally {
      inFlight = false;
      schedule();
    }
  };
  const onVisibilityChange = () => {
    cancelScheduledFrame();
    schedule();
  };
  activeLoops.set(owner, stop);
  document.addEventListener("visibilitychange", onVisibilityChange);
  void runFrame();
  return stop;
}
const MEDIAPIPE_CDN = "https://cdn.jsdelivr.net/npm/@mediapipe/selfie_segmentation";
let session = null;
function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.crossOrigin = "anonymous";
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("The background image could not be loaded."));
    image.src = src;
  });
}
function waitForVideoFrameSize(video, timeoutMs = 3e3) {
  if (video.videoWidth > 0 && video.videoHeight > 0) return Promise.resolve();
  return new Promise((resolve) => {
    const done = () => {
      if (video.videoWidth > 0 && video.videoHeight > 0 || Date.now() >= deadline) {
        clearInterval(poll);
        video.removeEventListener("loadedmetadata", done);
        video.removeEventListener("resize", done);
        resolve();
      }
    };
    const deadline = Date.now() + timeoutMs;
    const poll = setInterval(done, 50);
    video.addEventListener("loadedmetadata", done);
    video.addEventListener("resize", done);
  });
}
async function applyVirtualBackground({
  parameters,
  image,
  frameRate = 30,
  modelSelection,
  publish = true,
  assetPath = MEDIAPIPE_CDN,
  blurPixels = 0,
  keepProcessingWhenHidden = true
}) {
  const live = getParticipantMedia.getCurrentParams({ parameters });
  if (live.audioOnlyRoom) {
    return { ok: false, error: "You cannot use a background in an audio-only event.", stream: null };
  }
  if (typeof document === "undefined" || typeof window === "undefined") {
    return { ok: false, error: "Virtual backgrounds require a browser environment.", stream: null };
  }
  const camera = live.localStreamVideo || getParticipantMedia.getLocalVideoStream({ parameters: live });
  const sourceTrack = camera?.getVideoTracks?.()[0] || null;
  if (!sourceTrack || sourceTrack.readyState !== "live") {
    return { ok: false, error: "Turn your camera on before applying a background.", stream: null };
  }
  const previousSession = session;
  let candidateStop = null;
  try {
    const resolvedBlurPixels = Math.max(0, Number(blurPixels) || 0);
    const backgroundImage = resolvedBlurPixels > 0 ? null : typeof image === "string" ? await loadImage(image) : image;
    const producer = publish ? live.videoProducer || live.localVideoProducer : null;
    const processingTrack = sourceTrack.clone?.();
    if (!processingTrack) throw new Error("This camera cannot create the isolated track required for a virtual background.");
    const restoreTrack = producer ? sourceTrack.clone?.() : sourceTrack;
    if (!restoreTrack) {
      processingTrack.stop();
      throw new Error("This camera cannot preserve a track for restoring the original view.");
    }
    const video = document.createElement("video");
    video.autoplay = true;
    video.muted = true;
    video.playsInline = true;
    video.srcObject = new MediaStream([processingTrack]);
    await video.play().catch(() => {
    });
    await waitForVideoFrameSize(video);
    const canvas = document.createElement("canvas");
    const { width, height } = getVirtualBackgroundFrameSize(video);
    canvas.width = width || 640;
    canvas.height = height || 360;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("This browser cannot composite a background.");
    const base = assetPath.endsWith("/") ? assetPath.slice(0, -1) : assetPath;
    const segmentation = new selfie_segmentationExports.SelfieSegmentation({
      locateFile: (file) => `${base}/${file}`
    });
    if (modelSelection === void 0) {
      updateSegmentationModelForFrame(segmentation, canvas.width, canvas.height);
    } else {
      segmentation.setOptions({ modelSelection, selfieMode: false });
    }
    await segmentation.initialize();
    segmentation.onResults((results) => {
      try {
        if (syncVirtualBackgroundCanvasSize(canvas, results.image, video) && modelSelection === void 0) {
          updateSegmentationModelForFrame(segmentation, canvas.width, canvas.height);
        }
        if (!canvas.width || !canvas.height) return;
        compositeVirtualBackgroundFrame({
          ctx,
          segmentationMask: results.segmentationMask,
          sourceImage: results.image,
          backgroundImage,
          width: canvas.width,
          height: canvas.height,
          blurFallbackPixels: resolvedBlurPixels
        });
      } catch {
      }
    });
    let stopped = false;
    const stopFrameLoop = startVirtualBackgroundFrameLoop({
      owner: segmentation,
      keepProcessingWhenHidden,
      shouldContinue: () => !stopped && processingTrack.readyState === "live",
      processFrame: () => video.readyState >= 2 ? segmentation.send({ image: video }) : void 0
    });
    let processed;
    try {
      processed = canvas.captureStream(frameRate);
    } catch (error) {
      stopFrameLoop();
      throw error;
    }
    if (!processed?.getVideoTracks?.().length) {
      stopFrameLoop();
      throw new Error("The processed background stream produced no video track.");
    }
    const stop = () => {
      if (stopped) return;
      stopped = true;
      stopFrameLoop();
      try {
        segmentation.close();
      } catch {
      }
      processed.getTracks().forEach((track) => track.stop());
      processingTrack.stop();
      video.srcObject = null;
    };
    candidateStop = stop;
    if (producer) {
      const track = processed.getVideoTracks()[0];
      if (producer && typeof producer.replaceTrack === "function" && track) {
        await producer.replaceTrack({ track });
      }
      if (camera?.removeTrack && camera?.addTrack && restoreTrack !== sourceTrack) {
        camera.removeTrack(sourceTrack);
        camera.addTrack(restoreTrack);
        if (sourceTrack.readyState === "live") sourceTrack.stop();
      }
    }
    previousSession?.stop();
    session = { stop, stream: processed, restoreTrack };
    candidateStop = null;
    live.updateVirtualStream?.(processed);
    live.updateProcessedStream?.(processed);
    live.updateKeepBackground?.(true);
    return { ok: true, error: "", stream: processed };
  } catch (error) {
    candidateStop?.();
    return {
      ok: false,
      error: error?.message || "The virtual background could not be applied.",
      stream: null
    };
  }
}
function applyBackgroundBlur({
  blurPixels = DEFAULT_BACKGROUND_BLUR_PIXELS,
  ...options
}) {
  return applyVirtualBackground({
    ...options,
    image: null,
    blurPixels
  });
}
async function clearVirtualBackground({
  parameters
}) {
  const live = getParticipantMedia.getCurrentParams({ parameters });
  const active = session;
  if (!active) {
    live.updateKeepBackground?.(false);
    return { ok: true, error: "" };
  }
  try {
    const producer = live.videoProducer || live.localVideoProducer;
    const original = active.restoreTrack;
    if (producer && typeof producer.replaceTrack === "function" && original && original.readyState === "live") {
      await producer.replaceTrack({ track: original });
    }
    active.stop();
    session = null;
    live.updateVirtualStream?.(null);
    live.updateProcessedStream?.(null);
    live.updateKeepBackground?.(false);
    return { ok: true, error: "" };
  } catch (error) {
    return { ok: false, error: error?.message || "The virtual background could not be cleared." };
  }
}
function isVirtualBackgroundRunning() {
  return session !== null;
}
exports.BREAKOUT_DURATION_CHOICES = joinLocalRoom.BREAKOUT_DURATION_CHOICES;
exports.BREAKOUT_WARNING_MS = joinLocalRoom.BREAKOUT_WARNING_MS;
exports.VIDEO_QUALITY_ORDER = joinLocalRoom.VIDEO_QUALITY_ORDER;
exports.addVideosGrid = joinLocalRoom.addVideosGrid;
exports.breakoutRemainingMs = joinLocalRoom.breakoutRemainingMs;
exports.breakoutRoomUpdated = joinLocalRoom.breakoutRoomUpdated;
exports.checkMediasfuURL = joinLocalRoom.checkMediasfuURL;
exports.clearBreakoutTimer = joinLocalRoom.clearBreakoutTimer;
exports.createDeviceClient = joinLocalRoom.createDeviceClient;
exports.extendBreakoutTimer = joinLocalRoom.extendBreakoutTimer;
exports.formatBreakoutRemaining = joinLocalRoom.formatBreakoutRemaining;
exports.getBreakoutTimer = joinLocalRoom.getBreakoutTimer;
exports.joinLocalRoom = joinLocalRoom.joinLocalRoom;
exports.joinRoom = joinLocalRoom.joinRoom;
exports.joinRoomClient = joinLocalRoom.joinRoomClient;
exports.modifySettings = joinLocalRoom.modifySettings;
exports.normalizeVideoQuality = joinLocalRoom.normalizeVideoQuality;
exports.prepopulateUserMedia = joinLocalRoom.prepopulateUserMedia;
exports.scheduleBreakoutWarning = joinLocalRoom.scheduleBreakoutWarning;
exports.setBreakoutTimer = joinLocalRoom.setBreakoutTimer;
exports.subscribeBreakoutTimer = joinLocalRoom.subscribeBreakoutTimer;
exports.updateRoomParametersClient = joinLocalRoom.updateRoomParametersClient;
exports.validateBreakoutRooms = joinLocalRoom.validateBreakoutRooms;
exports.videoQualityRank = joinLocalRoom.videoQualityRank;
exports.withServerVideoQualities = joinLocalRoom.withServerVideoQualities;
exports.CONSUME_REJECTION_COOLDOWN_MS = updateParticipantAudioDecibels.CONSUME_REJECTION_COOLDOWN_MS;
exports.SCREEN_AUDIO_CODEC_OPTIONS = updateParticipantAudioDecibels.SCREEN_AUDIO_CODEC_OPTIONS;
exports.SCREEN_AUDIO_MEDIA_TAG = updateParticipantAudioDecibels.SCREEN_AUDIO_MEDIA_TAG;
exports.autoAdjust = updateParticipantAudioDecibels.autoAdjust;
exports.buildDisplayMediaOptions = updateParticipantAudioDecibels.buildDisplayMediaOptions;
exports.calculateRowsAndColumns = updateParticipantAudioDecibels.calculateRowsAndColumns;
exports.canCaptureDisplayAudio = updateParticipantAudioDecibels.canCaptureDisplayAudio;
exports.changeVids = updateParticipantAudioDecibels.changeVids;
exports.checkGrid = updateParticipantAudioDecibels.checkGrid;
exports.checkPermission = updateParticipantAudioDecibels.checkPermission;
exports.checkScreenShare = updateParticipantAudioDecibels.checkScreenShare;
exports.clickVideo = updateParticipantAudioDecibels.clickVideo;
exports.closeAndResize = updateParticipantAudioDecibels.closeAndResize;
exports.compareActiveNames = updateParticipantAudioDecibels.compareActiveNames;
exports.compareScreenStates = updateParticipantAudioDecibels.compareScreenStates;
exports.connectIps = updateParticipantAudioDecibels.connectIps;
exports.connectLocalIps = updateParticipantAudioDecibels.connectLocalIps;
exports.connectLocalSocket = updateParticipantAudioDecibels.connectLocalSocket;
exports.connectRecvTransport = updateParticipantAudioDecibels.connectRecvTransport;
exports.connectSendTransport = updateParticipantAudioDecibels.connectSendTransport;
exports.connectSendTransportAudio = updateParticipantAudioDecibels.connectSendTransportAudio;
exports.connectSendTransportScreen = updateParticipantAudioDecibels.connectSendTransportScreen;
exports.connectSendTransportScreenAudio = updateParticipantAudioDecibels.connectSendTransportScreenAudio;
exports.connectSendTransportVideo = updateParticipantAudioDecibels.connectSendTransportVideo;
exports.connectSocket = updateParticipantAudioDecibels.connectSocket;
exports.consumerResume = updateParticipantAudioDecibels.consumerResume;
exports.controlMedia = updateParticipantAudioDecibels.controlMedia;
exports.createSendTransport = updateParticipantAudioDecibels.createSendTransport;
exports.disconnectSendTransportAudio = updateParticipantAudioDecibels.disconnectSendTransportAudio;
exports.disconnectSendTransportScreen = updateParticipantAudioDecibels.disconnectSendTransportScreen;
exports.disconnectSendTransportScreenAudio = updateParticipantAudioDecibels.disconnectSendTransportScreenAudio;
exports.disconnectSendTransportVideo = updateParticipantAudioDecibels.disconnectSendTransportVideo;
exports.disconnectSocket = updateParticipantAudioDecibels.disconnectSocket;
exports.dispStreams = updateParticipantAudioDecibels.dispStreams;
exports.forgetScreenAudioProducer = updateParticipantAudioDecibels.forgetScreenAudioProducer;
exports.generatePageContent = updateParticipantAudioDecibels.generatePageContent;
exports.getEstimate = updateParticipantAudioDecibels.getEstimate;
exports.getPipedProducersAlt = updateParticipantAudioDecibels.getPipedProducersAlt;
exports.getProducersPiped = updateParticipantAudioDecibels.getProducersPiped;
exports.getVideos = updateParticipantAudioDecibels.getVideos;
exports.isDemo = updateParticipantAudioDecibels.isDemo;
exports.isGivenUp = updateParticipantAudioDecibels.isGivenUp;
exports.isPickerBoundToTap = updateParticipantAudioDecibels.isPickerBoundToTap;
exports.isScreenAudioProducer = updateParticipantAudioDecibels.isScreenAudioProducer;
exports.joinConRoom = updateParticipantAudioDecibels.joinConRoom;
exports.joinConsumeRoom = updateParticipantAudioDecibels.joinConsumeRoom;
exports.markScreenAudioProducer = updateParticipantAudioDecibels.markScreenAudioProducer;
exports.mixStreams = updateParticipantAudioDecibels.mixStreams;
exports.newPipeProducer = updateParticipantAudioDecibels.newPipeProducer;
exports.notSent = updateParticipantAudioDecibels.notSent;
exports.onScreenChanges = updateParticipantAudioDecibels.onScreenChanges;
exports.processConsumerTransports = updateParticipantAudioDecibels.processConsumerTransports;
exports.processConsumerTransportsAudio = updateParticipantAudioDecibels.processConsumerTransportsAudio;
exports.producerClosed = updateParticipantAudioDecibels.producerClosed;
exports.rePort = updateParticipantAudioDecibels.rePort;
exports.reUpdateInter = updateParticipantAudioDecibels.reUpdateInter;
exports.readjust = updateParticipantAudioDecibels.readjust;
exports.recallScreenAudioProducer = updateParticipantAudioDecibels.recallScreenAudioProducer;
exports.receiveAllPipedTransports = updateParticipantAudioDecibels.receiveAllPipedTransports;
exports.receiveRoomMessages = updateParticipantAudioDecibels.receiveRoomMessages;
exports.rememberScreenAudioProducer = updateParticipantAudioDecibels.rememberScreenAudioProducer;
exports.reorderStreams = updateParticipantAudioDecibels.reorderStreams;
exports.requestScreenShare = updateParticipantAudioDecibels.requestScreenShare;
exports.resumePauseAudioStreams = updateParticipantAudioDecibels.resumePauseAudioStreams;
exports.resumePauseStreams = updateParticipantAudioDecibels.resumePauseStreams;
exports.resumeSendTransportAudio = updateParticipantAudioDecibels.resumeSendTransportAudio;
exports.selectVideoProducerCodec = updateParticipantAudioDecibels.selectVideoProducerCodec;
exports.setScreenAudioPaused = updateParticipantAudioDecibels.setScreenAudioPaused;
exports.setScreenAudioVolume = updateParticipantAudioDecibels.setScreenAudioVolume;
exports.shouldShareScreenAudio = updateParticipantAudioDecibels.shouldShareScreenAudio;
exports.signalNewConsumerTransport = updateParticipantAudioDecibels.signalNewConsumerTransport;
exports.startShareScreen = updateParticipantAudioDecibels.startShareScreen;
exports.stopReconnectingWhenRefused = updateParticipantAudioDecibels.stopReconnectingWhenRefused;
exports.stopShareScreen = updateParticipantAudioDecibels.stopShareScreen;
exports.streamSuccessAudio = updateParticipantAudioDecibels.streamSuccessAudio;
exports.streamSuccessAudioSwitch = updateParticipantAudioDecibels.streamSuccessAudioSwitch;
exports.streamSuccessScreen = updateParticipantAudioDecibels.streamSuccessScreen;
exports.streamSuccessVideo = updateParticipantAudioDecibels.streamSuccessVideo;
exports.switchUserAudio = updateParticipantAudioDecibels.switchUserAudio;
exports.switchUserVideo = updateParticipantAudioDecibels.switchUserVideo;
exports.switchUserVideoAlt = updateParticipantAudioDecibels.switchUserVideoAlt;
exports.toggleScreenAudio = updateParticipantAudioDecibels.toggleScreenAudio;
exports.trigger = updateParticipantAudioDecibels.trigger;
exports.updateMicLevel = updateParticipantAudioDecibels.updateMicLevel;
exports.updateMiniCardsGrid = updateParticipantAudioDecibels.updateMiniCardsGrid;
exports.updateParticipantAudioDecibels = updateParticipantAudioDecibels.updateParticipantAudioDecibels;
exports.waitForDevice = updateParticipantAudioDecibels.waitForDevice;
exports.wasSent = updateParticipantAudioDecibels.wasSent;
exports.watchCamera = updateParticipantAudioDecibels.watchCamera;
exports.MEDIASFU_PROTECTED_REQUEST_KEYS = joinRoomOnMediaSFU.MEDIASFU_PROTECTED_REQUEST_KEYS;
exports.QnHDCons = joinRoomOnMediaSFU.QnHDCons;
exports.QnHDConsNeu = joinRoomOnMediaSFU.QnHDConsNeu;
exports.QnHDConsPort = joinRoomOnMediaSFU.QnHDConsPort;
exports.QnHDFrameRate = joinRoomOnMediaSFU.QnHDFrameRate;
exports.REJOIN_CREDENTIAL_MAX_AGE_MS = joinRoomOnMediaSFU.REJOIN_CREDENTIAL_MAX_AGE_MS;
exports.SESSION_REPLACED_EVENT = joinRoomOnMediaSFU.SESSION_REPLACED_EVENT;
exports.SESSION_REPLACED_MESSAGE = joinRoomOnMediaSFU.SESSION_REPLACED_MESSAGE;
exports.WAITING_ROOM_DECLINED_MESSAGE = joinRoomOnMediaSFU.WAITING_ROOM_DECLINED_MESSAGE;
exports.WAITING_ROOM_ENDED_MESSAGE = joinRoomOnMediaSFU.WAITING_ROOM_ENDED_MESSAGE;
exports.WAITING_ROOM_MESSAGE = joinRoomOnMediaSFU.WAITING_ROOM_MESSAGE;
exports.WAITING_ROOM_UNSUPPORTED_MESSAGE = joinRoomOnMediaSFU.WAITING_ROOM_UNSUPPORTED_MESSAGE;
exports.aParams = joinRoomOnMediaSFU.aParams;
exports.buildMediaSFURequestBody = joinRoomOnMediaSFU.buildMediaSFURequestBody;
exports.captureCanvasStream = joinRoomOnMediaSFU.captureCanvasStream;
exports.checkLimitsAndMakeRequest = joinRoomOnMediaSFU.checkLimitsAndMakeRequest;
exports.checkLimitsAndMakeRequestWithStorage = joinRoomOnMediaSFU.checkLimitsAndMakeRequestWithStorage;
exports.clearSessionReplaced = joinRoomOnMediaSFU.clearSessionReplaced;
exports.clickAudio = joinRoomOnMediaSFU.clickAudio;
exports.clickScreenShare = joinRoomOnMediaSFU.clickScreenShare;
exports.createMemoryRejoinCredentialStorage = joinRoomOnMediaSFU.createMemoryRejoinCredentialStorage;
exports.fhdCons = joinRoomOnMediaSFU.fhdCons;
exports.fhdConsNeu = joinRoomOnMediaSFU.fhdConsNeu;
exports.fhdConsPort = joinRoomOnMediaSFU.fhdConsPort;
exports.fhdFrameRate = joinRoomOnMediaSFU.fhdFrameRate;
exports.forgetRejoinCredential = joinRoomOnMediaSFU.forgetRejoinCredential;
exports.hParams = joinRoomOnMediaSFU.hParams;
exports.hdCons = joinRoomOnMediaSFU.hdCons;
exports.hdConsNeu = joinRoomOnMediaSFU.hdConsNeu;
exports.hdConsPort = joinRoomOnMediaSFU.hdConsPort;
exports.hdFrameRate = joinRoomOnMediaSFU.hdFrameRate;
exports.hintCredentials = joinRoomOnMediaSFU.hintCredentials;
exports.hintHeadlessStart = joinRoomOnMediaSFU.hintHeadlessStart;
exports.hintOnce = joinRoomOnMediaSFU.hintOnce;
exports.hostRequestResponse = joinRoomOnMediaSFU.hostRequestResponse;
exports.joinRoomOnMediaSFU = joinRoomOnMediaSFU.joinRoomOnMediaSFU;
exports.qhdCons = joinRoomOnMediaSFU.qhdCons;
exports.qhdConsNeu = joinRoomOnMediaSFU.qhdConsNeu;
exports.qhdConsPort = joinRoomOnMediaSFU.qhdConsPort;
exports.qhdFrameRate = joinRoomOnMediaSFU.qhdFrameRate;
exports.readMediaSFURefusal = joinRoomOnMediaSFU.readMediaSFURefusal;
exports.readMediaSFUReply = joinRoomOnMediaSFU.readMediaSFUReply;
exports.readRejoinCredential = joinRoomOnMediaSFU.readRejoinCredential;
exports.readRejoinCredentialAsync = joinRoomOnMediaSFU.readRejoinCredentialAsync;
exports.rememberRejoinCredential = joinRoomOnMediaSFU.rememberRejoinCredential;
exports.reportPreJoinError = joinRoomOnMediaSFU.reportPreJoinError;
exports.resetDeveloperHints = joinRoomOnMediaSFU.resetDeveloperHints;
exports.screenFrameRate = joinRoomOnMediaSFU.screenFrameRate;
exports.screenParams = joinRoomOnMediaSFU.screenParams;
exports.sdCons = joinRoomOnMediaSFU.sdCons;
exports.sdConsNeu = joinRoomOnMediaSFU.sdConsNeu;
exports.sdConsPort = joinRoomOnMediaSFU.sdConsPort;
exports.sdFrameRate = joinRoomOnMediaSFU.sdFrameRate;
exports.sessionReplaced = joinRoomOnMediaSFU.sessionReplaced;
exports.setRejoinCredentialStorage = joinRoomOnMediaSFU.setRejoinCredentialStorage;
exports.timeLeftRecording = joinRoomOnMediaSFU.timeLeftRecording;
exports.vParams = joinRoomOnMediaSFU.vParams;
exports.waitForRoomAdmission = joinRoomOnMediaSFU.waitForRoomAdmission;
exports.wasSessionReplaced = joinRoomOnMediaSFU.wasSessionReplaced;
exports.buildAddVideosGridPlan = prepopulateUserMedia_engine.buildAddVideosGridPlan;
exports.buildMainHostCardPlan = prepopulateUserMedia_engine.buildMainHostCardPlan;
exports.buildMainScreenState = prepopulateUserMedia_engine.buildMainScreenState;
exports.buildPrepopulateUserMediaPlan = prepopulateUserMedia_engine.buildPrepopulateUserMediaPlan;
exports.buildScreenShareHostCardPlan = prepopulateUserMedia_engine.buildScreenShareHostCardPlan;
exports.resolveHostVideoStream = prepopulateUserMedia_engine.resolveHostVideoStream;
exports.resolveMainHostRenderMode = prepopulateUserMedia_engine.resolveMainHostRenderMode;
exports.resolveSidePanelForceFullDisplay = prepopulateUserMedia_engine.resolveSidePanelForceFullDisplay;
exports.CONSUMER_BACKUP_PREFER_DELAY_MS = openChosenDevice.CONSUMER_BACKUP_PREFER_DELAY_MS;
exports.MEDIA_CONNECTION_REJECTION_REASONS = openChosenDevice.MEDIA_CONNECTION_REJECTION_REASONS;
exports.MediaSocketConnectError = openChosenDevice.MediaSocketConnectError;
exports.assignParticipantToBreakoutRoom = openChosenDevice.assignParticipantToBreakoutRoom;
exports.consumerBackupPreferDelay = openChosenDevice.consumerBackupPreferDelay;
exports.currentOnlineState = openChosenDevice.currentOnlineState;
exports.describeMediaSocketError = openChosenDevice.describeMediaSocketError;
exports.findOriginalProducerForSpeaker = openChosenDevice.findOriginalProducerForSpeaker;
exports.forgetConsumerBackups = openChosenDevice.forgetConsumerBackups;
exports.formatMediaSocketError = openChosenDevice.formatMediaSocketError;
exports.getActiveTranslationConsumers = openChosenDevice.getActiveTranslationConsumers;
exports.getFocusModeState = openChosenDevice.getFocusModeState;
exports.getLocallyPausedProducerIds = openChosenDevice.getLocallyPausedProducerIds;
exports.getRecordingCapabilities = openChosenDevice.getRecordingCapabilities;
exports.getRecordingNotice = openChosenDevice.getRecordingNotice;
exports.getTranslationState = openChosenDevice.getTranslationState;
exports.getVirtualBackgroundState = openChosenDevice.getVirtualBackgroundState;
exports.isConsumingTranslationForSpeaker = openChosenDevice.isConsumingTranslationForSpeaker;
exports.isMediaSocketConnectError = openChosenDevice.isMediaSocketConnectError;
exports.isNetworkOnlyMediaSocketError = openChosenDevice.isNetworkOnlyMediaSocketError;
exports.isRetryableMediaSocketError = openChosenDevice.isRetryableMediaSocketError;
exports.isSpeakerInMyBreakoutRoom = openChosenDevice.isSpeakerInMyBreakoutRoom;
exports.normalizeRejectionReason = openChosenDevice.normalizeRejectionReason;
exports.pauseOriginalProducer = openChosenDevice.pauseOriginalProducer;
exports.preferredConsumerBackup = openChosenDevice.preferredConsumerBackup;
exports.reapplyLocalPlayback = openChosenDevice.reapplyLocalPlayback;
exports.rememberConsumerBackups = openChosenDevice.rememberConsumerBackups;
exports.resumeOriginalProducer = openChosenDevice.resumeOriginalProducer;
exports.setBreakoutRooms = openChosenDevice.setBreakoutRooms;
exports.setParticipantPlayback = openChosenDevice.setParticipantPlayback;
exports.setTranslationPreference = openChosenDevice.setTranslationPreference;
exports.stopBreakoutRooms = openChosenDevice.stopBreakoutRooms;
exports.stopConsumingTranslation = openChosenDevice.stopConsumingTranslation;
exports.syncTranslationStateAfterBreakoutChange = openChosenDevice.syncTranslationStateAfterBreakoutChange;
exports.translatedVoiceOf = openChosenDevice.translatedVoiceOf;
exports.validateAlphanumeric = openChosenDevice.validateAlphanumeric;
exports.attachPlayback = getParticipantMedia.attachPlayback;
exports.checkPauseState = getParticipantMedia.checkPauseState;
exports.checkResumeState = getParticipantMedia.checkResumeState;
exports.confirmExit = getParticipantMedia.confirmExit;
exports.confirmRecording = getParticipantMedia.confirmRecording;
exports.confirmStillHere = getParticipantMedia.confirmStillHere;
exports.createRoomPoll = getParticipantMedia.createRoomPoll;
exports.createViewerSession = getParticipantMedia.createViewerSession;
exports.detachPlayback = getParticipantMedia.detachPlayback;
exports.disableParticipantVideo = getParticipantMedia.disableParticipantVideo;
exports.endRoomPoll = getParticipantMedia.endRoomPoll;
exports.flipCamera = getParticipantMedia.flipCamera;
exports.getActiveSpeaker = getParticipantMedia.getActiveSpeaker;
exports.getAudioGridComponents = getParticipantMedia.getAudioGridComponents;
exports.getBreakoutState = getParticipantMedia.getBreakoutState;
exports.getCaptureLimits = getParticipantMedia.getCaptureLimits;
exports.getChatMessages = getParticipantMedia.getChatMessages;
exports.getCurrentParams = getParticipantMedia.getCurrentParams;
exports.getHlsPlaybackCandidates = getParticipantMedia.getHlsPlaybackCandidates;
exports.getLocalAudioStream = getParticipantMedia.getLocalAudioStream;
exports.getLocalVideoStream = getParticipantMedia.getLocalVideoStream;
exports.getMediaPermissions = getParticipantMedia.getMediaPermissions;
exports.getModalPosition = getParticipantMedia.getModalPosition;
exports.getModerationPermissions = getParticipantMedia.getModerationPermissions;
exports.getParticipantMedia = getParticipantMedia.getParticipantMedia;
exports.getParticipantMediaState = getParticipantMedia.getParticipantMediaState;
exports.getPendingApprovals = getParticipantMedia.getPendingApprovals;
exports.getPlaybackSources = getParticipantMedia.getPlaybackSources;
exports.getPollState = getParticipantMedia.getPollState;
exports.getPresenceCheck = getParticipantMedia.getPresenceCheck;
exports.getRecordingState = getParticipantMedia.getRecordingState;
exports.getRemoteAudioStreams = getParticipantMedia.getRemoteAudioStreams;
exports.getRemoteVideoStreams = getParticipantMedia.getRemoteVideoStreams;
exports.getRoomReadiness = getParticipantMedia.getRoomReadiness;
exports.getScreenShareStream = getParticipantMedia.getScreenShareStream;
exports.getSelectedDevices = getParticipantMedia.getSelectedDevices;
exports.getSessionTimer = getParticipantMedia.getSessionTimer;
exports.getWhiteboardState = getParticipantMedia.getWhiteboardState;
exports.handleCreatePoll = getParticipantMedia.handleCreatePoll;
exports.handleEndPoll = getParticipantMedia.handleEndPoll;
exports.handleStartBreakout = getParticipantMedia.handleStartBreakout;
exports.handleStartWhiteboard = getParticipantMedia.handleStartWhiteboard;
exports.handleStopBreakout = getParticipantMedia.handleStopBreakout;
exports.handleStopWhiteboard = getParticipantMedia.handleStopWhiteboard;
exports.handleVotePoll = getParticipantMedia.handleVotePoll;
exports.launchBackground = getParticipantMedia.launchBackground;
exports.launchBreakoutRooms = getParticipantMedia.launchBreakoutRooms;
exports.launchCoHost = getParticipantMedia.launchCoHost;
exports.launchConfigureWhiteboard = getParticipantMedia.launchConfigureWhiteboard;
exports.launchConfirmExit = getParticipantMedia.launchConfirmExit;
exports.launchDisplaySettings = getParticipantMedia.launchDisplaySettings;
exports.launchMediaSettings = getParticipantMedia.launchMediaSettings;
exports.launchMenuModal = getParticipantMedia.launchMenuModal;
exports.launchMessages = getParticipantMedia.launchMessages;
exports.launchParticipants = getParticipantMedia.launchParticipants;
exports.launchPoll = getParticipantMedia.launchPoll;
exports.launchRecording = getParticipantMedia.launchRecording;
exports.launchRequests = getParticipantMedia.launchRequests;
exports.launchSettings = getParticipantMedia.launchSettings;
exports.launchWaiting = getParticipantMedia.launchWaiting;
exports.leaveRoom = getParticipantMedia.leaveRoom;
exports.listMediaDevices = getParticipantMedia.listMediaDevices;
exports.listParticipantMediaStates = getParticipantMedia.listParticipantMediaStates;
exports.messageParticipants = getParticipantMedia.messageParticipants;
exports.modifyCoHostSettings = getParticipantMedia.modifyCoHostSettings;
exports.modifyDisplaySettings = getParticipantMedia.modifyDisplaySettings;
exports.muteEveryone = getParticipantMedia.muteEveryone;
exports.muteParticipant = getParticipantMedia.muteParticipant;
exports.muteParticipants = getParticipantMedia.muteParticipants;
exports.participantLabel = getParticipantMedia.participantLabel;
exports.pauseRoomRecording = getParticipantMedia.pauseRoomRecording;
exports.produceCanvas = getParticipantMedia.produceCanvas;
exports.produceDisplay = getParticipantMedia.produceDisplay;
exports.produceElement = getParticipantMedia.produceElement;
exports.produceMedia = getParticipantMedia.produceMedia;
exports.publishWhip = getParticipantMedia.publishWhip;
exports.recordPauseTimer = getParticipantMedia.recordPauseTimer;
exports.recordResumeTimer = getParticipantMedia.recordResumeTimer;
exports.recordStartTimer = getParticipantMedia.recordStartTimer;
exports.recordUpdateTimer = getParticipantMedia.recordUpdateTimer;
exports.removeParticipant = getParticipantMedia.removeParticipant;
exports.removeParticipants = getParticipantMedia.removeParticipants;
exports.replaceProducerTrack = getParticipantMedia.replaceProducerTrack;
exports.respondToParticipantRequest = getParticipantMedia.respondToParticipantRequest;
exports.respondToRequests = getParticipantMedia.respondToRequests;
exports.respondToWaiting = getParticipantMedia.respondToWaiting;
exports.respondToWaitingParticipant = getParticipantMedia.respondToWaitingParticipant;
exports.resumeRoomRecording = getParticipantMedia.resumeRoomRecording;
exports.runMediaControl = getParticipantMedia.runMediaControl;
exports.sendChatMessage = getParticipantMedia.sendChatMessage;
exports.sendMessage = getParticipantMedia.sendMessage;
exports.setCoHost = getParticipantMedia.setCoHost;
exports.setParticipantMedia = getParticipantMedia.setParticipantMedia;
exports.setRoomMediaPolicy = getParticipantMedia.setRoomMediaPolicy;
exports.startRecording = getParticipantMedia.startRecording;
exports.startRoomRecording = getParticipantMedia.startRoomRecording;
exports.startWhiteboard = getParticipantMedia.startWhiteboard;
exports.stopParticipantScreenShare = getParticipantMedia.stopParticipantScreenShare;
exports.stopProducing = getParticipantMedia.stopProducing;
exports.stopRecording = getParticipantMedia.stopRecording;
exports.stopRoomRecording = getParticipantMedia.stopRoomRecording;
exports.stopWhiteboard = getParticipantMedia.stopWhiteboard;
exports.switchAudio = getParticipantMedia.switchAudio;
exports.switchCamera = getParticipantMedia.switchCamera;
exports.switchMicrophone = getParticipantMedia.switchMicrophone;
exports.switchVideo = getParticipantMedia.switchVideo;
exports.switchVideoAlt = getParticipantMedia.switchVideoAlt;
exports.updateRecording = getParticipantMedia.updateRecording;
exports.voteInRoomPoll = getParticipantMedia.voteInRoomPoll;
exports.AUTO_DETECT_LANGUAGES = methods_index.AUTO_DETECT_LANGUAGES;
exports.COMMON_LANGUAGE_CODES = methods_index.COMMON_LANGUAGE_CODES;
exports.LANGUAGE_CAPABILITIES = methods_index.LANGUAGE_CAPABILITIES;
exports.LANGUAGE_CAPABILITIES_MEASURED_AT = methods_index.LANGUAGE_CAPABILITIES_MEASURED_AT;
exports.LANGUAGE_CAPABILITY_PRESET_STACKS = methods_index.LANGUAGE_CAPABILITY_PRESET_STACKS;
exports.LISTENER_GROUP_LABELS = methods_index.LISTENER_GROUP_LABELS;
exports.LISTENER_GROUP_NOTES = methods_index.LISTENER_GROUP_NOTES;
exports.MEASURED_LANGUAGE_CODES = methods_index.MEASURED_LANGUAGE_CODES;
exports.MediaStream = methods_index.MediaStream;
exports.MediaStreamTrack = methods_index.MediaStreamTrack;
exports.PROVIDER_CAPABILITIES = methods_index.PROVIDER_CAPABILITIES;
exports.RTCView = methods_index.RTCView;
exports.SIGN_ASSIST_MAX_SIGNERS = methods_index.SIGN_ASSIST_MAX_SIGNERS;
exports.SIGN_ASSIST_SIGNER_RE = methods_index.SIGN_ASSIST_SIGNER_RE;
exports.SUPPORTED_LANGUAGE_CODES = methods_index.SUPPORTED_LANGUAGE_CODES;
exports.SoundPlayer = methods_index.SoundPlayer;
exports.TTS_PROVIDERS = methods_index.TTS_PROVIDERS;
exports.addPanelist = methods_index.addPanelist;
exports.addedAsPanelist = methods_index.addedAsPanelist;
exports.allMembers = methods_index.allMembers;
exports.allMembersRest = methods_index.allMembersRest;
exports.allWaitingRoomMembers = methods_index.allWaitingRoomMembers;
exports.banParticipant = methods_index.banParticipant;
exports.bulkUpdateParticipantPermissions = methods_index.bulkUpdateParticipantPermissions;
exports.capabilityTtsSupport = methods_index.capabilityTtsSupport;
exports.clickChat = methods_index.clickChat;
exports.controlMediaHost = methods_index.controlMediaHost;
exports.createLiveSubtitle = methods_index.createLiveSubtitle;
exports.createResponseJoinRoom = methods_index.createResponseJoinRoom;
exports.createRoomOnMediaSFU = methods_index.createRoomOnMediaSFU;
exports.createSignAvatarFrameParser = methods_index.createSignAvatarFrameParser;
exports.disconnect = methods_index.disconnect;
exports.disconnectUserSelf = methods_index.disconnectUserSelf;
exports.fetchLanguagesViaSocket = methods_index.fetchLanguagesViaSocket;
exports.fetchVoicesViaSocket = methods_index.fetchVoicesViaSocket;
exports.filterSpeakerLanguages = methods_index.filterSpeakerLanguages;
exports.focusPanelists = methods_index.focusPanelists;
exports.formatMeetingTimeRemaining = methods_index.formatMeetingTimeRemaining;
exports.formatNumber = methods_index.formatNumber;
exports.generateRandomMessages = methods_index.generateRandomMessages;
exports.generateRandomParticipants = methods_index.generateRandomParticipants;
exports.generateRandomPolls = methods_index.generateRandomPolls;
exports.generateRandomRequestList = methods_index.generateRandomRequestList;
exports.generateRandomWaitingRoomList = methods_index.generateRandomWaitingRoomList;
exports.getAvailableVoices = methods_index.getAvailableVoices;
exports.getCommonLanguages = methods_index.getCommonLanguages;
exports.getDomains = methods_index.getDomains;
exports.getLanguageCapability = methods_index.getLanguageCapability;
exports.getLanguageMetadata = methods_index.getLanguageMetadata;
exports.getLanguageName = methods_index.getLanguageName;
exports.getLanguageNativeName = methods_index.getLanguageNativeName;
exports.getOverlayPosition = methods_index.getOverlayPosition;
exports.getPersonalSignAssistOnMediaSFU = methods_index.getPersonalSignAssistOnMediaSFU;
exports.getSignAssistLanguagesOnMediaSFU = methods_index.getSignAssistLanguagesOnMediaSFU;
exports.getSignAssistOnMediaSFU = methods_index.getSignAssistOnMediaSFU;
exports.getSubtitleForSpeaker = methods_index.getSubtitleForSpeaker;
exports.getSupportedLanguages = methods_index.getSupportedLanguages;
exports.groupListenerLanguages = methods_index.groupListenerLanguages;
exports.handleCreateRoom = methods_index.handleCreateRoom;
exports.handleJoinRoom = methods_index.handleJoinRoom;
exports.handleWelcomeRequest = methods_index.handleWelcomeRequest;
exports.initialValuesState = methods_index.initialValuesState;
exports.isLanguageMeasured = methods_index.isLanguageMeasured;
exports.isLanguageSupported = methods_index.isLanguageSupported;
exports.isSubtitleExpired = methods_index.isSubtitleExpired;
exports.launchPanelists = methods_index.launchPanelists;
exports.launchPermissions = methods_index.launchPermissions;
exports.listenerGroup = methods_index.listenerGroup;
exports.mediaDevices = methods_index.mediaDevices;
exports.medialessWarningMessage = methods_index.medialessWarningMessage;
exports.meetingEnded = methods_index.meetingEnded;
exports.meetingStillThere = methods_index.meetingStillThere;
exports.meetingTimeRemaining = methods_index.meetingTimeRemaining;
exports.normalizeLanguageCode = methods_index.normalizeLanguageCode;
exports.panelistControlMedia = methods_index.panelistControlMedia;
exports.panelistFocusChanged = methods_index.panelistFocusChanged;
exports.panelistsUpdated = methods_index.panelistsUpdated;
exports.participantRequested = methods_index.participantRequested;
exports.permissionConfigUpdated = methods_index.permissionConfigUpdated;
exports.permissionUpdated = methods_index.permissionUpdated;
exports.personJoined = methods_index.personJoined;
exports.pollUpdated = methods_index.pollUpdated;
exports.producerMediaClosed = methods_index.producerMediaClosed;
exports.producerMediaPaused = methods_index.producerMediaPaused;
exports.producerMediaResumed = methods_index.producerMediaResumed;
exports.pruneExpiredSubtitles = methods_index.pruneExpiredSubtitles;
exports.reInitiateRecording = methods_index.reInitiateRecording;
exports.readPersonalSignAssistAnswer = methods_index.readPersonalSignAssistAnswer;
exports.readSignAvatarView = methods_index.readSignAvatarView;
exports.receiveMessage = methods_index.receiveMessage;
exports.recordingNotice = methods_index.recordingNotice;
exports.registerGlobals = methods_index.registerGlobals;
exports.removePanelist = methods_index.removePanelist;
exports.removedFromPanelists = methods_index.removedFromPanelists;
exports.requestPersonalSignAssistOnMediaSFU = methods_index.requestPersonalSignAssistOnMediaSFU;
exports.resolvePersonalSignAssistApi = methods_index.resolvePersonalSignAssistApi;
exports.resolveSignAssistApi = methods_index.resolveSignAssistApi;
exports.resolveSignAssistLanguagesApi = methods_index.resolveSignAssistLanguagesApi;
exports.roomRecordParams = methods_index.roomRecordParams;
exports.screenProducerId = methods_index.screenProducerId;
exports.sleep = methods_index.sleep;
exports.speakerListing = methods_index.speakerListing;
exports.startMeetingProgressTimer = methods_index.startMeetingProgressTimer;
exports.startRecords = methods_index.startRecords;
exports.stopSignAssistOnMediaSFU = methods_index.stopSignAssistOnMediaSFU;
exports.stoppedRecording = methods_index.stoppedRecording;
exports.supportsAutoDetect = methods_index.supportsAutoDetect;
exports.translationChannelsAvailable = methods_index.translationChannelsAvailable;
exports.translationConfigUpdated = methods_index.translationConfigUpdated;
exports.translationError = methods_index.translationError;
exports.translationLanguageSet = methods_index.translationLanguageSet;
exports.translationMemberState = methods_index.translationMemberState;
exports.translationProducerClosed = methods_index.translationProducerClosed;
exports.translationProducerReady = methods_index.translationProducerReady;
exports.translationRoomConfig = methods_index.translationRoomConfig;
exports.translationSpeakerOutputChanged = methods_index.translationSpeakerOutputChanged;
exports.translationSubscribed = methods_index.translationSubscribed;
exports.translationTranscript = methods_index.translationTranscript;
exports.translationUnsubscribed = methods_index.translationUnsubscribed;
exports.unfocusPanelists = methods_index.unfocusPanelists;
exports.updateConsumingDomains = methods_index.updateConsumingDomains;
exports.updateLiveSubtitlesFromTranscript = methods_index.updateLiveSubtitlesFromTranscript;
exports.updateMediaSettings = methods_index.updateMediaSettings;
exports.updatePanelists = methods_index.updatePanelists;
exports.updateParticipantPermission = methods_index.updateParticipantPermission;
exports.updatePermissionConfig = methods_index.updatePermissionConfig;
exports.updateSignAssistOutputLanguageOnMediaSFU = methods_index.updateSignAssistOutputLanguageOnMediaSFU;
exports.updateSignAssistSignersOnMediaSFU = methods_index.updateSignAssistSignersOnMediaSFU;
exports.updatedCoHost = methods_index.updatedCoHost;
exports.userWaiting = methods_index.userWaiting;
exports.validateWelcomeAlphanumeric = methods_index.validateWelcomeAlphanumeric;
exports.validateWelcomeInputs = methods_index.validateWelcomeInputs;
exports.DEFAULT_BACKGROUND_BLUR_PIXELS = DEFAULT_BACKGROUND_BLUR_PIXELS;
exports.VIRTUAL_BACKGROUND_BLUR = VIRTUAL_BACKGROUND_BLUR;
exports.applyBackgroundBlur = applyBackgroundBlur;
exports.applyVirtualBackground = applyVirtualBackground;
exports.clearVirtualBackground = clearVirtualBackground;
exports.compositeVirtualBackgroundFrame = compositeVirtualBackgroundFrame;
exports.getVirtualBackgroundFrameSize = getVirtualBackgroundFrameSize;
exports.isVirtualBackgroundBlur = isVirtualBackgroundBlur;
exports.isVirtualBackgroundRunning = isVirtualBackgroundRunning;
exports.saveSingleListenChoices = saveSingleListenChoices;
exports.selectSegmentationModel = selectSegmentationModel;
exports.startVirtualBackgroundFrameLoop = startVirtualBackgroundFrameLoop;
exports.supportsCanvasFilter = supportsCanvasFilter;
exports.syncVirtualBackgroundCanvasSize = syncVirtualBackgroundCanvasSize;
exports.updateSegmentationModelForFrame = updateSegmentationModelForFrame;
//# sourceMappingURL=index.cjs.map
