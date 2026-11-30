import { o, B, V, a, i, b, d, g, c, q, l, h, e, f, j, m, r, p, n, s, k, u, v, t, w } from "./joinLocalRoom-UoR9A29c.js";
import { C, ad, ac, Z, ak, _, ai, a as a2, $, a0, b as b2, X, d as d2, e as e2, f as f2, g as g2, h as h2, ar, i as i2, j as j2, k as k2, l as l2, ab, m as m2, ap, c as c2, a1, n as n2, o as o2, p as p2, a9, q as q2, aq, r as r2, af, s as s2, a2 as a22, a3, a4, t as t2, ag, Y, U, ae, v as v2, V as V2, w as w2, x, y, W, D, H, z, am, A, a5, al, B as B2, E, F, G, a6, O, aj, an, ah, I, J, ao, K, L, M, N, P, Q, R, S, aa, T, u as u2, a7, a8 } from "./updateParticipantAudioDecibels-CCNXtC-y.js";
import { Q as Q2, u as u3, m as m3, A as A2, R as R2, G as G2, S as S2, T as T2, U as U2, W as W2, V as V3, f as f3, e as e3, a as a10, c as c3, I as I2, b as b3, d as d3, L as L2, l as l3, y as y2, p as p3, D as D2, P as P2, g as g3, k as k3, x as x2, o as o3, C as C2, h as h3, j as j3, q as q3, z as z2, r as r3, E as E2, N as N2, O as O2, M as M2, F as F2, s as s3, i as i3, w as w3, n as n3, B as B3, J as J2, K as K2, t as t3, v as v3, X as X2, H as H2 } from "./joinRoomOnMediaSFU-BYhuMqYz.js";
import { b as b4, e as e4, d as d4, g as g4, f as f4, l as l4, k as k4, j as j4, i as i4, p as p4, c as c4, a as a11, r as r4, h as h4, s as s4, m as m4 } from "./translationConsumerSwitch-BUODiT6o.js";
import { C as C3, M as M3, a as a12, c as c5, b as b5, h as h5, f as f5, d as d5, i as i5, e as e5, g as g5, n as n4, p as p5, r as r5, v as v4 } from "./audioProcessing-Ca5wm1nV.js";
import { $ as getCurrentParams, X as getLocalVideoStream } from "./getParticipantMedia-DlKTM4v0.js";
import { aE, aT, w as w4, x as x3, f as f6, y as y3, aQ, as, aW, aU, ac as ac2, au, aJ, a5 as a52, _ as _2, av, aX, aM, aA, aS, Y as Y2, aH, a8 as a82, N as N3, a9 as a92, b2 as b22, a3 as a32, aN, aR, ar as ar2, aP, ax, aw, aj as aj2, W as W3, V as V4, U as U3, Z as Z2, a7 as a72, aO, ay, aB, ao as ao2, q as q4, t as t4, h as h6, R as R3, a as a13, S as S3, u as u4, l as l5, b as b6, c as c6, T as T3, g as g6, d as d6, i as i6, j as j5, k as k5, n as n5, v as v5, z as z3, H as H3, J as J3, P as P3, a0 as a02, a6 as a62, a4 as a42, o as o4, m as m5, e as e6, ae as ae2, ab as ab2, p as p6, O as O3, al as al2, a_, b0, a$, aY, aV, aG, A as A3, B as B4, C as C4, D as D3, af as af2, r as r6, b1, ah as ah2, I as I3, Q as Q3, ag as ag2, am as am2, a2 as a23, a1 as a14, s as s5, aD, ai as ai2, aa as aa2, aC, aL, az, E as E3, ak as ak2, ap as ap2, aF, ad as ad2, aZ, F as F3, an as an2, aq as aq2, K as K3, aI, aK, L as L3, M as M4, G as G3, at } from "./getParticipantMedia-DlKTM4v0.js";
import { AUTO_DETECT_LANGUAGES, COMMON_LANGUAGE_CODES, LANGUAGE_CAPABILITIES, LANGUAGE_CAPABILITIES_MEASURED_AT, LANGUAGE_CAPABILITY_PRESET_STACKS, LISTENER_GROUP_LABELS, LISTENER_GROUP_NOTES, MEASURED_LANGUAGE_CODES, MediaStream as MediaStream2, MediaStreamTrack, PROVIDER_CAPABILITIES, RTCView, SUPPORTED_LANGUAGE_CODES, SoundPlayer, TTS_PROVIDERS, addPanelist, addedAsPanelist, allMembers, allMembersRest, allWaitingRoomMembers, banParticipant, bulkUpdateParticipantPermissions, capabilityTtsSupport, clickChat, controlMediaHost, createLiveSubtitle, createResponseJoinRoom, createRoomOnMediaSFU, disconnect, disconnectUserSelf, fetchLanguagesViaSocket, fetchVoicesViaSocket, filterSpeakerLanguages, focusPanelists, formatNumber, generateRandomMessages, generateRandomParticipants, generateRandomPolls, generateRandomRequestList, generateRandomWaitingRoomList, getAvailableVoices, getCommonLanguages, getDomains, getLanguageCapability, getLanguageMetadata, getLanguageName, getLanguageNativeName, getOverlayPosition, getSubtitleForSpeaker, getSupportedLanguages, groupListenerLanguages, handleCreateRoom, handleJoinRoom, handleWelcomeRequest, initialValuesState, isLanguageMeasured, isLanguageSupported, isSubtitleExpired, launchPanelists, launchPermissions, listenerGroup, mediaDevices, meetingEnded, meetingStillThere, meetingTimeRemaining, normalizeLanguageCode, panelistControlMedia, panelistFocusChanged, panelistsUpdated, participantRequested, permissionConfigUpdated, permissionUpdated, personJoined, pollUpdated, producerMediaClosed, producerMediaPaused, producerMediaResumed, pruneExpiredSubtitles, reInitiateRecording, receiveMessage, recordingNotice, registerGlobals, removePanelist, removedFromPanelists, roomRecordParams, screenProducerId, sleep, speakerListing, startMeetingProgressTimer, startRecords, stoppedRecording, supportsAutoDetect, translationChannelsAvailable, translationConfigUpdated, translationError, translationLanguageSet, translationMemberState, translationProducerClosed, translationProducerReady, translationRoomConfig, translationSpeakerOutputChanged, translationSubscribed, translationTranscript, translationUnsubscribed, unfocusPanelists, updateConsumingDomains, updateLiveSubtitlesFromTranscript, updateMediaSettings, updatePanelists, updateParticipantPermission, updatePermissionConfig, updatedCoHost, userWaiting, validateWelcomeAlphanumeric, validateWelcomeInputs } from "./methods/index.js";
var commonjsGlobal = typeof globalThis !== "undefined" ? globalThis : typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : typeof self !== "undefined" ? self : {};
var selfie_segmentation = {};
var hasRequiredSelfie_segmentation;
function requireSelfie_segmentation() {
  if (hasRequiredSelfie_segmentation) return selfie_segmentation;
  hasRequiredSelfie_segmentation = 1;
  (function() {
    var x4;
    function aa3(a15) {
      var b7 = 0;
      return function() {
        return b7 < a15.length ? { done: false, value: a15[b7++] } : { done: true };
      };
    }
    var ba = "function" == typeof Object.defineProperties ? Object.defineProperty : function(a15, b7, c7) {
      if (a15 == Array.prototype || a15 == Object.prototype) return a15;
      a15[b7] = c7.value;
      return a15;
    };
    function ca(a15) {
      a15 = ["object" == typeof globalThis && globalThis, a15, "object" == typeof window && window, "object" == typeof self && self, "object" == typeof commonjsGlobal && commonjsGlobal];
      for (var b7 = 0; b7 < a15.length; ++b7) {
        var c7 = a15[b7];
        if (c7 && c7.Math == Math) return c7;
      }
      throw Error("Cannot find global object");
    }
    var y4 = ca(this);
    function z4(a15, b7) {
      if (b7) a: {
        var c7 = y4;
        a15 = a15.split(".");
        for (var d7 = 0; d7 < a15.length - 1; d7++) {
          var e7 = a15[d7];
          if (!(e7 in c7)) break a;
          c7 = c7[e7];
        }
        a15 = a15[a15.length - 1];
        d7 = c7[a15];
        b7 = b7(d7);
        b7 != d7 && null != b7 && ba(c7, a15, { configurable: true, writable: true, value: b7 });
      }
    }
    z4("Symbol", function(a15) {
      function b7(g7) {
        if (this instanceof b7) throw new TypeError("Symbol is not a constructor");
        return new c7(d7 + (g7 || "") + "_" + e7++, g7);
      }
      function c7(g7, f7) {
        this.h = g7;
        ba(this, "description", { configurable: true, writable: true, value: f7 });
      }
      if (a15) return a15;
      c7.prototype.toString = function() {
        return this.h;
      };
      var d7 = "jscomp_symbol_" + (1e9 * Math.random() >>> 0) + "_", e7 = 0;
      return b7;
    });
    z4("Symbol.iterator", function(a15) {
      if (a15) return a15;
      a15 = Symbol("Symbol.iterator");
      for (var b7 = "Array Int8Array Uint8Array Uint8ClampedArray Int16Array Uint16Array Int32Array Uint32Array Float32Array Float64Array".split(" "), c7 = 0; c7 < b7.length; c7++) {
        var d7 = y4[b7[c7]];
        "function" === typeof d7 && "function" != typeof d7.prototype[a15] && ba(d7.prototype, a15, { configurable: true, writable: true, value: function() {
          return da(aa3(this));
        } });
      }
      return a15;
    });
    function da(a15) {
      a15 = { next: a15 };
      a15[Symbol.iterator] = function() {
        return this;
      };
      return a15;
    }
    function A4(a15) {
      var b7 = "undefined" != typeof Symbol && Symbol.iterator && a15[Symbol.iterator];
      return b7 ? b7.call(a15) : { next: aa3(a15) };
    }
    function ea(a15) {
      if (!(a15 instanceof Array)) {
        a15 = A4(a15);
        for (var b7, c7 = []; !(b7 = a15.next()).done; ) c7.push(b7.value);
        a15 = c7;
      }
      return a15;
    }
    var fa = "function" == typeof Object.assign ? Object.assign : function(a15, b7) {
      for (var c7 = 1; c7 < arguments.length; c7++) {
        var d7 = arguments[c7];
        if (d7) for (var e7 in d7) Object.prototype.hasOwnProperty.call(d7, e7) && (a15[e7] = d7[e7]);
      }
      return a15;
    };
    z4("Object.assign", function(a15) {
      return a15 || fa;
    });
    var ha = "function" == typeof Object.create ? Object.create : function(a15) {
      function b7() {
      }
      b7.prototype = a15;
      return new b7();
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
        } catch (a15) {
        }
        ja = false;
      }
      ia = ja ? function(a15, b7) {
        a15.__proto__ = b7;
        if (a15.__proto__ !== b7) throw new TypeError(a15 + " is not extensible");
        return a15;
      } : null;
    }
    var ma = ia;
    function na(a15, b7) {
      a15.prototype = ha(b7.prototype);
      a15.prototype.constructor = a15;
      if (ma) ma(a15, b7);
      else for (var c7 in b7) if ("prototype" != c7) if (Object.defineProperties) {
        var d7 = Object.getOwnPropertyDescriptor(b7, c7);
        d7 && Object.defineProperty(a15, c7, d7);
      } else a15[c7] = b7[c7];
      a15.za = b7.prototype;
    }
    function oa() {
      this.m = false;
      this.j = null;
      this.i = void 0;
      this.h = 1;
      this.v = this.s = 0;
      this.l = null;
    }
    function pa(a15) {
      if (a15.m) throw new TypeError("Generator is already running");
      a15.m = true;
    }
    oa.prototype.u = function(a15) {
      this.i = a15;
    };
    function qa(a15, b7) {
      a15.l = { ma: b7, na: true };
      a15.h = a15.s || a15.v;
    }
    oa.prototype.return = function(a15) {
      this.l = { return: a15 };
      this.h = this.v;
    };
    function D4(a15, b7, c7) {
      a15.h = c7;
      return { value: b7 };
    }
    function ra(a15) {
      this.h = new oa();
      this.i = a15;
    }
    function sa(a15, b7) {
      pa(a15.h);
      var c7 = a15.h.j;
      if (c7) return ta(a15, "return" in c7 ? c7["return"] : function(d7) {
        return { value: d7, done: true };
      }, b7, a15.h.return);
      a15.h.return(b7);
      return ua(a15);
    }
    function ta(a15, b7, c7, d7) {
      try {
        var e7 = b7.call(a15.h.j, c7);
        if (!(e7 instanceof Object)) throw new TypeError("Iterator result " + e7 + " is not an object");
        if (!e7.done) return a15.h.m = false, e7;
        var g7 = e7.value;
      } catch (f7) {
        return a15.h.j = null, qa(a15.h, f7), ua(a15);
      }
      a15.h.j = null;
      d7.call(a15.h, g7);
      return ua(a15);
    }
    function ua(a15) {
      for (; a15.h.h; ) try {
        var b7 = a15.i(a15.h);
        if (b7) return a15.h.m = false, { value: b7.value, done: false };
      } catch (c7) {
        a15.h.i = void 0, qa(a15.h, c7);
      }
      a15.h.m = false;
      if (a15.h.l) {
        b7 = a15.h.l;
        a15.h.l = null;
        if (b7.na) throw b7.ma;
        return { value: b7.return, done: true };
      }
      return { value: void 0, done: true };
    }
    function va(a15) {
      this.next = function(b7) {
        pa(a15.h);
        a15.h.j ? b7 = ta(a15, a15.h.j.next, b7, a15.h.u) : (a15.h.u(b7), b7 = ua(a15));
        return b7;
      };
      this.throw = function(b7) {
        pa(a15.h);
        a15.h.j ? b7 = ta(a15, a15.h.j["throw"], b7, a15.h.u) : (qa(a15.h, b7), b7 = ua(a15));
        return b7;
      };
      this.return = function(b7) {
        return sa(a15, b7);
      };
      this[Symbol.iterator] = function() {
        return this;
      };
    }
    function wa(a15) {
      function b7(d7) {
        return a15.next(d7);
      }
      function c7(d7) {
        return a15.throw(d7);
      }
      return new Promise(function(d7, e7) {
        function g7(f7) {
          f7.done ? d7(f7.value) : Promise.resolve(f7.value).then(b7, c7).then(g7, e7);
        }
        g7(a15.next());
      });
    }
    function E4(a15) {
      return wa(new va(new ra(a15)));
    }
    z4("Promise", function(a15) {
      function b7(f7) {
        this.i = 0;
        this.j = void 0;
        this.h = [];
        this.u = false;
        var h7 = this.l();
        try {
          f7(h7.resolve, h7.reject);
        } catch (k6) {
          h7.reject(k6);
        }
      }
      function c7() {
        this.h = null;
      }
      function d7(f7) {
        return f7 instanceof b7 ? f7 : new b7(function(h7) {
          h7(f7);
        });
      }
      if (a15) return a15;
      c7.prototype.i = function(f7) {
        if (null == this.h) {
          this.h = [];
          var h7 = this;
          this.j(function() {
            h7.m();
          });
        }
        this.h.push(f7);
      };
      var e7 = y4.setTimeout;
      c7.prototype.j = function(f7) {
        e7(f7, 0);
      };
      c7.prototype.m = function() {
        for (; this.h && this.h.length; ) {
          var f7 = this.h;
          this.h = [];
          for (var h7 = 0; h7 < f7.length; ++h7) {
            var k6 = f7[h7];
            f7[h7] = null;
            try {
              k6();
            } catch (l6) {
              this.l(l6);
            }
          }
        }
        this.h = null;
      };
      c7.prototype.l = function(f7) {
        this.j(function() {
          throw f7;
        });
      };
      b7.prototype.l = function() {
        function f7(l6) {
          return function(m6) {
            k6 || (k6 = true, l6.call(h7, m6));
          };
        }
        var h7 = this, k6 = false;
        return { resolve: f7(this.I), reject: f7(this.m) };
      };
      b7.prototype.I = function(f7) {
        if (f7 === this) this.m(new TypeError("A Promise cannot resolve to itself"));
        else if (f7 instanceof b7) this.L(f7);
        else {
          a: switch (typeof f7) {
            case "object":
              var h7 = null != f7;
              break a;
            case "function":
              h7 = true;
              break a;
            default:
              h7 = false;
          }
          h7 ? this.F(f7) : this.s(f7);
        }
      };
      b7.prototype.F = function(f7) {
        var h7 = void 0;
        try {
          h7 = f7.then;
        } catch (k6) {
          this.m(k6);
          return;
        }
        "function" == typeof h7 ? this.M(h7, f7) : this.s(f7);
      };
      b7.prototype.m = function(f7) {
        this.v(2, f7);
      };
      b7.prototype.s = function(f7) {
        this.v(1, f7);
      };
      b7.prototype.v = function(f7, h7) {
        if (0 != this.i) throw Error("Cannot settle(" + f7 + ", " + h7 + "): Promise already settled in state" + this.i);
        this.i = f7;
        this.j = h7;
        2 === this.i && this.K();
        this.H();
      };
      b7.prototype.K = function() {
        var f7 = this;
        e7(function() {
          if (f7.D()) {
            var h7 = y4.console;
            "undefined" !== typeof h7 && h7.error(f7.j);
          }
        }, 1);
      };
      b7.prototype.D = function() {
        if (this.u) return false;
        var f7 = y4.CustomEvent, h7 = y4.Event, k6 = y4.dispatchEvent;
        if ("undefined" === typeof k6) return true;
        "function" === typeof f7 ? f7 = new f7("unhandledrejection", { cancelable: true }) : "function" === typeof h7 ? f7 = new h7("unhandledrejection", { cancelable: true }) : (f7 = y4.document.createEvent("CustomEvent"), f7.initCustomEvent("unhandledrejection", false, true, f7));
        f7.promise = this;
        f7.reason = this.j;
        return k6(f7);
      };
      b7.prototype.H = function() {
        if (null != this.h) {
          for (var f7 = 0; f7 < this.h.length; ++f7) g7.i(this.h[f7]);
          this.h = null;
        }
      };
      var g7 = new c7();
      b7.prototype.L = function(f7) {
        var h7 = this.l();
        f7.T(h7.resolve, h7.reject);
      };
      b7.prototype.M = function(f7, h7) {
        var k6 = this.l();
        try {
          f7.call(h7, k6.resolve, k6.reject);
        } catch (l6) {
          k6.reject(l6);
        }
      };
      b7.prototype.then = function(f7, h7) {
        function k6(p7, n6) {
          return "function" == typeof p7 ? function(q5) {
            try {
              l6(p7(q5));
            } catch (t5) {
              m6(t5);
            }
          } : n6;
        }
        var l6, m6, r7 = new b7(function(p7, n6) {
          l6 = p7;
          m6 = n6;
        });
        this.T(k6(f7, l6), k6(h7, m6));
        return r7;
      };
      b7.prototype.catch = function(f7) {
        return this.then(void 0, f7);
      };
      b7.prototype.T = function(f7, h7) {
        function k6() {
          switch (l6.i) {
            case 1:
              f7(l6.j);
              break;
            case 2:
              h7(l6.j);
              break;
            default:
              throw Error("Unexpected state: " + l6.i);
          }
        }
        var l6 = this;
        null == this.h ? g7.i(k6) : this.h.push(k6);
        this.u = true;
      };
      b7.resolve = d7;
      b7.reject = function(f7) {
        return new b7(function(h7, k6) {
          k6(f7);
        });
      };
      b7.race = function(f7) {
        return new b7(function(h7, k6) {
          for (var l6 = A4(f7), m6 = l6.next(); !m6.done; m6 = l6.next()) d7(m6.value).T(h7, k6);
        });
      };
      b7.all = function(f7) {
        var h7 = A4(f7), k6 = h7.next();
        return k6.done ? d7([]) : new b7(function(l6, m6) {
          function r7(q5) {
            return function(t5) {
              p7[q5] = t5;
              n6--;
              0 == n6 && l6(p7);
            };
          }
          var p7 = [], n6 = 0;
          do
            p7.push(void 0), n6++, d7(k6.value).T(r7(p7.length - 1), m6), k6 = h7.next();
          while (!k6.done);
        });
      };
      return b7;
    });
    function xa(a15, b7) {
      a15 instanceof String && (a15 += "");
      var c7 = 0, d7 = false, e7 = { next: function() {
        if (!d7 && c7 < a15.length) {
          var g7 = c7++;
          return { value: b7(g7, a15[g7]), done: false };
        }
        d7 = true;
        return { done: true, value: void 0 };
      } };
      e7[Symbol.iterator] = function() {
        return e7;
      };
      return e7;
    }
    z4("Array.prototype.keys", function(a15) {
      return a15 ? a15 : function() {
        return xa(this, function(b7) {
          return b7;
        });
      };
    });
    z4("Array.prototype.fill", function(a15) {
      return a15 ? a15 : function(b7, c7, d7) {
        var e7 = this.length || 0;
        0 > c7 && (c7 = Math.max(0, e7 + c7));
        if (null == d7 || d7 > e7) d7 = e7;
        d7 = Number(d7);
        0 > d7 && (d7 = Math.max(0, e7 + d7));
        for (c7 = Number(c7 || 0); c7 < d7; c7++) this[c7] = b7;
        return this;
      };
    });
    function F4(a15) {
      return a15 ? a15 : Array.prototype.fill;
    }
    z4("Int8Array.prototype.fill", F4);
    z4("Uint8Array.prototype.fill", F4);
    z4("Uint8ClampedArray.prototype.fill", F4);
    z4("Int16Array.prototype.fill", F4);
    z4("Uint16Array.prototype.fill", F4);
    z4("Int32Array.prototype.fill", F4);
    z4("Uint32Array.prototype.fill", F4);
    z4("Float32Array.prototype.fill", F4);
    z4("Float64Array.prototype.fill", F4);
    z4("Object.is", function(a15) {
      return a15 ? a15 : function(b7, c7) {
        return b7 === c7 ? 0 !== b7 || 1 / b7 === 1 / c7 : b7 !== b7 && c7 !== c7;
      };
    });
    z4("Array.prototype.includes", function(a15) {
      return a15 ? a15 : function(b7, c7) {
        var d7 = this;
        d7 instanceof String && (d7 = String(d7));
        var e7 = d7.length;
        c7 = c7 || 0;
        for (0 > c7 && (c7 = Math.max(c7 + e7, 0)); c7 < e7; c7++) {
          var g7 = d7[c7];
          if (g7 === b7 || Object.is(g7, b7)) return true;
        }
        return false;
      };
    });
    z4("String.prototype.includes", function(a15) {
      return a15 ? a15 : function(b7, c7) {
        if (null == this) throw new TypeError("The 'this' value for String.prototype.includes must not be null or undefined");
        if (b7 instanceof RegExp) throw new TypeError("First argument to String.prototype.includes must not be a regular expression");
        return -1 !== this.indexOf(b7, c7 || 0);
      };
    });
    var ya = this || self;
    function Aa(a15, b7) {
      a15 = a15.split(".");
      var c7 = ya;
      a15[0] in c7 || "undefined" == typeof c7.execScript || c7.execScript("var " + a15[0]);
      for (var d7; a15.length && (d7 = a15.shift()); ) a15.length || void 0 === b7 ? c7[d7] && c7[d7] !== Object.prototype[d7] ? c7 = c7[d7] : c7 = c7[d7] = {} : c7[d7] = b7;
    }
    function Ba(a15) {
      var b7;
      a: {
        if (b7 = ya.navigator) {
          if (b7 = b7.userAgent) break a;
        }
        b7 = "";
      }
      return -1 != b7.indexOf(a15);
    }
    var Ca = Array.prototype.map ? function(a15, b7) {
      return Array.prototype.map.call(a15, b7, void 0);
    } : function(a15, b7) {
      for (var c7 = a15.length, d7 = Array(c7), e7 = "string" === typeof a15 ? a15.split("") : a15, g7 = 0; g7 < c7; g7++) g7 in e7 && (d7[g7] = b7.call(void 0, e7[g7], g7, a15));
      return d7;
    };
    var Da = {}, Ea = null;
    function Fa(a15) {
      var b7 = a15.length, c7 = 3 * b7 / 4;
      c7 % 3 ? c7 = Math.floor(c7) : -1 != "=.".indexOf(a15[b7 - 1]) && (c7 = -1 != "=.".indexOf(a15[b7 - 2]) ? c7 - 2 : c7 - 1);
      var d7 = new Uint8Array(c7), e7 = 0;
      Ga(a15, function(g7) {
        d7[e7++] = g7;
      });
      return e7 !== c7 ? d7.subarray(0, e7) : d7;
    }
    function Ga(a15, b7) {
      function c7(k6) {
        for (; d7 < a15.length; ) {
          var l6 = a15.charAt(d7++), m6 = Ea[l6];
          if (null != m6) return m6;
          if (!/^[\s\xa0]*$/.test(l6)) throw Error("Unknown base64 encoding at char: " + l6);
        }
        return k6;
      }
      Ha();
      for (var d7 = 0; ; ) {
        var e7 = c7(-1), g7 = c7(0), f7 = c7(64), h7 = c7(64);
        if (64 === h7 && -1 === e7) break;
        b7(e7 << 2 | g7 >> 4);
        64 != f7 && (b7(g7 << 4 & 240 | f7 >> 2), 64 != h7 && b7(f7 << 6 & 192 | h7));
      }
    }
    function Ha() {
      if (!Ea) {
        Ea = {};
        for (var a15 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""), b7 = ["+/=", "+/", "-_=", "-_.", "-_"], c7 = 0; 5 > c7; c7++) {
          var d7 = a15.concat(b7[c7].split(""));
          Da[c7] = d7;
          for (var e7 = 0; e7 < d7.length; e7++) {
            var g7 = d7[e7];
            void 0 === Ea[g7] && (Ea[g7] = e7);
          }
        }
      }
    }
    var Ia = "undefined" !== typeof Uint8Array, Ja = !(Ba("Trident") || Ba("MSIE")) && "function" === typeof ya.btoa;
    function Ka(a15) {
      if (!Ja) {
        var b7;
        void 0 === b7 && (b7 = 0);
        Ha();
        b7 = Da[b7];
        for (var c7 = Array(Math.floor(a15.length / 3)), d7 = b7[64] || "", e7 = 0, g7 = 0; e7 < a15.length - 2; e7 += 3) {
          var f7 = a15[e7], h7 = a15[e7 + 1], k6 = a15[e7 + 2], l6 = b7[f7 >> 2];
          f7 = b7[(f7 & 3) << 4 | h7 >> 4];
          h7 = b7[(h7 & 15) << 2 | k6 >> 6];
          k6 = b7[k6 & 63];
          c7[g7++] = l6 + f7 + h7 + k6;
        }
        l6 = 0;
        k6 = d7;
        switch (a15.length - e7) {
          case 2:
            l6 = a15[e7 + 1], k6 = b7[(l6 & 15) << 2] || d7;
          case 1:
            a15 = a15[e7], c7[g7] = b7[a15 >> 2] + b7[(a15 & 3) << 4 | l6 >> 4] + k6 + d7;
        }
        return c7.join("");
      }
      for (b7 = ""; 10240 < a15.length; ) b7 += String.fromCharCode.apply(null, a15.subarray(0, 10240)), a15 = a15.subarray(10240);
      b7 += String.fromCharCode.apply(
        null,
        a15
      );
      return btoa(b7);
    }
    var La = RegExp("[-_.]", "g");
    function Ma(a15) {
      switch (a15) {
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
    function Na(a15) {
      if (!Ja) return Fa(a15);
      La.test(a15) && (a15 = a15.replace(La, Ma));
      a15 = atob(a15);
      for (var b7 = new Uint8Array(a15.length), c7 = 0; c7 < a15.length; c7++) b7[c7] = a15.charCodeAt(c7);
      return b7;
    }
    var Oa;
    function Pa() {
      return Oa || (Oa = new Uint8Array(0));
    }
    var Qa = {};
    var Ra = "function" === typeof Uint8Array.prototype.slice, G4 = 0, H4 = 0;
    function Sa(a15) {
      var b7 = 0 > a15;
      a15 = Math.abs(a15);
      var c7 = a15 >>> 0;
      a15 = Math.floor((a15 - c7) / 4294967296);
      b7 && (c7 = A4(Ta(c7, a15)), b7 = c7.next().value, a15 = c7.next().value, c7 = b7);
      G4 = c7 >>> 0;
      H4 = a15 >>> 0;
    }
    var Ua = "function" === typeof BigInt;
    function Ta(a15, b7) {
      b7 = ~b7;
      a15 ? a15 = ~a15 + 1 : b7 += 1;
      return [a15, b7];
    }
    function Va(a15, b7) {
      this.i = a15 >>> 0;
      this.h = b7 >>> 0;
    }
    function Wa(a15) {
      if (!a15) return Xa || (Xa = new Va(0, 0));
      if (!/^-?\d+$/.test(a15)) return null;
      if (16 > a15.length) Sa(Number(a15));
      else if (Ua) a15 = BigInt(a15), G4 = Number(a15 & BigInt(4294967295)) >>> 0, H4 = Number(a15 >> BigInt(32) & BigInt(4294967295));
      else {
        var b7 = +("-" === a15[0]);
        H4 = G4 = 0;
        for (var c7 = a15.length, d7 = b7, e7 = (c7 - b7) % 6 + b7; e7 <= c7; d7 = e7, e7 += 6) d7 = Number(a15.slice(d7, e7)), H4 *= 1e6, G4 = 1e6 * G4 + d7, 4294967296 <= G4 && (H4 += G4 / 4294967296 | 0, G4 %= 4294967296);
        b7 && (b7 = A4(Ta(G4, H4)), a15 = b7.next().value, b7 = b7.next().value, G4 = a15, H4 = b7);
      }
      return new Va(G4, H4);
    }
    var Xa;
    function Ya(a15, b7) {
      return Error("Invalid wire type: " + a15 + " (at position " + b7 + ")");
    }
    function Za() {
      return Error("Failed to read varint, encoding is invalid.");
    }
    function $a(a15, b7) {
      return Error("Tried to read past the end of the data " + b7 + " > " + a15);
    }
    function K4() {
      throw Error("Invalid UTF8");
    }
    function ab3(a15, b7) {
      b7 = String.fromCharCode.apply(null, b7);
      return null == a15 ? b7 : a15 + b7;
    }
    var bb = void 0, cb, db = "undefined" !== typeof TextDecoder, eb, fb = "undefined" !== typeof TextEncoder;
    var gb;
    function hb(a15) {
      if (a15 !== Qa) throw Error("illegal external caller");
    }
    function ib(a15, b7) {
      hb(b7);
      this.V = a15;
      if (null != a15 && 0 === a15.length) throw Error("ByteString should be constructed with non-empty values");
    }
    function jb() {
      return gb || (gb = new ib(null, Qa));
    }
    function kb(a15) {
      hb(Qa);
      var b7 = a15.V;
      b7 = null == b7 || Ia && null != b7 && b7 instanceof Uint8Array ? b7 : "string" === typeof b7 ? Na(b7) : null;
      return null == b7 ? b7 : a15.V = b7;
    }
    function lb(a15) {
      if ("string" === typeof a15) return { buffer: Na(a15), C: false };
      if (Array.isArray(a15)) return { buffer: new Uint8Array(a15), C: false };
      if (a15.constructor === Uint8Array) return { buffer: a15, C: false };
      if (a15.constructor === ArrayBuffer) return { buffer: new Uint8Array(a15), C: false };
      if (a15.constructor === ib) return { buffer: kb(a15) || Pa(), C: true };
      if (a15 instanceof Uint8Array) return { buffer: new Uint8Array(a15.buffer, a15.byteOffset, a15.byteLength), C: false };
      throw Error("Type not convertible to a Uint8Array, expected a Uint8Array, an ArrayBuffer, a base64 encoded string, a ByteString or an Array of numbers");
    }
    function mb(a15, b7) {
      this.i = null;
      this.m = false;
      this.h = this.j = this.l = 0;
      nb(this, a15, b7);
    }
    function nb(a15, b7, c7) {
      c7 = void 0 === c7 ? {} : c7;
      a15.S = void 0 === c7.S ? false : c7.S;
      b7 && (b7 = lb(b7), a15.i = b7.buffer, a15.m = b7.C, a15.l = 0, a15.j = a15.i.length, a15.h = a15.l);
    }
    mb.prototype.reset = function() {
      this.h = this.l;
    };
    function L4(a15, b7) {
      a15.h = b7;
      if (b7 > a15.j) throw $a(a15.j, b7);
    }
    function ob(a15) {
      var b7 = a15.i, c7 = a15.h, d7 = b7[c7++], e7 = d7 & 127;
      if (d7 & 128 && (d7 = b7[c7++], e7 |= (d7 & 127) << 7, d7 & 128 && (d7 = b7[c7++], e7 |= (d7 & 127) << 14, d7 & 128 && (d7 = b7[c7++], e7 |= (d7 & 127) << 21, d7 & 128 && (d7 = b7[c7++], e7 |= d7 << 28, d7 & 128 && b7[c7++] & 128 && b7[c7++] & 128 && b7[c7++] & 128 && b7[c7++] & 128 && b7[c7++] & 128))))) throw Za();
      L4(a15, c7);
      return e7;
    }
    function pb(a15, b7) {
      if (0 > b7) throw Error("Tried to read a negative byte length: " + b7);
      var c7 = a15.h, d7 = c7 + b7;
      if (d7 > a15.j) throw $a(b7, a15.j - c7);
      a15.h = d7;
      return c7;
    }
    var qb = [];
    function rb() {
      this.h = [];
    }
    rb.prototype.length = function() {
      return this.h.length;
    };
    rb.prototype.end = function() {
      var a15 = this.h;
      this.h = [];
      return a15;
    };
    function sb(a15, b7, c7) {
      for (; 0 < c7 || 127 < b7; ) a15.h.push(b7 & 127 | 128), b7 = (b7 >>> 7 | c7 << 25) >>> 0, c7 >>>= 7;
      a15.h.push(b7);
    }
    function M5(a15, b7) {
      for (; 127 < b7; ) a15.h.push(b7 & 127 | 128), b7 >>>= 7;
      a15.h.push(b7);
    }
    function tb(a15, b7) {
      if (qb.length) {
        var c7 = qb.pop();
        nb(c7, a15, b7);
        a15 = c7;
      } else a15 = new mb(a15, b7);
      this.h = a15;
      this.j = this.h.h;
      this.i = this.l = -1;
      this.setOptions(b7);
    }
    tb.prototype.setOptions = function(a15) {
      a15 = void 0 === a15 ? {} : a15;
      this.ca = void 0 === a15.ca ? false : a15.ca;
    };
    tb.prototype.reset = function() {
      this.h.reset();
      this.j = this.h.h;
      this.i = this.l = -1;
    };
    function ub(a15) {
      var b7 = a15.h;
      if (b7.h == b7.j) return false;
      a15.j = a15.h.h;
      var c7 = ob(a15.h) >>> 0;
      b7 = c7 >>> 3;
      c7 &= 7;
      if (!(0 <= c7 && 5 >= c7)) throw Ya(c7, a15.j);
      if (1 > b7) throw Error("Invalid field number: " + b7 + " (at position " + a15.j + ")");
      a15.l = b7;
      a15.i = c7;
      return true;
    }
    function vb(a15) {
      switch (a15.i) {
        case 0:
          if (0 != a15.i) vb(a15);
          else a: {
            a15 = a15.h;
            for (var b7 = a15.h, c7 = b7 + 10, d7 = a15.i; b7 < c7; ) if (0 === (d7[b7++] & 128)) {
              L4(a15, b7);
              break a;
            }
            throw Za();
          }
          break;
        case 1:
          a15 = a15.h;
          L4(a15, a15.h + 8);
          break;
        case 2:
          2 != a15.i ? vb(a15) : (b7 = ob(a15.h) >>> 0, a15 = a15.h, L4(a15, a15.h + b7));
          break;
        case 5:
          a15 = a15.h;
          L4(a15, a15.h + 4);
          break;
        case 3:
          b7 = a15.l;
          do {
            if (!ub(a15)) throw Error("Unmatched start-group tag: stream EOF");
            if (4 == a15.i) {
              if (a15.l != b7) throw Error("Unmatched end-group tag");
              break;
            }
            vb(a15);
          } while (1);
          break;
        default:
          throw Ya(a15.i, a15.j);
      }
    }
    var wb = [];
    function xb() {
      this.j = [];
      this.i = 0;
      this.h = new rb();
    }
    function N4(a15, b7) {
      0 !== b7.length && (a15.j.push(b7), a15.i += b7.length);
    }
    function yb(a15, b7) {
      if (b7 = b7.R) {
        N4(a15, a15.h.end());
        for (var c7 = 0; c7 < b7.length; c7++) N4(a15, kb(b7[c7]) || Pa());
      }
    }
    var O4 = "function" === typeof Symbol && "symbol" === typeof Symbol() ? Symbol() : void 0;
    function P4(a15, b7) {
      if (O4) return a15[O4] |= b7;
      if (void 0 !== a15.A) return a15.A |= b7;
      Object.defineProperties(a15, { A: { value: b7, configurable: true, writable: true, enumerable: false } });
      return b7;
    }
    function zb(a15, b7) {
      O4 ? a15[O4] && (a15[O4] &= ~b7) : void 0 !== a15.A && (a15.A &= ~b7);
    }
    function Q4(a15) {
      var b7;
      O4 ? b7 = a15[O4] : b7 = a15.A;
      return null == b7 ? 0 : b7;
    }
    function R4(a15, b7) {
      O4 ? a15[O4] = b7 : void 0 !== a15.A ? a15.A = b7 : Object.defineProperties(a15, { A: { value: b7, configurable: true, writable: true, enumerable: false } });
    }
    function Ab(a15) {
      P4(a15, 1);
      return a15;
    }
    function Bb(a15, b7) {
      R4(b7, (a15 | 0) & -51);
    }
    function Cb(a15, b7) {
      R4(b7, (a15 | 18) & -41);
    }
    var Db = {};
    function Eb(a15) {
      return null !== a15 && "object" === typeof a15 && !Array.isArray(a15) && a15.constructor === Object;
    }
    var Fb, Gb = [];
    R4(Gb, 23);
    Fb = Object.freeze(Gb);
    function Hb(a15) {
      if (Q4(a15.o) & 2) throw Error("Cannot mutate an immutable Message");
    }
    function Ib(a15) {
      var b7 = a15.length;
      (b7 = b7 ? a15[b7 - 1] : void 0) && Eb(b7) ? b7.g = 1 : (b7 = {}, a15.push((b7.g = 1, b7)));
    }
    function Jb(a15) {
      var b7 = a15.i + a15.G;
      return a15.B || (a15.B = a15.o[b7] = {});
    }
    function S4(a15, b7) {
      return -1 === b7 ? null : b7 >= a15.i ? a15.B ? a15.B[b7] : void 0 : a15.o[b7 + a15.G];
    }
    function U4(a15, b7, c7, d7) {
      Hb(a15);
      Kb(a15, b7, c7, d7);
    }
    function Kb(a15, b7, c7, d7) {
      a15.j && (a15.j = void 0);
      b7 >= a15.i || d7 ? Jb(a15)[b7] = c7 : (a15.o[b7 + a15.G] = c7, (a15 = a15.B) && b7 in a15 && delete a15[b7]);
    }
    function Lb(a15, b7, c7, d7) {
      var e7 = S4(a15, b7);
      Array.isArray(e7) || (e7 = Fb);
      var g7 = Q4(e7);
      g7 & 1 || Ab(e7);
      if (d7) g7 & 2 || P4(e7, 2), c7 & 1 || Object.freeze(e7);
      else {
        d7 = !(c7 & 2);
        var f7 = g7 & 2;
        c7 & 1 || !f7 ? d7 && g7 & 16 && !f7 && zb(e7, 16) : (e7 = Ab(Array.prototype.slice.call(e7)), Kb(a15, b7, e7));
      }
      return e7;
    }
    function Mb(a15, b7) {
      var c7 = S4(a15, b7);
      var d7 = null == c7 ? c7 : "number" === typeof c7 || "NaN" === c7 || "Infinity" === c7 || "-Infinity" === c7 ? Number(c7) : void 0;
      null != d7 && d7 !== c7 && Kb(a15, b7, d7);
      return d7;
    }
    function Nb(a15, b7, c7, d7, e7) {
      a15.h || (a15.h = {});
      var g7 = a15.h[c7], f7 = Lb(a15, c7, 3, e7);
      if (!g7) {
        var h7 = f7;
        g7 = [];
        var k6 = !!(Q4(a15.o) & 16);
        f7 = !!(Q4(h7) & 2);
        var l6 = h7;
        !e7 && f7 && (h7 = Array.prototype.slice.call(h7));
        for (var m6 = f7, r7 = 0; r7 < h7.length; r7++) {
          var p7 = h7[r7];
          var n6 = b7, q5 = false;
          q5 = void 0 === q5 ? false : q5;
          p7 = Array.isArray(p7) ? new n6(p7) : q5 ? new n6() : void 0;
          if (void 0 !== p7) {
            n6 = p7.o;
            var t5 = q5 = Q4(n6);
            f7 && (t5 |= 2);
            k6 && (t5 |= 16);
            t5 != q5 && R4(n6, t5);
            n6 = t5;
            m6 = m6 || !!(2 & n6);
            g7.push(p7);
          }
        }
        a15.h[c7] = g7;
        k6 = Q4(h7);
        b7 = k6 | 33;
        b7 = m6 ? b7 & -9 : b7 | 8;
        k6 != b7 && (m6 = h7, Object.isFrozen(m6) && (m6 = Array.prototype.slice.call(m6)), R4(m6, b7), h7 = m6);
        l6 !== h7 && Kb(
          a15,
          c7,
          h7
        );
        (e7 || d7 && f7) && P4(g7, 2);
        d7 && Object.freeze(g7);
        return g7;
      }
      e7 || (e7 = Object.isFrozen(g7), d7 && !e7 ? Object.freeze(g7) : !d7 && e7 && (g7 = Array.prototype.slice.call(g7), a15.h[c7] = g7));
      return g7;
    }
    function Ob(a15, b7, c7) {
      var d7 = !!(Q4(a15.o) & 2);
      b7 = Nb(a15, b7, c7, d7, d7);
      a15 = Lb(a15, c7, 3, d7);
      if (!(d7 || Q4(a15) & 8)) {
        for (d7 = 0; d7 < b7.length; d7++) {
          c7 = b7[d7];
          if (Q4(c7.o) & 2) {
            var e7 = Pb(c7, false);
            e7.j = c7;
          } else e7 = c7;
          c7 !== e7 && (b7[d7] = e7, a15[d7] = e7.o);
        }
        P4(a15, 8);
      }
      return b7;
    }
    function V5(a15, b7, c7) {
      if (null != c7 && "number" !== typeof c7) throw Error("Value of float/double field must be a number|null|undefined, found " + typeof c7 + ": " + c7);
      U4(a15, b7, c7);
    }
    function Qb(a15, b7, c7, d7, e7) {
      Hb(a15);
      var g7 = Nb(a15, c7, b7, false, false);
      c7 = null != d7 ? d7 : new c7();
      a15 = Lb(a15, b7, 2, false);
      void 0 != e7 ? (g7.splice(e7, 0, c7), a15.splice(e7, 0, c7.o)) : (g7.push(c7), a15.push(c7.o));
      c7.C() && zb(a15, 8);
      return c7;
    }
    function Rb(a15, b7) {
      return null == a15 ? b7 : a15;
    }
    function W4(a15, b7, c7) {
      c7 = void 0 === c7 ? 0 : c7;
      return Rb(Mb(a15, b7), c7);
    }
    var Sb;
    function Tb(a15) {
      switch (typeof a15) {
        case "number":
          return isFinite(a15) ? a15 : String(a15);
        case "object":
          if (a15) if (Array.isArray(a15)) {
            if (0 !== (Q4(a15) & 128)) return a15 = Array.prototype.slice.call(a15), Ib(a15), a15;
          } else {
            if (Ia && null != a15 && a15 instanceof Uint8Array) return Ka(a15);
            if (a15 instanceof ib) {
              var b7 = a15.V;
              return null == b7 ? "" : "string" === typeof b7 ? b7 : a15.V = Ka(b7);
            }
          }
      }
      return a15;
    }
    function Ub(a15, b7, c7, d7) {
      if (null != a15) {
        if (Array.isArray(a15)) a15 = Vb(a15, b7, c7, void 0 !== d7);
        else if (Eb(a15)) {
          var e7 = {}, g7;
          for (g7 in a15) e7[g7] = Ub(a15[g7], b7, c7, d7);
          a15 = e7;
        } else a15 = b7(a15, d7);
        return a15;
      }
    }
    function Vb(a15, b7, c7, d7) {
      var e7 = Q4(a15);
      d7 = d7 ? !!(e7 & 16) : void 0;
      a15 = Array.prototype.slice.call(a15);
      for (var g7 = 0; g7 < a15.length; g7++) a15[g7] = Ub(a15[g7], b7, c7, d7);
      c7(e7, a15);
      return a15;
    }
    function Wb(a15) {
      return a15.ja === Db ? a15.toJSON() : Tb(a15);
    }
    function Xb(a15, b7) {
      a15 & 128 && Ib(b7);
    }
    function Yb(a15, b7, c7) {
      c7 = void 0 === c7 ? Cb : c7;
      if (null != a15) {
        if (Ia && a15 instanceof Uint8Array) return a15.length ? new ib(new Uint8Array(a15), Qa) : jb();
        if (Array.isArray(a15)) {
          var d7 = Q4(a15);
          if (d7 & 2) return a15;
          if (b7 && !(d7 & 32) && (d7 & 16 || 0 === d7)) return R4(a15, d7 | 2), a15;
          a15 = Vb(a15, Yb, d7 & 4 ? Cb : c7, true);
          b7 = Q4(a15);
          b7 & 4 && b7 & 2 && Object.freeze(a15);
          return a15;
        }
        return a15.ja === Db ? Zb(a15) : a15;
      }
    }
    function $b(a15, b7, c7, d7, e7, g7, f7) {
      if (a15 = a15.h && a15.h[c7]) {
        d7 = Q4(a15);
        d7 & 2 ? d7 = a15 : (g7 = Ca(a15, Zb), Cb(d7, g7), Object.freeze(g7), d7 = g7);
        Hb(b7);
        f7 = null == d7 ? Fb : Ab([]);
        if (null != d7) {
          g7 = !!d7.length;
          for (a15 = 0; a15 < d7.length; a15++) {
            var h7 = d7[a15];
            g7 = g7 && !(Q4(h7.o) & 2);
            f7[a15] = h7.o;
          }
          g7 = (g7 ? 8 : 0) | 1;
          a15 = Q4(f7);
          (a15 & g7) !== g7 && (Object.isFrozen(f7) && (f7 = Array.prototype.slice.call(f7)), R4(f7, a15 | g7));
          b7.h || (b7.h = {});
          b7.h[c7] = d7;
        } else b7.h && (b7.h[c7] = void 0);
        Kb(b7, c7, f7, e7);
      } else U4(b7, c7, Yb(d7, g7, f7), e7);
    }
    function Zb(a15) {
      if (Q4(a15.o) & 2) return a15;
      a15 = Pb(a15, true);
      P4(a15.o, 2);
      return a15;
    }
    function Pb(a15, b7) {
      var c7 = a15.o, d7 = [];
      P4(d7, 16);
      var e7 = a15.constructor.h;
      e7 && d7.push(e7);
      e7 = a15.B;
      if (e7) {
        d7.length = c7.length;
        d7.fill(void 0, d7.length, c7.length);
        var g7 = {};
        d7[d7.length - 1] = g7;
      }
      0 !== (Q4(c7) & 128) && Ib(d7);
      b7 = b7 || a15.C() ? Cb : Bb;
      g7 = a15.constructor;
      Sb = d7;
      d7 = new g7(d7);
      Sb = void 0;
      a15.R && (d7.R = a15.R.slice());
      g7 = !!(Q4(c7) & 16);
      for (var f7 = e7 ? c7.length - 1 : c7.length, h7 = 0; h7 < f7; h7++) $b(a15, d7, h7 - a15.G, c7[h7], false, g7, b7);
      if (e7) for (var k6 in e7) $b(a15, d7, +k6, e7[k6], true, g7, b7);
      return d7;
    }
    function X3(a15, b7, c7) {
      null == a15 && (a15 = Sb);
      Sb = void 0;
      var d7 = this.constructor.i || 0, e7 = 0 < d7, g7 = this.constructor.h, f7 = false;
      if (null == a15) {
        a15 = g7 ? [g7] : [];
        var h7 = 48;
        var k6 = true;
        e7 && (d7 = 0, h7 |= 128);
        R4(a15, h7);
      } else {
        if (!Array.isArray(a15)) throw Error();
        if (g7 && g7 !== a15[0]) throw Error();
        var l6 = h7 = P4(a15, 0);
        if (k6 = 0 !== (16 & l6)) (f7 = 0 !== (32 & l6)) || (l6 |= 32);
        if (e7) if (128 & l6) d7 = 0;
        else {
          if (0 < a15.length) {
            var m6 = a15[a15.length - 1];
            if (Eb(m6) && "g" in m6) {
              d7 = 0;
              l6 |= 128;
              delete m6.g;
              var r7 = true, p7;
              for (p7 in m6) {
                r7 = false;
                break;
              }
              r7 && a15.pop();
            }
          }
        }
        else if (128 & l6) throw Error();
        h7 !== l6 && R4(a15, l6);
      }
      this.G = (g7 ? 0 : -1) - d7;
      this.h = void 0;
      this.o = a15;
      a: {
        g7 = this.o.length;
        d7 = g7 - 1;
        if (g7 && (g7 = this.o[d7], Eb(g7))) {
          this.B = g7;
          this.i = d7 - this.G;
          break a;
        }
        void 0 !== b7 && -1 < b7 ? (this.i = Math.max(b7, d7 + 1 - this.G), this.B = void 0) : this.i = Number.MAX_VALUE;
      }
      if (!e7 && this.B && "g" in this.B) throw Error('Unexpected "g" flag in sparse object of message that is not a group type.');
      if (c7) {
        b7 = k6 && !f7 && true;
        e7 = this.i;
        var n6;
        for (k6 = 0; k6 < c7.length; k6++) f7 = c7[k6], f7 < e7 ? (f7 += this.G, (d7 = a15[f7]) ? ac3(d7, b7) : a15[f7] = Fb) : (n6 || (n6 = Jb(this)), (d7 = n6[f7]) ? ac3(d7, b7) : n6[f7] = Fb);
      }
    }
    X3.prototype.toJSON = function() {
      return Vb(this.o, Wb, Xb);
    };
    X3.prototype.C = function() {
      return !!(Q4(this.o) & 2);
    };
    function ac3(a15, b7) {
      if (Array.isArray(a15)) {
        var c7 = Q4(a15), d7 = 1;
        !b7 || c7 & 2 || (d7 |= 16);
        (c7 & d7) !== d7 && R4(a15, c7 | d7);
      }
    }
    X3.prototype.ja = Db;
    X3.prototype.toString = function() {
      return this.o.toString();
    };
    function bc(a15, b7, c7) {
      if (c7) {
        var d7 = {}, e7;
        for (e7 in c7) {
          var g7 = c7[e7], f7 = g7.ra;
          f7 || (d7.J = g7.xa || g7.oa.W, g7.ia ? (d7.aa = cc(g7.ia), f7 = /* @__PURE__ */ (function(h7) {
            return function(k6, l6, m6) {
              return h7.J(k6, l6, m6, h7.aa);
            };
          })(d7)) : g7.ka ? (d7.Z = dc(g7.da.P, g7.ka), f7 = /* @__PURE__ */ (function(h7) {
            return function(k6, l6, m6) {
              return h7.J(k6, l6, m6, h7.Z);
            };
          })(d7)) : f7 = d7.J, g7.ra = f7);
          f7(b7, a15, g7.da);
          d7 = { J: d7.J, aa: d7.aa, Z: d7.Z };
        }
      }
      yb(b7, a15);
    }
    var ec = Symbol();
    function fc(a15, b7, c7) {
      return a15[ec] || (a15[ec] = function(d7, e7) {
        return b7(d7, e7, c7);
      });
    }
    function gc(a15) {
      var b7 = a15[ec];
      if (!b7) {
        var c7 = hc(a15);
        b7 = function(d7, e7) {
          return ic(d7, e7, c7);
        };
        a15[ec] = b7;
      }
      return b7;
    }
    function jc(a15) {
      var b7 = a15.ia;
      if (b7) return gc(b7);
      if (b7 = a15.wa) return fc(a15.da.P, b7, a15.ka);
    }
    function kc(a15) {
      var b7 = jc(a15), c7 = a15.da, d7 = a15.oa.U;
      return b7 ? function(e7, g7) {
        return d7(e7, g7, c7, b7);
      } : function(e7, g7) {
        return d7(e7, g7, c7);
      };
    }
    function lc(a15, b7) {
      var c7 = a15[b7];
      "function" == typeof c7 && 0 === c7.length && (c7 = c7(), a15[b7] = c7);
      return Array.isArray(c7) && (mc in c7 || nc in c7 || 0 < c7.length && "function" == typeof c7[0]) ? c7 : void 0;
    }
    function oc(a15, b7, c7, d7, e7, g7) {
      b7.P = a15[0];
      var f7 = 1;
      if (a15.length > f7 && "number" !== typeof a15[f7]) {
        var h7 = a15[f7++];
        c7(b7, h7);
      }
      for (; f7 < a15.length; ) {
        c7 = a15[f7++];
        for (var k6 = f7 + 1; k6 < a15.length && "number" !== typeof a15[k6]; ) k6++;
        h7 = a15[f7++];
        k6 -= f7;
        switch (k6) {
          case 0:
            d7(b7, c7, h7);
            break;
          case 1:
            (k6 = lc(a15, f7)) ? (f7++, e7(b7, c7, h7, k6)) : d7(b7, c7, h7, a15[f7++]);
            break;
          case 2:
            k6 = f7++;
            k6 = lc(a15, k6);
            e7(b7, c7, h7, k6, a15[f7++]);
            break;
          case 3:
            g7(b7, c7, h7, a15[f7++], a15[f7++], a15[f7++]);
            break;
          case 4:
            g7(b7, c7, h7, a15[f7++], a15[f7++], a15[f7++], a15[f7++]);
            break;
          default:
            throw Error("unexpected number of binary field arguments: " + k6);
        }
      }
      return b7;
    }
    var pc = Symbol();
    function cc(a15) {
      var b7 = a15[pc];
      if (!b7) {
        var c7 = qc(a15);
        b7 = function(d7, e7) {
          return rc(d7, e7, c7);
        };
        a15[pc] = b7;
      }
      return b7;
    }
    function dc(a15, b7) {
      var c7 = a15[pc];
      c7 || (c7 = function(d7, e7) {
        return bc(d7, e7, b7);
      }, a15[pc] = c7);
      return c7;
    }
    var nc = Symbol();
    function sc(a15, b7) {
      a15.push(b7);
    }
    function tc(a15, b7, c7) {
      a15.push(b7, c7.W);
    }
    function uc(a15, b7, c7, d7) {
      var e7 = cc(d7), g7 = qc(d7).P, f7 = c7.W;
      a15.push(b7, function(h7, k6, l6) {
        return f7(h7, k6, l6, g7, e7);
      });
    }
    function vc(a15, b7, c7, d7, e7, g7) {
      var f7 = dc(d7, g7), h7 = c7.W;
      a15.push(b7, function(k6, l6, m6) {
        return h7(k6, l6, m6, d7, f7);
      });
    }
    function qc(a15) {
      var b7 = a15[nc];
      if (b7) return b7;
      b7 = oc(a15, a15[nc] = [], sc, tc, uc, vc);
      mc in a15 && nc in a15 && (a15.length = 0);
      return b7;
    }
    var mc = Symbol();
    function wc(a15, b7) {
      a15[0] = b7;
    }
    function xc(a15, b7, c7, d7) {
      var e7 = c7.U;
      a15[b7] = d7 ? function(g7, f7, h7) {
        return e7(g7, f7, h7, d7);
      } : e7;
    }
    function yc(a15, b7, c7, d7, e7) {
      var g7 = c7.U, f7 = gc(d7), h7 = hc(d7).P;
      a15[b7] = function(k6, l6, m6) {
        return g7(k6, l6, m6, h7, f7, e7);
      };
    }
    function zc(a15, b7, c7, d7, e7, g7, f7) {
      var h7 = c7.U, k6 = fc(d7, e7, g7);
      a15[b7] = function(l6, m6, r7) {
        return h7(l6, m6, r7, d7, k6, f7);
      };
    }
    function hc(a15) {
      var b7 = a15[mc];
      if (b7) return b7;
      b7 = oc(a15, a15[mc] = {}, wc, xc, yc, zc);
      mc in a15 && nc in a15 && (a15.length = 0);
      return b7;
    }
    function ic(a15, b7, c7) {
      for (; ub(b7) && 4 != b7.i; ) {
        var d7 = b7.l, e7 = c7[d7];
        if (!e7) {
          var g7 = c7[0];
          g7 && (g7 = g7[d7]) && (e7 = c7[d7] = kc(g7));
        }
        if (!e7 || !e7(b7, a15, d7)) {
          e7 = b7;
          d7 = a15;
          g7 = e7.j;
          vb(e7);
          var f7 = e7;
          if (!f7.ca) {
            e7 = f7.h.h - g7;
            f7.h.h = g7;
            f7 = f7.h;
            if (0 == e7) e7 = jb();
            else {
              g7 = pb(f7, e7);
              if (f7.S && f7.m) e7 = f7.i.subarray(g7, g7 + e7);
              else {
                f7 = f7.i;
                var h7 = g7;
                e7 = g7 + e7;
                e7 = h7 === e7 ? Pa() : Ra ? f7.slice(h7, e7) : new Uint8Array(f7.subarray(h7, e7));
              }
              e7 = 0 == e7.length ? jb() : new ib(e7, Qa);
            }
            (g7 = d7.R) ? g7.push(e7) : d7.R = [e7];
          }
        }
      }
      return a15;
    }
    function rc(a15, b7, c7) {
      for (var d7 = c7.length, e7 = 1 == d7 % 2, g7 = e7 ? 1 : 0; g7 < d7; g7 += 2) (0, c7[g7 + 1])(b7, a15, c7[g7]);
      bc(a15, b7, e7 ? c7[0] : void 0);
    }
    function Ac(a15, b7) {
      return { U: a15, W: b7 };
    }
    var Y3 = Ac(function(a15, b7, c7) {
      if (5 !== a15.i) return false;
      a15 = a15.h;
      var d7 = a15.i, e7 = a15.h, g7 = d7[e7];
      var f7 = d7[e7 + 1];
      var h7 = d7[e7 + 2];
      d7 = d7[e7 + 3];
      L4(a15, a15.h + 4);
      f7 = (g7 << 0 | f7 << 8 | h7 << 16 | d7 << 24) >>> 0;
      a15 = 2 * (f7 >> 31) + 1;
      g7 = f7 >>> 23 & 255;
      f7 &= 8388607;
      U4(b7, c7, 255 == g7 ? f7 ? NaN : Infinity * a15 : 0 == g7 ? a15 * Math.pow(2, -149) * f7 : a15 * Math.pow(2, g7 - 150) * (f7 + Math.pow(2, 23)));
      return true;
    }, function(a15, b7, c7) {
      b7 = Mb(b7, c7);
      if (null != b7) {
        M5(a15.h, 8 * c7 + 5);
        a15 = a15.h;
        var d7 = +b7;
        0 === d7 ? 0 < 1 / d7 ? G4 = H4 = 0 : (H4 = 0, G4 = 2147483648) : isNaN(d7) ? (H4 = 0, G4 = 2147483647) : (d7 = (c7 = 0 > d7 ? -2147483648 : 0) ? -d7 : d7, 34028234663852886e22 < d7 ? (H4 = 0, G4 = (c7 | 2139095040) >>> 0) : 11754943508222875e-54 > d7 ? (d7 = Math.round(d7 / Math.pow(2, -149)), H4 = 0, G4 = (c7 | d7) >>> 0) : (b7 = Math.floor(Math.log(d7) / Math.LN2), d7 *= Math.pow(2, -b7), d7 = Math.round(8388608 * d7), 16777216 <= d7 && ++b7, H4 = 0, G4 = (c7 | b7 + 127 << 23 | d7 & 8388607) >>> 0));
        c7 = G4;
        a15.h.push(c7 >>> 0 & 255);
        a15.h.push(c7 >>> 8 & 255);
        a15.h.push(c7 >>> 16 & 255);
        a15.h.push(c7 >>> 24 & 255);
      }
    }), Bc = Ac(function(a15, b7, c7) {
      if (0 !== a15.i) return false;
      var d7 = a15.h, e7 = 0, g7 = a15 = 0, f7 = d7.i, h7 = d7.h;
      do {
        var k6 = f7[h7++];
        e7 |= (k6 & 127) << g7;
        g7 += 7;
      } while (32 > g7 && k6 & 128);
      32 < g7 && (a15 |= (k6 & 127) >> 4);
      for (g7 = 3; 32 > g7 && k6 & 128; g7 += 7) k6 = f7[h7++], a15 |= (k6 & 127) << g7;
      L4(
        d7,
        h7
      );
      if (128 > k6) {
        d7 = e7 >>> 0;
        k6 = a15 >>> 0;
        if (a15 = k6 & 2147483648) d7 = ~d7 + 1 >>> 0, k6 = ~k6 >>> 0, 0 == d7 && (k6 = k6 + 1 >>> 0);
        d7 = 4294967296 * k6 + (d7 >>> 0);
      } else throw Za();
      U4(b7, c7, a15 ? -d7 : d7);
      return true;
    }, function(a15, b7, c7) {
      b7 = S4(b7, c7);
      null != b7 && ("string" === typeof b7 && Wa(b7), null != b7 && (M5(a15.h, 8 * c7), "number" === typeof b7 ? (a15 = a15.h, Sa(b7), sb(a15, G4, H4)) : (c7 = Wa(b7), sb(a15.h, c7.i, c7.h))));
    }), Cc = Ac(function(a15, b7, c7) {
      if (0 !== a15.i) return false;
      U4(b7, c7, ob(a15.h));
      return true;
    }, function(a15, b7, c7) {
      b7 = S4(b7, c7);
      if (null != b7 && null != b7) if (M5(a15.h, 8 * c7), a15 = a15.h, c7 = b7, 0 <= c7) M5(a15, c7);
      else {
        for (b7 = 0; 9 > b7; b7++) a15.h.push(c7 & 127 | 128), c7 >>= 7;
        a15.h.push(1);
      }
    }), Dc = Ac(function(a15, b7, c7) {
      if (2 !== a15.i) return false;
      var d7 = ob(a15.h) >>> 0;
      a15 = a15.h;
      var e7 = pb(a15, d7);
      a15 = a15.i;
      if (db) {
        var g7 = a15, f7;
        (f7 = cb) || (f7 = cb = new TextDecoder("utf-8", { fatal: true }));
        a15 = e7 + d7;
        g7 = 0 === e7 && a15 === g7.length ? g7 : g7.subarray(e7, a15);
        try {
          var h7 = f7.decode(g7);
        } catch (r7) {
          if (void 0 === bb) {
            try {
              f7.decode(new Uint8Array([128]));
            } catch (p7) {
            }
            try {
              f7.decode(new Uint8Array([97])), bb = true;
            } catch (p7) {
              bb = false;
            }
          }
          !bb && (cb = void 0);
          throw r7;
        }
      } else {
        h7 = e7;
        d7 = h7 + d7;
        e7 = [];
        for (var k6 = null, l6, m6; h7 < d7; ) l6 = a15[h7++], 128 > l6 ? e7.push(l6) : 224 > l6 ? h7 >= d7 ? K4() : (m6 = a15[h7++], 194 > l6 || 128 !== (m6 & 192) ? (h7--, K4()) : e7.push((l6 & 31) << 6 | m6 & 63)) : 240 > l6 ? h7 >= d7 - 1 ? K4() : (m6 = a15[h7++], 128 !== (m6 & 192) || 224 === l6 && 160 > m6 || 237 === l6 && 160 <= m6 || 128 !== ((g7 = a15[h7++]) & 192) ? (h7--, K4()) : e7.push((l6 & 15) << 12 | (m6 & 63) << 6 | g7 & 63)) : 244 >= l6 ? h7 >= d7 - 2 ? K4() : (m6 = a15[h7++], 128 !== (m6 & 192) || 0 !== (l6 << 28) + (m6 - 144) >> 30 || 128 !== ((g7 = a15[h7++]) & 192) || 128 !== ((f7 = a15[h7++]) & 192) ? (h7--, K4()) : (l6 = (l6 & 7) << 18 | (m6 & 63) << 12 | (g7 & 63) << 6 | f7 & 63, l6 -= 65536, e7.push((l6 >> 10 & 1023) + 55296, (l6 & 1023) + 56320))) : K4(), 8192 <= e7.length && (k6 = ab3(k6, e7), e7.length = 0);
        h7 = ab3(k6, e7);
      }
      U4(b7, c7, h7);
      return true;
    }, function(a15, b7, c7) {
      b7 = S4(b7, c7);
      if (null != b7) {
        var d7 = false;
        d7 = void 0 === d7 ? false : d7;
        if (fb) {
          if (d7 && /(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])/.test(b7)) throw Error("Found an unpaired surrogate");
          b7 = (eb || (eb = new TextEncoder())).encode(b7);
        } else {
          for (var e7 = 0, g7 = new Uint8Array(3 * b7.length), f7 = 0; f7 < b7.length; f7++) {
            var h7 = b7.charCodeAt(f7);
            if (128 > h7) g7[e7++] = h7;
            else {
              if (2048 > h7) g7[e7++] = h7 >> 6 | 192;
              else {
                if (55296 <= h7 && 57343 >= h7) {
                  if (56319 >= h7 && f7 < b7.length) {
                    var k6 = b7.charCodeAt(++f7);
                    if (56320 <= k6 && 57343 >= k6) {
                      h7 = 1024 * (h7 - 55296) + k6 - 56320 + 65536;
                      g7[e7++] = h7 >> 18 | 240;
                      g7[e7++] = h7 >> 12 & 63 | 128;
                      g7[e7++] = h7 >> 6 & 63 | 128;
                      g7[e7++] = h7 & 63 | 128;
                      continue;
                    } else f7--;
                  }
                  if (d7) throw Error("Found an unpaired surrogate");
                  h7 = 65533;
                }
                g7[e7++] = h7 >> 12 | 224;
                g7[e7++] = h7 >> 6 & 63 | 128;
              }
              g7[e7++] = h7 & 63 | 128;
            }
          }
          b7 = e7 === g7.length ? g7 : g7.subarray(0, e7);
        }
        M5(a15.h, 8 * c7 + 2);
        M5(a15.h, b7.length);
        N4(a15, a15.h.end());
        N4(a15, b7);
      }
    }), Ec = Ac(function(a15, b7, c7, d7, e7) {
      if (2 !== a15.i) return false;
      b7 = Qb(b7, c7, d7);
      c7 = a15.h.j;
      d7 = ob(a15.h) >>> 0;
      var g7 = a15.h.h + d7, f7 = g7 - c7;
      0 >= f7 && (a15.h.j = g7, e7(b7, a15, void 0, void 0, void 0), f7 = g7 - a15.h.h);
      if (f7) throw Error("Message parsing ended unexpectedly. Expected to read " + (d7 + " bytes, instead read " + (d7 - f7) + " bytes, either the data ended unexpectedly or the message misreported its own length"));
      a15.h.h = g7;
      a15.h.j = c7;
      return true;
    }, function(a15, b7, c7, d7, e7) {
      b7 = Ob(b7, d7, c7);
      if (null != b7) for (d7 = 0; d7 < b7.length; d7++) {
        var g7 = a15;
        M5(g7.h, 8 * c7 + 2);
        var f7 = g7.h.end();
        N4(g7, f7);
        f7.push(g7.i);
        g7 = f7;
        e7(b7[d7], a15);
        f7 = a15;
        var h7 = g7.pop();
        for (h7 = f7.i + f7.h.length() - h7; 127 < h7; ) g7.push(h7 & 127 | 128), h7 >>>= 7, f7.i++;
        g7.push(h7);
        f7.i++;
      }
    });
    function Fc(a15) {
      return function(b7, c7) {
        a: {
          if (wb.length) {
            var d7 = wb.pop();
            d7.setOptions(c7);
            nb(d7.h, b7, c7);
            b7 = d7;
          } else b7 = new tb(b7, c7);
          try {
            var e7 = hc(a15);
            var g7 = ic(new e7.P(), b7, e7);
            break a;
          } finally {
            e7 = b7.h, e7.i = null, e7.m = false, e7.l = 0, e7.j = 0, e7.h = 0, e7.S = false, b7.l = -1, b7.i = -1, 100 > wb.length && wb.push(b7);
          }
          g7 = void 0;
        }
        return g7;
      };
    }
    function Gc(a15) {
      return function() {
        var b7 = new xb();
        rc(this, b7, qc(a15));
        N4(b7, b7.h.end());
        for (var c7 = new Uint8Array(b7.i), d7 = b7.j, e7 = d7.length, g7 = 0, f7 = 0; f7 < e7; f7++) {
          var h7 = d7[f7];
          c7.set(h7, g7);
          g7 += h7.length;
        }
        b7.j = [c7];
        return c7;
      };
    }
    function Z3(a15) {
      X3.call(this, a15);
    }
    na(Z3, X3);
    var Hc = [Z3, 1, Cc, 2, Y3, 3, Dc, 4, Dc];
    Z3.prototype.l = Gc(Hc);
    function Ic(a15) {
      X3.call(this, a15, -1, Jc);
    }
    na(Ic, X3);
    Ic.prototype.addClassification = function(a15, b7) {
      Qb(this, 1, Z3, a15, b7);
      return this;
    };
    var Jc = [1], Kc = Fc([Ic, 1, Ec, Hc]);
    function Lc(a15) {
      X3.call(this, a15);
    }
    na(Lc, X3);
    var Mc = [Lc, 1, Y3, 2, Y3, 3, Y3, 4, Y3, 5, Y3];
    Lc.prototype.l = Gc(Mc);
    function Nc(a15) {
      X3.call(this, a15, -1, Oc);
    }
    na(Nc, X3);
    var Oc = [1], Pc = Fc([Nc, 1, Ec, Mc]);
    function Qc(a15) {
      X3.call(this, a15);
    }
    na(Qc, X3);
    var Rc = [Qc, 1, Y3, 2, Y3, 3, Y3, 4, Y3, 5, Y3, 6, Bc], Sc = Fc(Rc);
    Qc.prototype.l = Gc(Rc);
    function Tc(a15, b7, c7) {
      c7 = a15.createShader(0 === c7 ? a15.VERTEX_SHADER : a15.FRAGMENT_SHADER);
      a15.shaderSource(c7, b7);
      a15.compileShader(c7);
      if (!a15.getShaderParameter(c7, a15.COMPILE_STATUS)) throw Error("Could not compile WebGL shader.\n\n" + a15.getShaderInfoLog(c7));
      return c7;
    }
    function Uc(a15) {
      return Ob(a15, Z3, 1).map(function(b7) {
        var c7 = S4(b7, 1);
        return { index: null == c7 ? 0 : c7, qa: W4(b7, 2), label: null != S4(b7, 3) ? Rb(S4(b7, 3), "") : void 0, displayName: null != S4(b7, 4) ? Rb(S4(b7, 4), "") : void 0 };
      });
    }
    function Vc(a15) {
      return { x: W4(a15, 1), y: W4(a15, 2), z: W4(a15, 3), visibility: null != Mb(a15, 4) ? W4(a15, 4) : void 0 };
    }
    function Wc(a15, b7) {
      this.i = a15;
      this.h = b7;
      this.m = 0;
    }
    function Xc(a15, b7, c7) {
      Yc(a15, b7);
      if ("function" === typeof a15.h.canvas.transferToImageBitmap) return Promise.resolve(a15.h.canvas.transferToImageBitmap());
      if (c7) return Promise.resolve(a15.h.canvas);
      if ("function" === typeof createImageBitmap) return createImageBitmap(a15.h.canvas);
      void 0 === a15.j && (a15.j = document.createElement("canvas"));
      return new Promise(function(d7) {
        a15.j.height = a15.h.canvas.height;
        a15.j.width = a15.h.canvas.width;
        a15.j.getContext("2d", {}).drawImage(a15.h.canvas, 0, 0, a15.h.canvas.width, a15.h.canvas.height);
        d7(a15.j);
      });
    }
    function Yc(a15, b7) {
      var c7 = a15.h;
      if (void 0 === a15.s) {
        var d7 = Tc(c7, "\n  attribute vec2 aVertex;\n  attribute vec2 aTex;\n  varying vec2 vTex;\n  void main(void) {\n    gl_Position = vec4(aVertex, 0.0, 1.0);\n    vTex = aTex;\n  }", 0), e7 = Tc(c7, "\n  precision mediump float;\n  varying vec2 vTex;\n  uniform sampler2D sampler0;\n  void main(){\n    gl_FragColor = texture2D(sampler0, vTex);\n  }", 1), g7 = c7.createProgram();
        c7.attachShader(g7, d7);
        c7.attachShader(g7, e7);
        c7.linkProgram(g7);
        if (!c7.getProgramParameter(g7, c7.LINK_STATUS)) throw Error("Could not compile WebGL program.\n\n" + c7.getProgramInfoLog(g7));
        d7 = a15.s = g7;
        c7.useProgram(d7);
        e7 = c7.getUniformLocation(d7, "sampler0");
        a15.l = { O: c7.getAttribLocation(d7, "aVertex"), N: c7.getAttribLocation(d7, "aTex"), ya: e7 };
        a15.v = c7.createBuffer();
        c7.bindBuffer(c7.ARRAY_BUFFER, a15.v);
        c7.enableVertexAttribArray(a15.l.O);
        c7.vertexAttribPointer(a15.l.O, 2, c7.FLOAT, false, 0, 0);
        c7.bufferData(c7.ARRAY_BUFFER, new Float32Array([-1, -1, -1, 1, 1, 1, 1, -1]), c7.STATIC_DRAW);
        c7.bindBuffer(c7.ARRAY_BUFFER, null);
        a15.u = c7.createBuffer();
        c7.bindBuffer(c7.ARRAY_BUFFER, a15.u);
        c7.enableVertexAttribArray(a15.l.N);
        c7.vertexAttribPointer(
          a15.l.N,
          2,
          c7.FLOAT,
          false,
          0,
          0
        );
        c7.bufferData(c7.ARRAY_BUFFER, new Float32Array([0, 1, 0, 0, 1, 0, 1, 1]), c7.STATIC_DRAW);
        c7.bindBuffer(c7.ARRAY_BUFFER, null);
        c7.uniform1i(e7, 0);
      }
      d7 = a15.l;
      c7.useProgram(a15.s);
      c7.canvas.width = b7.width;
      c7.canvas.height = b7.height;
      c7.viewport(0, 0, b7.width, b7.height);
      c7.activeTexture(c7.TEXTURE0);
      a15.i.bindTexture2d(b7.glName);
      c7.enableVertexAttribArray(d7.O);
      c7.bindBuffer(c7.ARRAY_BUFFER, a15.v);
      c7.vertexAttribPointer(d7.O, 2, c7.FLOAT, false, 0, 0);
      c7.enableVertexAttribArray(d7.N);
      c7.bindBuffer(c7.ARRAY_BUFFER, a15.u);
      c7.vertexAttribPointer(
        d7.N,
        2,
        c7.FLOAT,
        false,
        0,
        0
      );
      c7.bindFramebuffer(c7.DRAW_FRAMEBUFFER ? c7.DRAW_FRAMEBUFFER : c7.FRAMEBUFFER, null);
      c7.clearColor(0, 0, 0, 0);
      c7.clear(c7.COLOR_BUFFER_BIT);
      c7.colorMask(true, true, true, true);
      c7.drawArrays(c7.TRIANGLE_FAN, 0, 4);
      c7.disableVertexAttribArray(d7.O);
      c7.disableVertexAttribArray(d7.N);
      c7.bindBuffer(c7.ARRAY_BUFFER, null);
      a15.i.bindTexture2d(0);
    }
    function Zc(a15) {
      this.h = a15;
    }
    var $c = new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 4, 1, 96, 0, 0, 3, 2, 1, 0, 10, 9, 1, 7, 0, 65, 0, 253, 15, 26, 11]);
    function ad3(a15, b7) {
      return b7 + a15;
    }
    function bd(a15, b7) {
      window[a15] = b7;
    }
    function cd(a15) {
      var b7 = document.createElement("script");
      b7.setAttribute("src", a15);
      b7.setAttribute("crossorigin", "anonymous");
      return new Promise(function(c7) {
        b7.addEventListener("load", function() {
          c7();
        }, false);
        b7.addEventListener("error", function() {
          c7();
        }, false);
        document.body.appendChild(b7);
      });
    }
    function dd() {
      return E4(function(a15) {
        switch (a15.h) {
          case 1:
            return a15.s = 2, D4(a15, WebAssembly.instantiate($c), 4);
          case 4:
            a15.h = 3;
            a15.s = 0;
            break;
          case 2:
            return a15.s = 0, a15.l = null, a15.return(false);
          case 3:
            return a15.return(true);
        }
      });
    }
    function ed(a15) {
      this.h = a15;
      this.listeners = {};
      this.l = {};
      this.L = {};
      this.s = {};
      this.v = {};
      this.M = this.u = this.ga = true;
      this.I = Promise.resolve();
      this.fa = "";
      this.D = {};
      this.locateFile = a15 && a15.locateFile || ad3;
      if ("object" === typeof window) var b7 = window.location.pathname.toString().substring(0, window.location.pathname.toString().lastIndexOf("/")) + "/";
      else if ("undefined" !== typeof location) b7 = location.pathname.toString().substring(0, location.pathname.toString().lastIndexOf("/")) + "/";
      else throw Error("solutions can only be loaded on a web page or in a web worker");
      this.ha = b7;
      if (a15.options) {
        b7 = A4(Object.keys(a15.options));
        for (var c7 = b7.next(); !c7.done; c7 = b7.next()) {
          c7 = c7.value;
          var d7 = a15.options[c7].default;
          void 0 !== d7 && (this.l[c7] = "function" === typeof d7 ? d7() : d7);
        }
      }
    }
    x4 = ed.prototype;
    x4.close = function() {
      this.j && this.j.delete();
      return Promise.resolve();
    };
    function fd(a15) {
      var b7, c7, d7, e7, g7, f7, h7, k6, l6, m6, r7;
      return E4(function(p7) {
        switch (p7.h) {
          case 1:
            if (!a15.ga) return p7.return();
            b7 = void 0 === a15.h.files ? [] : "function" === typeof a15.h.files ? a15.h.files(a15.l) : a15.h.files;
            return D4(p7, dd(), 2);
          case 2:
            c7 = p7.i;
            if ("object" === typeof window) return bd("createMediapipeSolutionsWasm", { locateFile: a15.locateFile }), bd("createMediapipeSolutionsPackedAssets", { locateFile: a15.locateFile }), f7 = b7.filter(function(n6) {
              return void 0 !== n6.data;
            }), h7 = b7.filter(function(n6) {
              return void 0 === n6.data;
            }), k6 = Promise.all(f7.map(function(n6) {
              var q5 = gd(a15, n6.url);
              if (void 0 !== n6.path) {
                var t5 = n6.path;
                q5 = q5.then(function(w5) {
                  a15.overrideFile(t5, w5);
                  return Promise.resolve(w5);
                });
              }
              return q5;
            })), l6 = Promise.all(h7.map(function(n6) {
              return void 0 === n6.simd || n6.simd && c7 || !n6.simd && !c7 ? cd(a15.locateFile(n6.url, a15.ha)) : Promise.resolve();
            })).then(function() {
              var n6, q5, t5;
              return E4(function(w5) {
                if (1 == w5.h) return n6 = window.createMediapipeSolutionsWasm, q5 = window.createMediapipeSolutionsPackedAssets, t5 = a15, D4(w5, n6(q5), 2);
                t5.i = w5.i;
                w5.h = 0;
              });
            }), m6 = (function() {
              return E4(function(n6) {
                a15.h.graph && a15.h.graph.url ? n6 = D4(
                  n6,
                  gd(a15, a15.h.graph.url),
                  0
                ) : (n6.h = 0, n6 = void 0);
                return n6;
              });
            })(), D4(p7, Promise.all([l6, k6, m6]), 7);
            if ("function" !== typeof importScripts) throw Error("solutions can only be loaded on a web page or in a web worker");
            d7 = b7.filter(function(n6) {
              return void 0 === n6.simd || n6.simd && c7 || !n6.simd && !c7;
            }).map(function(n6) {
              return a15.locateFile(n6.url, a15.ha);
            });
            importScripts.apply(null, ea(d7));
            e7 = a15;
            return D4(p7, createMediapipeSolutionsWasm(Module), 6);
          case 6:
            e7.i = p7.i;
            a15.m = new OffscreenCanvas(1, 1);
            a15.i.canvas = a15.m;
            g7 = a15.i.GL.createContext(a15.m, {
              antialias: false,
              alpha: false,
              va: "undefined" !== typeof WebGL2RenderingContext ? 2 : 1
            });
            a15.i.GL.makeContextCurrent(g7);
            p7.h = 4;
            break;
          case 7:
            a15.m = document.createElement("canvas");
            r7 = a15.m.getContext("webgl2", {});
            if (!r7 && (r7 = a15.m.getContext("webgl", {}), !r7)) return alert("Failed to create WebGL canvas context when passing video frame."), p7.return();
            a15.K = r7;
            a15.i.canvas = a15.m;
            a15.i.createContext(a15.m, true, true, {});
          case 4:
            a15.j = new a15.i.SolutionWasm(), a15.ga = false, p7.h = 0;
        }
      });
    }
    function hd(a15) {
      var b7, c7, d7, e7, g7, f7, h7, k6;
      return E4(function(l6) {
        if (1 == l6.h) {
          if (a15.h.graph && a15.h.graph.url && a15.fa === a15.h.graph.url) return l6.return();
          a15.u = true;
          if (!a15.h.graph || !a15.h.graph.url) {
            l6.h = 2;
            return;
          }
          a15.fa = a15.h.graph.url;
          return D4(l6, gd(a15, a15.h.graph.url), 3);
        }
        2 != l6.h && (b7 = l6.i, a15.j.loadGraph(b7));
        c7 = A4(Object.keys(a15.D));
        for (d7 = c7.next(); !d7.done; d7 = c7.next()) e7 = d7.value, a15.j.overrideFile(e7, a15.D[e7]);
        a15.D = {};
        if (a15.h.listeners) for (g7 = A4(a15.h.listeners), f7 = g7.next(); !f7.done; f7 = g7.next()) h7 = f7.value, id(a15, h7);
        k6 = a15.l;
        a15.l = {};
        a15.setOptions(k6);
        l6.h = 0;
      });
    }
    x4.reset = function() {
      var a15 = this;
      return E4(function(b7) {
        a15.j && (a15.j.reset(), a15.s = {}, a15.v = {});
        b7.h = 0;
      });
    };
    x4.setOptions = function(a15, b7) {
      var c7 = this;
      if (b7 = b7 || this.h.options) {
        for (var d7 = [], e7 = [], g7 = {}, f7 = A4(Object.keys(a15)), h7 = f7.next(); !h7.done; g7 = { X: g7.X, Y: g7.Y }, h7 = f7.next()) if (h7 = h7.value, !(h7 in this.l && this.l[h7] === a15[h7])) {
          this.l[h7] = a15[h7];
          var k6 = b7[h7];
          void 0 !== k6 && (k6.onChange && (g7.X = k6.onChange, g7.Y = a15[h7], d7.push(/* @__PURE__ */ (function(l6) {
            return function() {
              var m6;
              return E4(function(r7) {
                if (1 == r7.h) return D4(r7, l6.X(l6.Y), 2);
                m6 = r7.i;
                true === m6 && (c7.u = true);
                r7.h = 0;
              });
            };
          })(g7))), k6.graphOptionXref && (h7 = Object.assign(
            {},
            { calculatorName: "", calculatorIndex: 0 },
            k6.graphOptionXref,
            { valueNumber: 1 === k6.type ? a15[h7] : 0, valueBoolean: 0 === k6.type ? a15[h7] : false, valueString: 2 === k6.type ? a15[h7] : "" }
          ), e7.push(h7)));
        }
        if (0 !== d7.length || 0 !== e7.length) this.u = true, this.H = (void 0 === this.H ? [] : this.H).concat(e7), this.F = (void 0 === this.F ? [] : this.F).concat(d7);
      }
    };
    function jd(a15) {
      var b7, c7, d7, e7, g7, f7, h7;
      return E4(function(k6) {
        switch (k6.h) {
          case 1:
            if (!a15.u) return k6.return();
            if (!a15.F) {
              k6.h = 2;
              break;
            }
            b7 = A4(a15.F);
            c7 = b7.next();
          case 3:
            if (c7.done) {
              k6.h = 5;
              break;
            }
            d7 = c7.value;
            return D4(k6, d7(), 4);
          case 4:
            c7 = b7.next();
            k6.h = 3;
            break;
          case 5:
            a15.F = void 0;
          case 2:
            if (a15.H) {
              e7 = new a15.i.GraphOptionChangeRequestList();
              g7 = A4(a15.H);
              for (f7 = g7.next(); !f7.done; f7 = g7.next()) h7 = f7.value, e7.push_back(h7);
              a15.j.changeOptions(e7);
              e7.delete();
              a15.H = void 0;
            }
            a15.u = false;
            k6.h = 0;
        }
      });
    }
    x4.initialize = function() {
      var a15 = this;
      return E4(function(b7) {
        return 1 == b7.h ? D4(b7, fd(a15), 2) : 3 != b7.h ? D4(b7, hd(a15), 3) : D4(b7, jd(a15), 0);
      });
    };
    function gd(a15, b7) {
      var c7, d7;
      return E4(function(e7) {
        if (b7 in a15.L) return e7.return(a15.L[b7]);
        c7 = a15.locateFile(b7, "");
        d7 = fetch(c7).then(function(g7) {
          return g7.arrayBuffer();
        });
        a15.L[b7] = d7;
        return e7.return(d7);
      });
    }
    x4.overrideFile = function(a15, b7) {
      this.j ? this.j.overrideFile(a15, b7) : this.D[a15] = b7;
    };
    x4.clearOverriddenFiles = function() {
      this.D = {};
      this.j && this.j.clearOverriddenFiles();
    };
    x4.send = function(a15, b7) {
      var c7 = this, d7, e7, g7, f7, h7, k6, l6, m6, r7;
      return E4(function(p7) {
        switch (p7.h) {
          case 1:
            if (!c7.h.inputs) return p7.return();
            d7 = 1e3 * (void 0 === b7 || null === b7 ? performance.now() : b7);
            return D4(p7, c7.I, 2);
          case 2:
            return D4(p7, c7.initialize(), 3);
          case 3:
            e7 = new c7.i.PacketDataList();
            g7 = A4(Object.keys(a15));
            for (f7 = g7.next(); !f7.done; f7 = g7.next()) if (h7 = f7.value, k6 = c7.h.inputs[h7]) {
              a: {
                var n6 = a15[h7];
                switch (k6.type) {
                  case "video":
                    var q5 = c7.s[k6.stream];
                    q5 || (q5 = new Wc(c7.i, c7.K), c7.s[k6.stream] = q5);
                    0 === q5.m && (q5.m = q5.i.createTexture());
                    if ("undefined" !== typeof HTMLVideoElement && n6 instanceof HTMLVideoElement) {
                      var t5 = n6.videoWidth;
                      var w5 = n6.videoHeight;
                    } else "undefined" !== typeof HTMLImageElement && n6 instanceof HTMLImageElement ? (t5 = n6.naturalWidth, w5 = n6.naturalHeight) : (t5 = n6.width, w5 = n6.height);
                    w5 = { glName: q5.m, width: t5, height: w5 };
                    t5 = q5.h;
                    t5.canvas.width = w5.width;
                    t5.canvas.height = w5.height;
                    t5.activeTexture(t5.TEXTURE0);
                    q5.i.bindTexture2d(q5.m);
                    t5.texImage2D(t5.TEXTURE_2D, 0, t5.RGBA, t5.RGBA, t5.UNSIGNED_BYTE, n6);
                    q5.i.bindTexture2d(0);
                    q5 = w5;
                    break a;
                  case "detections":
                    q5 = c7.s[k6.stream];
                    q5 || (q5 = new Zc(c7.i), c7.s[k6.stream] = q5);
                    q5.data || (q5.data = new q5.h.DetectionListData());
                    q5.data.reset(n6.length);
                    for (w5 = 0; w5 < n6.length; ++w5) {
                      t5 = n6[w5];
                      var v6 = q5.data, B5 = v6.setBoundingBox, J4 = w5;
                      var I4 = t5.la;
                      var u5 = new Qc();
                      V5(u5, 1, I4.sa);
                      V5(u5, 2, I4.ta);
                      V5(u5, 3, I4.height);
                      V5(u5, 4, I4.width);
                      V5(u5, 5, I4.rotation);
                      U4(u5, 6, I4.pa);
                      I4 = u5.l();
                      B5.call(v6, J4, I4);
                      if (t5.ea) for (v6 = 0; v6 < t5.ea.length; ++v6) {
                        u5 = t5.ea[v6];
                        B5 = q5.data;
                        J4 = B5.addNormalizedLandmark;
                        I4 = w5;
                        u5 = Object.assign({}, u5, { visibility: u5.visibility ? u5.visibility : 0 });
                        var C5 = new Lc();
                        V5(C5, 1, u5.x);
                        V5(C5, 2, u5.y);
                        V5(C5, 3, u5.z);
                        u5.visibility && V5(C5, 4, u5.visibility);
                        u5 = C5.l();
                        J4.call(
                          B5,
                          I4,
                          u5
                        );
                      }
                      if (t5.ba) for (v6 = 0; v6 < t5.ba.length; ++v6) B5 = q5.data, J4 = B5.addClassification, I4 = w5, u5 = t5.ba[v6], C5 = new Z3(), V5(C5, 2, u5.qa), u5.index && U4(C5, 1, u5.index), u5.label && U4(C5, 3, u5.label), u5.displayName && U4(C5, 4, u5.displayName), u5 = C5.l(), J4.call(B5, I4, u5);
                    }
                    q5 = q5.data;
                    break a;
                  default:
                    q5 = {};
                }
              }
              l6 = q5;
              m6 = k6.stream;
              switch (k6.type) {
                case "video":
                  e7.pushTexture2d(Object.assign({}, l6, { stream: m6, timestamp: d7 }));
                  break;
                case "detections":
                  r7 = l6;
                  r7.stream = m6;
                  r7.timestamp = d7;
                  e7.pushDetectionList(r7);
                  break;
                default:
                  throw Error("Unknown input config type: '" + k6.type + "'");
              }
            }
            c7.j.send(e7);
            return D4(p7, c7.I, 4);
          case 4:
            e7.delete(), p7.h = 0;
        }
      });
    };
    function kd(a15, b7, c7) {
      var d7, e7, g7, f7, h7, k6, l6, m6, r7, p7, n6, q5, t5, w5;
      return E4(function(v6) {
        switch (v6.h) {
          case 1:
            if (!c7) return v6.return(b7);
            d7 = {};
            e7 = 0;
            g7 = A4(Object.keys(c7));
            for (f7 = g7.next(); !f7.done; f7 = g7.next()) h7 = f7.value, k6 = c7[h7], "string" !== typeof k6 && "texture" === k6.type && void 0 !== b7[k6.stream] && ++e7;
            1 < e7 && (a15.M = false);
            l6 = A4(Object.keys(c7));
            f7 = l6.next();
          case 2:
            if (f7.done) {
              v6.h = 4;
              break;
            }
            m6 = f7.value;
            r7 = c7[m6];
            if ("string" === typeof r7) return t5 = d7, w5 = m6, D4(v6, ld(a15, m6, b7[r7]), 14);
            p7 = b7[r7.stream];
            if ("detection_list" === r7.type) {
              if (p7) {
                var B5 = p7.getRectList();
                for (var J4 = p7.getLandmarksList(), I4 = p7.getClassificationsList(), u5 = [], C5 = 0; C5 < B5.size(); ++C5) {
                  var T4 = Sc(B5.get(C5)), od = W4(T4, 1), pd = W4(T4, 2), qd = W4(T4, 3), rd = W4(T4, 4), sd = W4(T4, 5, 0), za = void 0;
                  za = void 0 === za ? 0 : za;
                  T4 = { la: { sa: od, ta: pd, height: qd, width: rd, rotation: sd, pa: Rb(S4(T4, 6), za) }, ea: Ob(Pc(J4.get(C5)), Lc, 1).map(Vc), ba: Uc(Kc(I4.get(C5))) };
                  u5.push(T4);
                }
                B5 = u5;
              } else B5 = [];
              d7[m6] = B5;
              v6.h = 7;
              break;
            }
            if ("proto_list" === r7.type) {
              if (p7) {
                B5 = Array(p7.size());
                for (J4 = 0; J4 < p7.size(); J4++) B5[J4] = p7.get(J4);
                p7.delete();
              } else B5 = [];
              d7[m6] = B5;
              v6.h = 7;
              break;
            }
            if (void 0 === p7) {
              v6.h = 3;
              break;
            }
            if ("float_list" === r7.type) {
              d7[m6] = p7;
              v6.h = 7;
              break;
            }
            if ("proto" === r7.type) {
              d7[m6] = p7;
              v6.h = 7;
              break;
            }
            if ("texture" !== r7.type) throw Error("Unknown output config type: '" + r7.type + "'");
            n6 = a15.v[m6];
            n6 || (n6 = new Wc(a15.i, a15.K), a15.v[m6] = n6);
            return D4(v6, Xc(n6, p7, a15.M), 13);
          case 13:
            q5 = v6.i, d7[m6] = q5;
          case 7:
            r7.transform && d7[m6] && (d7[m6] = r7.transform(d7[m6]));
            v6.h = 3;
            break;
          case 14:
            t5[w5] = v6.i;
          case 3:
            f7 = l6.next();
            v6.h = 2;
            break;
          case 4:
            return v6.return(d7);
        }
      });
    }
    function ld(a15, b7, c7) {
      var d7;
      return E4(function(e7) {
        return "number" === typeof c7 || c7 instanceof Uint8Array || c7 instanceof a15.i.Uint8BlobList ? e7.return(c7) : c7 instanceof a15.i.Texture2dDataOut ? (d7 = a15.v[b7], d7 || (d7 = new Wc(a15.i, a15.K), a15.v[b7] = d7), e7.return(Xc(d7, c7, a15.M))) : e7.return(void 0);
      });
    }
    function id(a15, b7) {
      for (var c7 = b7.name || "$", d7 = [].concat(ea(b7.wants)), e7 = new a15.i.StringList(), g7 = A4(b7.wants), f7 = g7.next(); !f7.done; f7 = g7.next()) e7.push_back(f7.value);
      g7 = a15.i.PacketListener.implement({ onResults: function(h7) {
        for (var k6 = {}, l6 = 0; l6 < b7.wants.length; ++l6) k6[d7[l6]] = h7.get(l6);
        var m6 = a15.listeners[c7];
        m6 && (a15.I = kd(a15, k6, b7.outs).then(function(r7) {
          r7 = m6(r7);
          for (var p7 = 0; p7 < b7.wants.length; ++p7) {
            var n6 = k6[d7[p7]];
            "object" === typeof n6 && n6.hasOwnProperty && n6.hasOwnProperty("delete") && n6.delete();
          }
          r7 && (a15.I = r7);
        }));
      } });
      a15.j.attachMultiListener(e7, g7);
      e7.delete();
    }
    x4.onResults = function(a15, b7) {
      this.listeners[b7 || "$"] = a15;
    };
    Aa("Solution", ed);
    Aa("OptionType", { BOOL: 0, NUMBER: 1, ua: 2, 0: "BOOL", 1: "NUMBER", 2: "STRING" });
    function md(a15) {
      void 0 === a15 && (a15 = 0);
      switch (a15) {
        case 1:
          return "selfie_segmentation_landscape.tflite";
        default:
          return "selfie_segmentation.tflite";
      }
    }
    function nd(a15) {
      var b7 = this;
      a15 = a15 || {};
      this.h = new ed({ locateFile: a15.locateFile, files: function(c7) {
        return [{ simd: true, url: "selfie_segmentation_solution_simd_wasm_bin.js" }, { simd: false, url: "selfie_segmentation_solution_wasm_bin.js" }, { data: true, url: md(c7.modelSelection) }];
      }, graph: { url: "selfie_segmentation.binarypb" }, listeners: [{ wants: ["segmentation_mask", "image_transformed"], outs: { image: { type: "texture", stream: "image_transformed" }, segmentationMask: { type: "texture", stream: "segmentation_mask" } } }], inputs: { image: {
        type: "video",
        stream: "input_frames_gpu"
      } }, options: { useCpuInference: { type: 0, graphOptionXref: { calculatorType: "InferenceCalculator", fieldName: "use_cpu_inference" }, default: "object" !== typeof window || void 0 === window.navigator ? false : "iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform) || navigator.userAgent.includes("Mac") && "ontouchend" in document }, selfieMode: { type: 0, graphOptionXref: { calculatorType: "GlScalerCalculator", calculatorIndex: 1, fieldName: "flip_horizontal" } }, modelSelection: {
        type: 1,
        graphOptionXref: { calculatorType: "ConstantSidePacketCalculator", calculatorName: "ConstantSidePacketCalculatorModelSelection", fieldName: "int_value" },
        onChange: function(c7) {
          var d7, e7, g7;
          return E4(function(f7) {
            if (1 == f7.h) return d7 = md(c7), e7 = "third_party/mediapipe/modules/selfie_segmentation/" + d7, D4(f7, gd(b7.h, d7), 2);
            g7 = f7.i;
            b7.h.overrideFile(e7, g7);
            return f7.return(true);
          });
        }
      } } });
    }
    x4 = nd.prototype;
    x4.close = function() {
      this.h.close();
      return Promise.resolve();
    };
    x4.onResults = function(a15) {
      this.h.onResults(a15);
    };
    x4.initialize = function() {
      var a15 = this;
      return E4(function(b7) {
        return D4(b7, a15.h.initialize(), 0);
      });
    };
    x4.reset = function() {
      this.h.reset();
    };
    x4.send = function(a15) {
      var b7 = this;
      return E4(function(c7) {
        return D4(c7, b7.h.send(a15), 0);
      });
    };
    x4.setOptions = function(a15) {
      this.h.setOptions(a15);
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
  let w5 = Math.max(1, Math.round(width / 2));
  let h7 = Math.max(1, Math.round(height / 2));
  if (scratch.width !== w5 || scratch.height !== h7) {
    scratch.width = w5;
    scratch.height = h7;
  }
  scratchCtx.imageSmoothingEnabled = true;
  scratchCtx.imageSmoothingQuality = "high";
  scratchCtx.drawImage(sourceImage, 0, 0, w5, h7);
  for (let i7 = 1; i7 < steps; i7 += 1) {
    const nextW = Math.max(1, Math.round(w5 / 2));
    const nextH = Math.max(1, Math.round(h7 / 2));
    scratchCtx.drawImage(scratch, 0, 0, w5, h7, 0, 0, nextW, nextH);
    w5 = nextW;
    h7 = nextH;
  }
  ctx.drawImage(scratch, 0, 0, w5, h7, 0, 0, width, height);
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
  const live = getCurrentParams({ parameters });
  if (live.audioOnlyRoom) {
    return { ok: false, error: "You cannot use a background in an audio-only event.", stream: null };
  }
  if (typeof document === "undefined" || typeof window === "undefined") {
    return { ok: false, error: "Virtual backgrounds require a browser environment.", stream: null };
  }
  const camera = live.localStreamVideo || getLocalVideoStream({ parameters: live });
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
  const live = getCurrentParams({ parameters });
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
export {
  AUTO_DETECT_LANGUAGES,
  o as BREAKOUT_DURATION_CHOICES,
  B as BREAKOUT_WARNING_MS,
  COMMON_LANGUAGE_CODES,
  C3 as CONSUMER_BACKUP_PREFER_DELAY_MS,
  C as CONSUME_REJECTION_COOLDOWN_MS,
  DEFAULT_BACKGROUND_BLUR_PIXELS,
  LANGUAGE_CAPABILITIES,
  LANGUAGE_CAPABILITIES_MEASURED_AT,
  LANGUAGE_CAPABILITY_PRESET_STACKS,
  LISTENER_GROUP_LABELS,
  LISTENER_GROUP_NOTES,
  MEASURED_LANGUAGE_CODES,
  M3 as MEDIA_CONNECTION_REJECTION_REASONS,
  a12 as MediaSocketConnectError,
  MediaStream2 as MediaStream,
  MediaStreamTrack,
  PROVIDER_CAPABILITIES,
  Q2 as QnHDCons,
  u3 as QnHDConsNeu,
  m3 as QnHDConsPort,
  A2 as QnHDFrameRate,
  R2 as REJOIN_CREDENTIAL_MAX_AGE_MS,
  RTCView,
  ad as SCREEN_AUDIO_CODEC_OPTIONS,
  ac as SCREEN_AUDIO_MEDIA_TAG,
  G2 as SESSION_REPLACED_EVENT,
  S2 as SESSION_REPLACED_MESSAGE,
  SUPPORTED_LANGUAGE_CODES,
  SoundPlayer,
  TTS_PROVIDERS,
  V as VIDEO_QUALITY_ORDER,
  VIRTUAL_BACKGROUND_BLUR,
  T2 as WAITING_ROOM_DECLINED_MESSAGE,
  U2 as WAITING_ROOM_ENDED_MESSAGE,
  W2 as WAITING_ROOM_MESSAGE,
  V3 as WAITING_ROOM_UNSUPPORTED_MESSAGE,
  f3 as aParams,
  addPanelist,
  a as addVideosGrid,
  addedAsPanelist,
  allMembers,
  allMembersRest,
  allWaitingRoomMembers,
  applyBackgroundBlur,
  applyVirtualBackground,
  aE as assignParticipantToBreakoutRoom,
  aT as attachPlayback,
  Z as autoAdjust,
  banParticipant,
  i as breakoutRemainingMs,
  b as breakoutRoomUpdated,
  b4 as buildAddVideosGridPlan,
  ak as buildDisplayMediaOptions,
  e4 as buildMainHostCardPlan,
  d4 as buildMainScreenState,
  g4 as buildPrepopulateUserMediaPlan,
  f4 as buildScreenShareHostCardPlan,
  bulkUpdateParticipantPermissions,
  _ as calculateRowsAndColumns,
  ai as canCaptureDisplayAudio,
  capabilityTtsSupport,
  e3 as captureCanvasStream,
  a2 as changeVids,
  $ as checkGrid,
  a10 as checkLimitsAndMakeRequest,
  c3 as checkLimitsAndMakeRequestWithStorage,
  d as checkMediasfuURL,
  w4 as checkPauseState,
  a0 as checkPermission,
  x3 as checkResumeState,
  b2 as checkScreenShare,
  g as clearBreakoutTimer,
  I2 as clearSessionReplaced,
  clearVirtualBackground,
  b3 as clickAudio,
  clickChat,
  d3 as clickScreenShare,
  X as clickVideo,
  d2 as closeAndResize,
  e2 as compareActiveNames,
  f2 as compareScreenStates,
  compositeVirtualBackgroundFrame,
  f6 as confirmExit,
  y3 as confirmRecording,
  aQ as confirmStillHere,
  g2 as connectIps,
  h2 as connectLocalIps,
  ar as connectLocalSocket,
  i2 as connectRecvTransport,
  j2 as connectSendTransport,
  k2 as connectSendTransportAudio,
  l2 as connectSendTransportScreen,
  ab as connectSendTransportScreenAudio,
  m2 as connectSendTransportVideo,
  ap as connectSocket,
  c5 as consumerBackupPreferDelay,
  c2 as consumerResume,
  a1 as controlMedia,
  controlMediaHost,
  c as createDeviceClient,
  createLiveSubtitle,
  L2 as createMemoryRejoinCredentialStorage,
  createResponseJoinRoom,
  createRoomOnMediaSFU,
  as as createRoomPoll,
  n2 as createSendTransport,
  aW as createViewerSession,
  b5 as currentOnlineState,
  h5 as describeMediaSocketError,
  aU as detachPlayback,
  ac2 as disableParticipantVideo,
  disconnect,
  o2 as disconnectSendTransportAudio,
  p2 as disconnectSendTransportScreen,
  a9 as disconnectSendTransportScreenAudio,
  q2 as disconnectSendTransportVideo,
  aq as disconnectSocket,
  disconnectUserSelf,
  r2 as dispStreams,
  au as endRoomPoll,
  q as extendBreakoutTimer,
  fetchLanguagesViaSocket,
  fetchVoicesViaSocket,
  l3 as fhdCons,
  y2 as fhdConsNeu,
  p3 as fhdConsPort,
  D2 as fhdFrameRate,
  filterSpeakerLanguages,
  l4 as findOriginalProducerForSpeaker,
  aJ as flipCamera,
  focusPanelists,
  f5 as forgetConsumerBackups,
  P2 as forgetRejoinCredential,
  af as forgetScreenAudioProducer,
  l as formatBreakoutRemaining,
  d5 as formatMediaSocketError,
  formatNumber,
  s2 as generatePageContent,
  generateRandomMessages,
  generateRandomParticipants,
  generateRandomPolls,
  generateRandomRequestList,
  generateRandomWaitingRoomList,
  a52 as getActiveSpeaker,
  k4 as getActiveTranslationConsumers,
  _2 as getAudioGridComponents,
  getAvailableVoices,
  av as getBreakoutState,
  h as getBreakoutTimer,
  aX as getCaptureLimits,
  aM as getChatMessages,
  getCommonLanguages,
  getCurrentParams,
  getDomains,
  a22 as getEstimate,
  aA as getFocusModeState,
  aS as getHlsPlaybackCandidates,
  getLanguageCapability,
  getLanguageMetadata,
  getLanguageName,
  getLanguageNativeName,
  Y2 as getLocalAudioStream,
  getLocalVideoStream,
  aH as getLocallyPausedProducerIds,
  a82 as getMediaPermissions,
  N3 as getModalPosition,
  a92 as getModerationPermissions,
  getOverlayPosition,
  b22 as getParticipantMedia,
  a32 as getParticipantMediaState,
  aN as getPendingApprovals,
  a3 as getPipedProducersAlt,
  aR as getPlaybackSources,
  ar2 as getPollState,
  aP as getPresenceCheck,
  a4 as getProducersPiped,
  ax as getRecordingCapabilities,
  aw as getRecordingNotice,
  aj2 as getRecordingState,
  W3 as getRemoteAudioStreams,
  V4 as getRemoteVideoStreams,
  U3 as getRoomReadiness,
  Z2 as getScreenShareStream,
  a72 as getSelectedDevices,
  aO as getSessionTimer,
  getSubtitleForSpeaker,
  getSupportedLanguages,
  ay as getTranslationState,
  t2 as getVideos,
  getVirtualBackgroundFrameSize,
  aB as getVirtualBackgroundState,
  ao2 as getWhiteboardState,
  groupListenerLanguages,
  g3 as hParams,
  q4 as handleCreatePoll,
  handleCreateRoom,
  t4 as handleEndPoll,
  handleJoinRoom,
  h6 as handleStartBreakout,
  R3 as handleStartWhiteboard,
  a13 as handleStopBreakout,
  S3 as handleStopWhiteboard,
  u4 as handleVotePoll,
  handleWelcomeRequest,
  k3 as hdCons,
  x2 as hdConsNeu,
  o3 as hdConsPort,
  C2 as hdFrameRate,
  h3 as hostRequestResponse,
  initialValuesState,
  j4 as isConsumingTranslationForSpeaker,
  isLanguageMeasured,
  isLanguageSupported,
  i5 as isMediaSocketConnectError,
  e5 as isNetworkOnlyMediaSocketError,
  g5 as isRetryableMediaSocketError,
  ag as isScreenAudioProducer,
  i4 as isSpeakerInMyBreakoutRoom,
  isSubtitleExpired,
  isVirtualBackgroundBlur,
  isVirtualBackgroundRunning,
  Y as joinConRoom,
  U as joinConsumeRoom,
  e as joinLocalRoom,
  f as joinRoom,
  j as joinRoomClient,
  j3 as joinRoomOnMediaSFU,
  l5 as launchBackground,
  b6 as launchBreakoutRooms,
  c6 as launchCoHost,
  T3 as launchConfigureWhiteboard,
  g6 as launchConfirmExit,
  d6 as launchDisplaySettings,
  i6 as launchMediaSettings,
  j5 as launchMenuModal,
  k5 as launchMessages,
  launchPanelists,
  n5 as launchParticipants,
  launchPermissions,
  v5 as launchPoll,
  z3 as launchRecording,
  H3 as launchRequests,
  J3 as launchSettings,
  P3 as launchWaiting,
  a02 as leaveRoom,
  a62 as listMediaDevices,
  a42 as listParticipantMediaStates,
  listenerGroup,
  ae as markScreenAudioProducer,
  mediaDevices,
  meetingEnded,
  meetingStillThere,
  meetingTimeRemaining,
  o4 as messageParticipants,
  v2 as mixStreams,
  m5 as modifyCoHostSettings,
  e6 as modifyDisplaySettings,
  m as modifySettings,
  ae2 as muteEveryone,
  ab2 as muteParticipant,
  p6 as muteParticipants,
  V2 as newPipeProducer,
  normalizeLanguageCode,
  n4 as normalizeRejectionReason,
  r as normalizeVideoQuality,
  w2 as onScreenChanges,
  panelistControlMedia,
  panelistFocusChanged,
  panelistsUpdated,
  O3 as participantLabel,
  participantRequested,
  p4 as pauseOriginalProducer,
  al2 as pauseRoomRecording,
  permissionConfigUpdated,
  permissionUpdated,
  personJoined,
  pollUpdated,
  p5 as preferredConsumerBackup,
  p as prepopulateUserMedia,
  x as processConsumerTransports,
  y as processConsumerTransportsAudio,
  a_ as produceCanvas,
  b0 as produceDisplay,
  a$ as produceElement,
  aY as produceMedia,
  W as producerClosed,
  producerMediaClosed,
  producerMediaPaused,
  producerMediaResumed,
  pruneExpiredSubtitles,
  aV as publishWhip,
  q3 as qhdCons,
  z2 as qhdConsNeu,
  r3 as qhdConsPort,
  E2 as qhdFrameRate,
  reInitiateRecording,
  D as rePort,
  H as reUpdateInter,
  N2 as readRejoinCredential,
  O2 as readRejoinCredentialAsync,
  z as readjust,
  aG as reapplyLocalPlayback,
  am as recallScreenAudioProducer,
  A as receiveAllPipedTransports,
  receiveMessage,
  a5 as receiveRoomMessages,
  A3 as recordPauseTimer,
  B4 as recordResumeTimer,
  C4 as recordStartTimer,
  D3 as recordUpdateTimer,
  recordingNotice,
  registerGlobals,
  r5 as rememberConsumerBackups,
  M2 as rememberRejoinCredential,
  al as rememberScreenAudioProducer,
  removePanelist,
  af2 as removeParticipant,
  r6 as removeParticipants,
  removedFromPanelists,
  B2 as reorderStreams,
  b1 as replaceProducerTrack,
  E as requestScreenShare,
  c4 as resolveHostVideoStream,
  a11 as resolveMainHostRenderMode,
  r4 as resolveSidePanelForceFullDisplay,
  ah2 as respondToParticipantRequest,
  I3 as respondToRequests,
  Q3 as respondToWaiting,
  ag2 as respondToWaitingParticipant,
  h4 as resumeOriginalProducer,
  F as resumePauseAudioStreams,
  G as resumePauseStreams,
  am2 as resumeRoomRecording,
  a6 as resumeSendTransportAudio,
  roomRecordParams,
  a23 as runMediaControl,
  n as scheduleBreakoutWarning,
  F2 as screenFrameRate,
  s3 as screenParams,
  screenProducerId,
  i3 as sdCons,
  w3 as sdConsNeu,
  n3 as sdConsPort,
  B3 as sdFrameRate,
  selectSegmentationModel,
  O as selectVideoProducerCodec,
  a14 as sendChatMessage,
  s5 as sendMessage,
  J2 as sessionReplaced,
  aD as setBreakoutRooms,
  s as setBreakoutTimer,
  ai2 as setCoHost,
  aa2 as setParticipantMedia,
  aC as setParticipantPlayback,
  K2 as setRejoinCredentialStorage,
  aL as setRoomMediaPolicy,
  aj as setScreenAudioPaused,
  an as setScreenAudioVolume,
  az as setTranslationPreference,
  ah as shouldShareScreenAudio,
  I as signalNewConsumerTransport,
  sleep,
  speakerListing,
  startMeetingProgressTimer,
  E3 as startRecording,
  startRecords,
  ak2 as startRoomRecording,
  J as startShareScreen,
  startVirtualBackgroundFrameLoop,
  ap2 as startWhiteboard,
  aF as stopBreakoutRooms,
  s4 as stopConsumingTranslation,
  ad2 as stopParticipantScreenShare,
  aZ as stopProducing,
  ao as stopReconnectingWhenRefused,
  F3 as stopRecording,
  an2 as stopRoomRecording,
  K as stopShareScreen,
  aq2 as stopWhiteboard,
  stoppedRecording,
  L as streamSuccessAudio,
  M as streamSuccessAudioSwitch,
  N as streamSuccessScreen,
  P as streamSuccessVideo,
  k as subscribeBreakoutTimer,
  supportsAutoDetect,
  supportsCanvasFilter,
  K3 as switchAudio,
  aI as switchCamera,
  aK as switchMicrophone,
  Q as switchUserAudio,
  R as switchUserVideo,
  S as switchUserVideoAlt,
  L3 as switchVideo,
  M4 as switchVideoAlt,
  m4 as syncTranslationStateAfterBreakoutChange,
  syncVirtualBackgroundCanvasSize,
  t3 as timeLeftRecording,
  aa as toggleScreenAudio,
  translationChannelsAvailable,
  translationConfigUpdated,
  translationError,
  translationLanguageSet,
  translationMemberState,
  translationProducerClosed,
  translationProducerReady,
  translationRoomConfig,
  translationSpeakerOutputChanged,
  translationSubscribed,
  translationTranscript,
  translationUnsubscribed,
  T as trigger,
  unfocusPanelists,
  updateConsumingDomains,
  updateLiveSubtitlesFromTranscript,
  updateMediaSettings,
  u2 as updateMicLevel,
  a7 as updateMiniCardsGrid,
  updatePanelists,
  a8 as updateParticipantAudioDecibels,
  updateParticipantPermission,
  updatePermissionConfig,
  G3 as updateRecording,
  u as updateRoomParametersClient,
  updateSegmentationModelForFrame,
  updatedCoHost,
  userWaiting,
  v3 as vParams,
  v4 as validateAlphanumeric,
  v as validateBreakoutRooms,
  validateWelcomeAlphanumeric,
  validateWelcomeInputs,
  t as videoQualityRank,
  at as voteInRoomPoll,
  X2 as waitForRoomAdmission,
  H2 as wasSessionReplaced,
  w as withServerVideoQualities
};
//# sourceMappingURL=index.js.map
