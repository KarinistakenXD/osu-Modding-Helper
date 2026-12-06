/*
replayviewer-js (MIT), https://github.com/daladal/replayviewer-js at 13f14ae065a505634cf0176db8d75ea2d4a235fd

The editor adapter uses Auto playback, full timelines, optional static background and size-bounded archive extraction. Bundled without the replay decoder, skin assets or default asset requests.

MIT License

Copyright (c) 2026 bog

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

fflate v0.8.3

MIT License

Copyright (c) 2026 Arjun Barrett

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

SoundTouchJS core and interpolation-strategy-lanczos v2.1.0 (MPL-2.0). Source: https://github.com/cutterbl/SoundTouchJS ; releases: https://registry.npmjs.org/@soundtouchjs/core/-/core-2.1.0.tgz and https://registry.npmjs.org/@soundtouchjs/interpolation-strategy-lanczos/-/interpolation-strategy-lanczos-2.1.0.tgz

Mozilla Public License Version 2.0

This package is licensed under the terms of the Mozilla Public License, v. 2.0. If a copy of the MPL was not distributed with this file, You can obtain one at https://mozilla.org/MPL/2.0/.

Full license text: https://www.mozilla.org/en-US/MPL/2.0/
*/
"use strict";
var KmhPreviewEngine = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: !0 });
  }, __copyProps = (to, from, except, desc) => {
    if (from && typeof from == "object" || typeof from == "function")
      for (let key of __getOwnPropNames(from))
        !__hasOwnProp.call(to, key) && key !== except && __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: !0 }), mod);

  // replayviewer-reference/src/modding-preview.ts
  var modding_preview_exports = {};
  __export(modding_preview_exports, {
    archiveLimit: () => archiveLimit,
    buildSkin: () => buildSkin2,
    createPreview: () => createPreview,
    editorSnapLines: () => editorSnapLines,
    loadPreviewMedia: () => loadPreviewMedia,
    loadPreviewSkin: () => loadPreviewSkin,
    openArchive: () => openArchive,
    previewSkinConfig: () => previewSkinConfig,
    previewSkinLimit: () => previewSkinLimit,
    tintBitmap: () => tintBitmap
  });

  // replayviewer-build-tools/node_modules/fflate/esm/browser.js
  var u8 = Uint8Array, u16 = Uint16Array, i32 = Int32Array, fleb = new u8([
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    1,
    1,
    1,
    1,
    2,
    2,
    2,
    2,
    3,
    3,
    3,
    3,
    4,
    4,
    4,
    4,
    5,
    5,
    5,
    5,
    0,
    /* unused */
    0,
    0,
    /* impossible */
    0
  ]), fdeb = new u8([
    0,
    0,
    0,
    0,
    1,
    1,
    2,
    2,
    3,
    3,
    4,
    4,
    5,
    5,
    6,
    6,
    7,
    7,
    8,
    8,
    9,
    9,
    10,
    10,
    11,
    11,
    12,
    12,
    13,
    13,
    /* unused */
    0,
    0
  ]), clim = new u8([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]), freb = function(eb, start) {
    for (var b = new u16(31), i2 = 0; i2 < 31; ++i2)
      b[i2] = start += 1 << eb[i2 - 1];
    for (var r = new i32(b[30]), i2 = 1; i2 < 30; ++i2)
      for (var j = b[i2]; j < b[i2 + 1]; ++j)
        r[j] = j - b[i2] << 5 | i2;
    return { b, r };
  }, _a = freb(fleb, 2), fl = _a.b, revfl = _a.r;
  fl[28] = 258, revfl[258] = 28;
  var _b = freb(fdeb, 0), fd = _b.b, revfd = _b.r, rev = new u16(32768);
  for (i = 0; i < 32768; ++i)
    x = (i & 43690) >> 1 | (i & 21845) << 1, x = (x & 52428) >> 2 | (x & 13107) << 2, x = (x & 61680) >> 4 | (x & 3855) << 4, rev[i] = ((x & 65280) >> 8 | (x & 255) << 8) >> 1;
  var x, i, hMap = (function(cd, mb, r) {
    for (var s = cd.length, i2 = 0, l = new u16(mb); i2 < s; ++i2)
      cd[i2] && ++l[cd[i2] - 1];
    var le = new u16(mb);
    for (i2 = 1; i2 < mb; ++i2)
      le[i2] = le[i2 - 1] + l[i2 - 1] << 1;
    var co;
    if (r) {
      co = new u16(1 << mb);
      var rvb = 15 - mb;
      for (i2 = 0; i2 < s; ++i2)
        if (cd[i2])
          for (var sv = i2 << 4 | cd[i2], r_1 = mb - cd[i2], v = le[cd[i2] - 1]++ << r_1, m = v | (1 << r_1) - 1; v <= m; ++v)
            co[rev[v] >> rvb] = sv;
    } else
      for (co = new u16(s), i2 = 0; i2 < s; ++i2)
        cd[i2] && (co[i2] = rev[le[cd[i2] - 1]++] >> 15 - cd[i2]);
    return co;
  }), flt = new u8(288);
  for (i = 0; i < 144; ++i)
    flt[i] = 8;
  var i;
  for (i = 144; i < 256; ++i)
    flt[i] = 9;
  var i;
  for (i = 256; i < 280; ++i)
    flt[i] = 7;
  var i;
  for (i = 280; i < 288; ++i)
    flt[i] = 8;
  var i, fdt = new u8(32);
  for (i = 0; i < 32; ++i)
    fdt[i] = 5;
  var i;
  var flrm = /* @__PURE__ */ hMap(flt, 9, 1);
  var fdrm = /* @__PURE__ */ hMap(fdt, 5, 1), max = function(a) {
    for (var m = a[0], i2 = 1; i2 < a.length; ++i2)
      a[i2] > m && (m = a[i2]);
    return m;
  }, bits = function(d, p, m) {
    var o = p / 8 | 0;
    return (d[o] | d[o + 1] << 8) >> (p & 7) & m;
  }, bits16 = function(d, p) {
    var o = p / 8 | 0;
    return (d[o] | d[o + 1] << 8 | d[o + 2] << 16) >> (p & 7);
  }, shft = function(p) {
    return (p + 7) / 8 | 0;
  }, slc = function(v, s, e) {
    return (s == null || s < 0) && (s = 0), (e == null || e > v.length) && (e = v.length), new u8(v.subarray(s, e));
  };
  var ec = [
    "unexpected EOF",
    "invalid block type",
    "invalid length/literal",
    "invalid distance",
    "stream finished",
    "no stream handler",
    ,
    // determined by compression function
    "no callback",
    "invalid UTF-8 data",
    "extra field too long",
    "date not in range 1980-2099",
    "filename too long",
    "stream finishing",
    "invalid zip data"
    // determined by unknown compression method
  ], err = function(ind, msg, nt) {
    var e = new Error(msg || ec[ind]);
    if (e.code = ind, Error.captureStackTrace && Error.captureStackTrace(e, err), !nt)
      throw e;
    return e;
  }, inflt = function(dat, st, buf, dict) {
    var sl = dat.length, dl = dict ? dict.length : 0;
    if (!sl || st.f && !st.l)
      return buf || new u8(0);
    var noBuf = !buf, resize = noBuf || st.i != 2, noSt = st.i;
    noBuf && (buf = new u8(sl * 3));
    var cbuf = function(l2) {
      var bl = buf.length;
      if (l2 > bl) {
        var nbuf = new u8(Math.max(bl * 2, l2));
        nbuf.set(buf), buf = nbuf;
      }
    }, final = st.f || 0, pos = st.p || 0, bt = st.b || 0, lm = st.l, dm = st.d, lbt = st.m, dbt = st.n, tbts = sl * 8;
    do {
      if (!lm) {
        final = bits(dat, pos, 1);
        var type = bits(dat, pos + 1, 3);
        if (pos += 3, type)
          if (type == 1)
            lm = flrm, dm = fdrm, lbt = 9, dbt = 5;
          else if (type == 2) {
            var hLit = bits(dat, pos, 31) + 257, hcLen = bits(dat, pos + 10, 15) + 4, tl = hLit + bits(dat, pos + 5, 31) + 1;
            pos += 14;
            for (var ldt = new u8(tl), clt = new u8(19), i2 = 0; i2 < hcLen; ++i2)
              clt[clim[i2]] = bits(dat, pos + i2 * 3, 7);
            pos += hcLen * 3;
            for (var clb = max(clt), clbmsk = (1 << clb) - 1, clm = hMap(clt, clb, 1), i2 = 0; i2 < tl; ) {
              var r = clm[bits(dat, pos, clbmsk)];
              pos += r & 15;
              var s = r >> 4;
              if (s < 16)
                ldt[i2++] = s;
              else {
                var c = 0, n = 0;
                for (s == 16 ? (n = 3 + bits(dat, pos, 3), pos += 2, c = ldt[i2 - 1]) : s == 17 ? (n = 3 + bits(dat, pos, 7), pos += 3) : s == 18 && (n = 11 + bits(dat, pos, 127), pos += 7); n--; )
                  ldt[i2++] = c;
              }
            }
            var lt = ldt.subarray(0, hLit), dt = ldt.subarray(hLit);
            lbt = max(lt), dbt = max(dt), lm = hMap(lt, lbt, 1), dm = hMap(dt, dbt, 1);
          } else
            err(1);
        else {
          var s = shft(pos) + 4, l = dat[s - 4] | dat[s - 3] << 8, t = s + l;
          if (t > sl) {
            noSt && err(0);
            break;
          }
          resize && cbuf(bt + l), buf.set(dat.subarray(s, t), bt), st.b = bt += l, st.p = pos = t * 8, st.f = final;
          continue;
        }
        if (pos > tbts) {
          noSt && err(0);
          break;
        }
      }
      resize && cbuf(bt + 131072);
      for (var lms = (1 << lbt) - 1, dms = (1 << dbt) - 1, lpos = pos; ; lpos = pos) {
        var c = lm[bits16(dat, pos) & lms], sym = c >> 4;
        if (pos += c & 15, pos > tbts) {
          noSt && err(0);
          break;
        }
        if (c || err(2), sym < 256)
          buf[bt++] = sym;
        else if (sym == 256) {
          lpos = pos, lm = null;
          break;
        } else {
          var add2 = sym - 254;
          if (sym > 264) {
            var i2 = sym - 257, b = fleb[i2];
            add2 = bits(dat, pos, (1 << b) - 1) + fl[i2], pos += b;
          }
          var d = dm[bits16(dat, pos) & dms], dsym = d >> 4;
          d || err(3), pos += d & 15;
          var dt = fd[dsym];
          if (dsym > 3) {
            var b = fdeb[dsym];
            dt += bits16(dat, pos) & (1 << b) - 1, pos += b;
          }
          if (pos > tbts) {
            noSt && err(0);
            break;
          }
          resize && cbuf(bt + 131072);
          var end = bt + add2;
          if (bt < dt) {
            var shift = dl - dt, dend = Math.min(dt, end);
            for (shift + bt < 0 && err(3); bt < dend; ++bt)
              buf[bt] = dict[shift + bt];
          }
          for (; bt < end; ++bt)
            buf[bt] = buf[bt - dt];
        }
      }
      st.l = lm, st.p = lpos, st.b = bt, st.f = final, lm && (final = 1, st.m = lbt, st.d = dm, st.n = dbt);
    } while (!final);
    return bt != buf.length && noBuf ? slc(buf, 0, bt) : buf.subarray(0, bt);
  };
  var et = /* @__PURE__ */ new u8(0);
  var b2 = function(d, b) {
    return d[b] | d[b + 1] << 8;
  }, b4 = function(d, b) {
    return (d[b] | d[b + 1] << 8 | d[b + 2] << 16 | d[b + 3] << 24) >>> 0;
  }, b8 = function(d, b) {
    return b4(d, b) + b4(d, b + 4) * 4294967296;
  };
  var Inflate = /* @__PURE__ */ (function() {
    function Inflate2(opts, cb) {
      typeof opts == "function" && (cb = opts, opts = {}), this.ondata = cb;
      var dict = opts && opts.dictionary && opts.dictionary.subarray(-32768);
      this.s = { i: 0, b: dict ? dict.length : 0 }, this.o = new u8(32768), this.p = new u8(0), dict && this.o.set(dict);
    }
    return Inflate2.prototype.e = function(c) {
      if (this.ondata || err(5), this.d && err(4), !this.p.length)
        this.p = c;
      else if (c.length) {
        var n = new u8(this.p.length + c.length);
        n.set(this.p), n.set(c, this.p.length), this.p = n;
      }
    }, Inflate2.prototype.c = function(final) {
      this.s.i = +(this.d = final || !1);
      var bts = this.s.b, dt = inflt(this.p, this.s, this.o);
      this.ondata(slc(dt, bts, this.s.b), this.d), this.o = slc(dt, this.s.b - 32768), this.s.b = this.o.length, this.p = slc(this.p, this.s.p / 8 | 0), this.s.p &= 7;
    }, Inflate2.prototype.push = function(chunk, final) {
      this.e(chunk), this.c(final);
    }, Inflate2;
  })();
  function inflateSync(data, opts) {
    return inflt(data, { i: 2 }, opts && opts.out, opts && opts.dictionary);
  }
  var td = typeof TextDecoder < "u" && /* @__PURE__ */ new TextDecoder(), tds = 0;
  try {
    td.decode(et, { stream: !0 }), tds = 1;
  } catch {
  }
  var dutf8 = function(d) {
    for (var r = "", i2 = 0; ; ) {
      var c = d[i2++], eb = (c > 127) + (c > 223) + (c > 239);
      if (i2 + eb > d.length)
        return { s: r, r: slc(d, i2 - 1) };
      eb ? eb == 3 ? (c = ((c & 15) << 18 | (d[i2++] & 63) << 12 | (d[i2++] & 63) << 6 | d[i2++] & 63) - 65536, r += String.fromCharCode(55296 | c >> 10, 56320 | c & 1023)) : eb & 1 ? r += String.fromCharCode((c & 31) << 6 | d[i2++] & 63) : r += String.fromCharCode((c & 15) << 12 | (d[i2++] & 63) << 6 | d[i2++] & 63) : r += String.fromCharCode(c);
    }
  };
  function strFromU8(dat, latin1) {
    if (latin1) {
      for (var r = "", i2 = 0; i2 < dat.length; i2 += 16384)
        r += String.fromCharCode.apply(null, dat.subarray(i2, i2 + 16384));
      return r;
    } else {
      if (td)
        return td.decode(dat);
      var _a2 = dutf8(dat), s = _a2.s, r = _a2.r;
      return r.length && err(8), s;
    }
  }
  var slzh = function(d, b) {
    return b + 30 + b2(d, b + 26) + b2(d, b + 28);
  }, zh = function(d, b, z) {
    var fnl = b2(d, b + 28), efl = b2(d, b + 30), fn = strFromU8(d.subarray(b + 46, b + 46 + fnl), !(b2(d, b + 8) & 2048)), es = b + 46 + fnl, _a2 = z64hs(d, es, efl, z, b4(d, b + 20), b4(d, b + 24), b4(d, b + 42)), sc = _a2[0], su = _a2[1], off = _a2[2];
    return [b2(d, b + 10), sc, su, fn, es + efl + b2(d, b + 32), off];
  }, z64hs = function(d, b, l, z, sc, su, off) {
    var nsc = sc == 4294967295, nsu = su == 4294967295, noff = off == 4294967295, e = b + l, nf = nsc + nsu + noff;
    if (z && nf) {
      for (; b + 4 < e; b += 4 + b2(d, b + 2))
        if (b2(d, b) == 1)
          return [
            nsc ? b8(d, b + 4 + 8 * nsu) : sc,
            nsu ? b8(d, b + 4) : su,
            noff ? b8(d, b + 4 + 8 * (nsu + nsc)) : off,
            1
          ];
      z < 2 && err(13);
    }
    return [sc, su, off, 0];
  };
  var UnzipPassThrough = /* @__PURE__ */ (function() {
    function UnzipPassThrough2() {
    }
    return UnzipPassThrough2.prototype.push = function(chunk, final) {
      this.ondata(null, chunk, final);
    }, UnzipPassThrough2.compression = 0, UnzipPassThrough2;
  })();
  var UnzipInflate = /* @__PURE__ */ (function() {
    function UnzipInflate2() {
      var _this = this;
      this.i = new Inflate(function(dat, final) {
        _this.ondata(null, dat, final);
      });
    }
    return UnzipInflate2.prototype.push = function(chunk, final) {
      try {
        this.i.push(chunk, final);
      } catch (e) {
        this.ondata(e, null, final);
      }
    }, UnzipInflate2.compression = 8, UnzipInflate2;
  })();
  var Unzip = /* @__PURE__ */ (function() {
    function Unzip2(cb) {
      this.onfile = cb, this.k = [], this.o = {
        0: UnzipPassThrough
      }, this.p = et;
    }
    return Unzip2.prototype.push = function(chunk, final) {
      var _this = this;
      if (this.onfile || err(5), this.p || err(4), this.c > 0) {
        var len = Math.min(this.c, chunk.length), toAdd = chunk.subarray(0, len);
        if (this.c -= len, this.d ? this.d.push(toAdd, !this.c) : this.k[0].push(toAdd), chunk = chunk.subarray(len), chunk.length)
          return this.push(chunk, final);
      } else {
        var f = 0, i2 = 0, is = void 0, buf = void 0;
        this.p.length ? chunk.length ? (buf = new u8(this.p.length + chunk.length), buf.set(this.p), buf.set(chunk, this.p.length)) : buf = this.p : buf = chunk;
        for (var l = buf.length, oc = this.c, add2 = oc && this.d, _loop_2 = function() {
          var sig = b4(buf, i2);
          if (sig == 67324752) {
            f = 1, is = i2, this_1.d = null, this_1.c = 0;
            var bf = b2(buf, i2 + 6), cmp_1 = b2(buf, i2 + 8), u = bf & 2048, dd = bf & 8, fnl = b2(buf, i2 + 26), es = b2(buf, i2 + 28);
            if (l > i2 + 30 + fnl + es) {
              var chks_3 = [];
              this_1.k.unshift(chks_3), f = 2;
              var lsc = b4(buf, i2 + 18), lsu = b4(buf, i2 + 22), fn_1 = strFromU8(buf.subarray(i2 + 30, i2 += 30 + fnl), !u), _a2 = z64hs(buf, i2, es, 2, lsc, lsu, 0), sc_1 = _a2[0], su_1 = _a2[1], z64 = _a2[3];
              dd && (sc_1 = -1 - z64), i2 += es, this_1.c = sc_1;
              var d_1, file_1 = {
                name: fn_1,
                compression: cmp_1,
                start: function() {
                  if (file_1.ondata || err(5), !sc_1)
                    file_1.ondata(null, et, !0);
                  else {
                    var ctr = _this.o[cmp_1];
                    ctr || file_1.ondata(err(14, "unknown compression type " + cmp_1, 1), null, !1), d_1 = sc_1 < 0 ? new ctr(fn_1) : new ctr(fn_1, sc_1, su_1), d_1.ondata = function(err2, dat3, final2) {
                      file_1.ondata(err2, dat3, final2);
                    };
                    for (var _i = 0, chks_4 = chks_3; _i < chks_4.length; _i++) {
                      var dat2 = chks_4[_i];
                      d_1.push(dat2, !1);
                    }
                    _this.k[0] == chks_3 && _this.c ? _this.d = d_1 : d_1.push(et, !0);
                  }
                },
                terminate: function() {
                  d_1 && d_1.terminate && d_1.terminate();
                }
              };
              sc_1 >= 0 && (file_1.size = sc_1, file_1.originalSize = su_1), this_1.onfile(file_1);
            }
            return "break";
          } else if (oc) {
            if (sig == 134695760)
              return is = i2 += 12 + (oc == -2 && 8), f = 3, this_1.c = 0, "break";
            if (sig == 33639248)
              return is = i2 -= 4, f = 3, this_1.c = 0, "break";
          }
        }, this_1 = this; i2 < l - 4; ++i2) {
          var state_1 = _loop_2();
          if (state_1 === "break")
            break;
        }
        if (this.p = et, oc < 0) {
          var dat = f ? buf.subarray(0, is - 12 - (oc == -2 && 8) - (b4(buf, is - 16) == 134695760 && 4)) : buf.subarray(0, i2);
          add2 ? add2.push(dat, !!f) : this.k[+(f == 2)].push(dat);
        }
        if (f & 2)
          return this.push(buf.subarray(i2), final);
        this.p = buf.subarray(i2);
      }
      final && (this.c && err(13), this.p = null);
    }, Unzip2.prototype.register = function(decoder) {
      this.o[decoder.compression] = decoder;
    }, Unzip2;
  })();
  function unzipSync(data, opts) {
    for (var files = {}, e = data.length - 22; b4(data, e) != 101010256; --e)
      (!e || data.length - e > 65558) && err(13);
    var c = b2(data, e + 8);
    if (!c)
      return {};
    var o = b4(data, e + 16), z = b4(data, e - 20) == 117853008;
    if (z) {
      var ze = b4(data, e - 12);
      z = b4(data, ze) == 101075792, z && (c = b4(data, ze + 32), o = b4(data, ze + 48));
    }
    for (var fltr = opts && opts.filter, i2 = 0; i2 < c; ++i2) {
      var _a2 = zh(data, o, z), c_2 = _a2[0], sc = _a2[1], su = _a2[2], fn = _a2[3], no = _a2[4], off = _a2[5], b = slzh(data, off);
      o = no, (!fltr || fltr({
        name: fn,
        size: sc,
        originalSize: su,
        compression: c_2
      })) && (c_2 ? c_2 == 8 ? files[fn] = inflateSync(data.subarray(b, b + sc), { out: new u8(su) }) : err(14, "unknown compression type " + c_2) : files[fn] = slc(data, b, b + sc));
    }
    return files;
  }

  // replayviewer-reference/src/parsers/BeatmapParser.ts
  var DEFAULT_HIT_SAMPLE = { normalSet: 0, additionSet: 0, index: 0, volume: 0, filename: "" };
  function parseHitSample(raw) {
    if (raw === "" || raw === void 0) return DEFAULT_HIT_SAMPLE;
    let p = raw.split(":");
    return {
      normalSet: parseInt(p[0] ?? "0", 10) || 0,
      additionSet: parseInt(p[1] ?? "0", 10) || 0,
      index: parseInt(p[2] ?? "0", 10) || 0,
      volume: parseInt(p[3] ?? "0", 10) || 0,
      filename: (p[4] ?? "").trim()
    };
  }
  function parseBeatmap(text) {
    let data = {
      mode: 0,
      title: "",
      artist: "",
      version: "",
      audioFilename: "",
      audioLeadIn: 0,
      approachRate: 0,
      circleSize: 0,
      overallDifficulty: 0,
      hpDrainRate: 0,
      sliderMultiplier: 1,
      sliderTickRate: 1,
      stackLeniency: 0.7,
      formatVersion: 14,
      timingPoints: [],
      hitObjects: [],
      maniaHolds: [],
      breaks: []
    }, lines = text.split(/\r?\n/), section = "";
    for (let rawLine of lines) {
      let line = rawLine.trim();
      if (line === "") continue;
      let m = /^osu file format v(\d+)\s*$/i.exec(line);
      m && (data.formatVersion = parseInt(m[1] ?? "14", 10) || 14);
      break;
    }
    let arExplicit = !1;
    for (let rawLine of lines) {
      let line = rawLine.trim();
      if (line === "" || line.startsWith("//")) continue;
      let sectionMatch = /^\[(\w+)\]$/.exec(line);
      if (sectionMatch) {
        section = sectionMatch[1] ?? "";
        continue;
      }
      switch (section) {
        case "General": {
          let colonIdx = line.indexOf(":");
          if (colonIdx === -1) break;
          let key = line.slice(0, colonIdx).trim(), val = line.slice(colonIdx + 1).trim();
          if (key === "AudioFilename") data.audioFilename = val;
          else if (key === "AudioLeadIn") data.audioLeadIn = parseInt(val, 10) || 0;
          else if (key === "Mode") {
            let m = parseInt(val, 10);
            (m === 0 || m === 1 || m === 2 || m === 3) && (data.mode = m);
          } else if (key === "StackLeniency") {
            let v = parseFloat(val);
            isNaN(v) || (data.stackLeniency = v);
          }
          break;
        }
        case "Metadata": {
          let colonIdx = line.indexOf(":");
          if (colonIdx === -1) break;
          let key = line.slice(0, colonIdx).trim(), val = line.slice(colonIdx + 1).trim();
          key === "Title" ? data.title = val : key === "Artist" ? data.artist = val : key === "Version" && (data.version = val);
          break;
        }
        case "Difficulty": {
          let colonIdx = line.indexOf(":");
          if (colonIdx === -1) break;
          let key = line.slice(0, colonIdx).trim(), val = parseFloat(line.slice(colonIdx + 1).trim());
          key === "HPDrainRate" ? data.hpDrainRate = val : key === "CircleSize" ? data.circleSize = val : key === "OverallDifficulty" ? data.overallDifficulty = val : key === "ApproachRate" ? (data.approachRate = val, arExplicit = !0) : key === "SliderMultiplier" ? data.sliderMultiplier = val : key === "SliderTickRate" && (data.sliderTickRate = val);
          break;
        }
        case "Events": {
          let parts = line.split(",");
          if (parts.length < 3) break;
          let kind = (parts[0] ?? "").trim();
          if (kind !== "2" && kind.toLowerCase() !== "break") break;
          let startTime = parseInt(parts[1] ?? "0", 10), endTime = parseInt(parts[2] ?? "0", 10);
          !isNaN(startTime) && !isNaN(endTime) && endTime > startTime && data.breaks.push({ startTime, endTime });
          break;
        }
        case "TimingPoints": {
          let parts = line.split(",");
          if (parts.length < 2) break;
          let time = parseInt(parts[0] ?? "0", 10), beatLength = parseFloat(parts[1] ?? "0"), meter = parseInt(parts[2] ?? "4", 10), uninherited = parseInt(parts[6] ?? "1", 10), effects = parseInt(parts[7] ?? "0", 10), rawVol = parseInt(parts[5] ?? "", 10), volume = Number.isFinite(rawVol) ? Math.max(0, Math.min(100, rawVol)) : 100, tp = {
            time,
            beatLength,
            meter,
            inherited: uninherited === 0,
            sampleSet: parseInt(parts[3] ?? "0", 10) || 0,
            sampleIndex: parseInt(parts[4] ?? "0", 10) || 0,
            volume,
            kiai: (effects & 1) !== 0
          };
          data.timingPoints.push(tp);
          break;
        }
        case "HitObjects": {
          let parts = line.split(",");
          if (parts.length < 5) break;
          let x2 = parseInt(parts[0] ?? "0", 10), y = parseInt(parts[1] ?? "0", 10), time = parseInt(parts[2] ?? "0", 10), typeFlags = parseInt(parts[3] ?? "0", 10), hitSound = parseInt(parts[4] ?? "0", 10), newCombo = (typeFlags & 4) !== 0, comboSkip = typeFlags >> 4 & 7, obj = null;
          if (typeFlags & 1)
            obj = {
              type: "circle",
              x: x2,
              y,
              time,
              hitSound,
              hitSample: parseHitSample(parts[5] ?? ""),
              newCombo,
              comboSkip,
              stackHeight: 0
            };
          else if (typeFlags & 2) {
            let curveRaw = parts[5] ?? "", slides = parseInt(parts[6] ?? "1", 10), length = parseFloat(parts[7] ?? "0"), pipeParts = curveRaw.split("|"), curveTypeChar = (pipeParts[0] ?? "B").trim(), curveType = ["B", "L", "P", "C"].includes(curveTypeChar) ? curveTypeChar : "B", curvePoints = [{ x: x2, y }];
            for (let i2 = 1; i2 < pipeParts.length; i2++) {
              let cp = pipeParts[i2]?.split(":");
              cp && cp.length >= 2 && curvePoints.push({
                x: parseInt(cp[0] ?? "0", 10),
                y: parseInt(cp[1] ?? "0", 10)
              });
            }
            let edgeSoundsRaw = parts[8] ?? "", edgeSounds = edgeSoundsRaw !== "" ? edgeSoundsRaw.split("|").map((s) => parseInt(s, 10) || 0) : [];
            for (; edgeSounds.length < slides + 1; ) edgeSounds.push(hitSound);
            let edgeSetsRaw = parts[9] ?? "", edgeSets = [];
            if (edgeSetsRaw !== "")
              for (let entry of edgeSetsRaw.split("|")) {
                let [ns, as] = entry.split(":");
                edgeSets.push({
                  normalSet: parseInt(ns ?? "0", 10) || 0,
                  additionSet: parseInt(as ?? "0", 10) || 0
                });
              }
            for (; edgeSets.length < slides + 1; ) edgeSets.push({ normalSet: 0, additionSet: 0 });
            obj = {
              type: "slider",
              x: x2,
              y,
              time,
              curveType,
              curvePoints,
              slides,
              length,
              hitSound,
              hitSample: parseHitSample(parts[10] ?? ""),
              newCombo,
              comboSkip,
              edgeSounds,
              edgeSets,
              stackHeight: 0
            };
          } else if (typeFlags & 8) {
            let endTime = parseInt(parts[5] ?? "0", 10);
            obj = {
              type: "spinner",
              time,
              endTime,
              hitSound,
              hitSample: parseHitSample(parts[6] ?? "")
            };
          } else if (typeFlags & 128) {
            let tailRaw = parts[5] ?? "", colon = tailRaw.indexOf(":"), endTime = parseInt(colon === -1 ? tailRaw : tailRaw.slice(0, colon), 10), sampleRaw = colon === -1 ? "" : tailRaw.slice(colon + 1), hold = {
              type: "hold",
              x: x2,
              time,
              endTime,
              hitSound,
              hitSample: parseHitSample(sampleRaw)
            };
            data.maniaHolds.push(hold);
          }
          obj !== null && data.hitObjects.push(obj);
          break;
        }
      }
    }
    return arExplicit || (data.approachRate = data.overallDifficulty), data.timingPoints.sort((a, b) => a.time !== b.time ? a.time - b.time : !a.inherited && b.inherited ? -1 : a.inherited && !b.inherited ? 1 : 0), data.hitObjects.sort((a, b) => a.time - b.time), data;
  }

  // replayviewer-reference/src/utils/md5.ts
  var S = [
    7,
    12,
    17,
    22,
    7,
    12,
    17,
    22,
    7,
    12,
    17,
    22,
    7,
    12,
    17,
    22,
    5,
    9,
    14,
    20,
    5,
    9,
    14,
    20,
    5,
    9,
    14,
    20,
    5,
    9,
    14,
    20,
    4,
    11,
    16,
    23,
    4,
    11,
    16,
    23,
    4,
    11,
    16,
    23,
    4,
    11,
    16,
    23,
    6,
    10,
    15,
    21,
    6,
    10,
    15,
    21,
    6,
    10,
    15,
    21,
    6,
    10,
    15,
    21
  ], K = new Uint32Array(64);
  for (let i2 = 0; i2 < 64; i2++)
    K[i2] = Math.abs(Math.sin(i2 + 1)) * 4294967296 >>> 0;
  function rotl(x2, n) {
    return x2 << n | x2 >>> 32 - n;
  }
  function md5(data) {
    let msgLen = data.length, padLen = msgLen % 64 < 56 ? 56 - msgLen % 64 : 120 - msgLen % 64, padded = new Uint8Array(msgLen + padLen + 8);
    padded.set(data), padded[msgLen] = 128;
    let dv = new DataView(padded.buffer), bitLo = msgLen * 8 >>> 0, bitHi = Math.floor(msgLen / 536870912) >>> 0;
    dv.setUint32(msgLen + padLen, bitLo, !0), dv.setUint32(msgLen + padLen + 4, bitHi, !0);
    let a0 = 1732584193, b0 = 4023233417, c0 = 2562383102, d0 = 271733878;
    for (let blk = 0; blk < padded.length; blk += 64) {
      let M = new Uint32Array(16);
      for (let j = 0; j < 16; j++)
        M[j] = dv.getUint32(blk + j * 4, !0);
      let a = a0, b = b0, c = c0, d = d0;
      for (let i2 = 0; i2 < 64; i2++) {
        let f, g;
        i2 < 16 ? (f = b & c | ~b & d, g = i2) : i2 < 32 ? (f = d & b | ~d & c, g = (5 * i2 + 1) % 16) : i2 < 48 ? (f = b ^ c ^ d, g = (3 * i2 + 5) % 16) : (f = c ^ (b | ~d), g = 7 * i2 % 16), f = f + a + K[i2] + M[g] >>> 0, a = d, d = c, c = b, b = b + rotl(f, S[i2]) >>> 0;
      }
      a0 = a0 + a >>> 0, b0 = b0 + b >>> 0, c0 = c0 + c >>> 0, d0 = d0 + d >>> 0;
    }
    let hex = "";
    for (let word of [a0, b0, c0, d0])
      for (let byte = 0; byte < 4; byte++)
        hex += (word >>> byte * 8 & 255).toString(16).padStart(2, "0");
    return hex;
  }

  // replayviewer-reference/src/storyboard/StoryboardParser.ts
  var VIDEO_EXTENSIONS = /* @__PURE__ */ new Set([".mp4", ".mov", ".avi", ".flv", ".mpg", ".wmv", ".m4v"]), SECTIONS = /* @__PURE__ */ new Set([
    "General",
    "Editor",
    "Metadata",
    "Difficulty",
    "Events",
    "TimingPoints",
    "Colours",
    "HitObjects",
    "Variables",
    "Fonts",
    "CatchTheBeat",
    "Mania"
  ]), EVENT_TYPES = { Background: 0, Video: 1, Break: 2, Colour: 3, Sprite: 4, Sample: 5, Animation: 6 }, LAYER_NAMES = ["Background", "Fail", "Pass", "Foreground", "Overlay", "Video"], ORIGIN_NAMES = [
    "TopLeft",
    "Centre",
    "CentreLeft",
    "TopRight",
    "BottomCentre",
    "TopCentre",
    "Custom",
    "CentreRight",
    "BottomLeft",
    "BottomRight"
  ], FLOAT_RE = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/, INT_RE = /^[+-]?\d+$/;
  function parseFloat32(input, limit = 2147483647) {
    let s = input.trim();
    if (!FLOAT_RE.test(s)) throw new Error(`bad float "${input}"`);
    let v = Math.fround(Number(s));
    if (v < -limit || v > limit || Number.isNaN(v)) throw new Error(`float out of range "${input}"`);
    return v;
  }
  function parseDouble(input, limit = 2147483647) {
    let s = input.trim();
    if (!FLOAT_RE.test(s)) throw new Error(`bad double "${input}"`);
    let v = Number(s);
    if (v < -limit || v > limit || Number.isNaN(v)) throw new Error(`double out of range "${input}"`);
    return v;
  }
  function parseInt32(input, limit = 2147483647) {
    let s = input.trim();
    if (!INT_RE.test(s)) throw new Error(`bad int "${input}"`);
    let v = Number(s);
    if (v < -2147483648 || v > 2147483647 || v < -limit || v > limit) throw new Error(`int out of range "${input}"`);
    return v;
  }
  function parseEnum(names, value) {
    let s = value.trim(), i2 = names.indexOf(s);
    if (i2 >= 0) return i2;
    if (INT_RE.test(s)) {
      let v = Number(s);
      return v >= -2147483648 && v <= 2147483647 ? v : null;
    }
    return null;
  }
  function cleanFilename(path) {
    return path.replace(/\\\\/g, "\\").replace(/^"+|"+$/g, "").replace(/\\/g, "/");
  }
  function extensionOf(path) {
    let dot = path.lastIndexOf(".");
    return dot < 0 || dot === path.length - 1 || path.indexOf("/", dot) >= 0 ? "" : path.slice(dot).toLowerCase();
  }
  function newGroup() {
    return {
      x: [],
      y: [],
      scale: [],
      vectorScale: [],
      rotation: [],
      colour: [],
      alpha: [],
      blending: [],
      flipH: [],
      flipV: [],
      startTime: 1 / 0,
      endTime: -1 / 0,
      hasCommands: !1
    };
  }
  function newLayer(name, depth, masking = !0) {
    return { name, depth, masking, visibleWhenPassing: !0, visibleWhenFailing: !0, elements: [] };
  }
  function parseStoryboard(osuText, osbText = null) {
    let st = {
      formatVersion: readFormatVersion(osuText),
      variables: /* @__PURE__ */ new Map(),
      layers: /* @__PURE__ */ new Map(),
      minimumLayerDepth: 0,
      sprite: null,
      group: null,
      groupOffset: 0,
      seq: 0,
      widescreen: !1,
      useSkinSprites: !1,
      epilepsyWarning: !1,
      backgroundFile: ""
    };
    st.layers.set("Video", newLayer("Video", 4, !1)), st.layers.set("Background", newLayer("Background", 3)), st.layers.set("Fail", { ...newLayer("Fail", 2), visibleWhenPassing: !1 }), st.layers.set("Pass", { ...newLayer("Pass", 1), visibleWhenFailing: !1 }), st.layers.set("Foreground", newLayer("Foreground", 0)), st.layers.set("Overlay", newLayer("Overlay", -2147483648)), parseStream(st, osuText, !0), osbText != null && parseStream(st, osbText, !1);
    let layers = [...st.layers.values()].sort((a, b) => b.depth - a.depth), earliest = null, latest = null, hasDrawable = !1;
    for (let layer of layers)
      for (let el of layer.elements) {
        if (el.kind === "sprite" || el.kind === "animation") finalizeSprite(el);
        else if (el.kind === "video") {
          sortGroup(el.commands);
          for (let l of el.loops) sortGroup(l);
          for (let t of el.triggers) sortGroup(t);
        }
        if (isDrawable(el) && (hasDrawable = !0), el.kind === "video") continue;
        let start = el.kind === "sample" ? el.timeMs : el.startTime, end = el.kind === "sample" ? el.timeMs : el.endTime;
        earliest = earliest == null ? start : Math.min(earliest, start), latest = latest == null ? end : Math.max(latest, end);
      }
    let bg = st.backgroundFile.toLowerCase(), replacesBackground = bg !== "" && st.layers.get("Background").elements.some((e) => e.path.toLowerCase() === bg);
    return {
      widescreen: st.widescreen,
      useSkinSprites: st.useSkinSprites,
      epilepsyWarning: st.epilepsyWarning,
      backgroundFile: st.backgroundFile,
      layers,
      earliestEventTime: earliest,
      latestEventTime: latest,
      replacesBackground,
      hasDrawable
    };
  }
  function isDrawable(el) {
    return el.kind === "video" || el.kind === "sample" || el.isDrawable;
  }
  function readFormatVersion(text) {
    let m = /^\uFEFF?\s*osu file format v(\d+)/.exec(text);
    return m ? Number(m[1]) : 14;
  }
  function parseStream(st, text, isPrimary) {
    text.charCodeAt(0) === 65279 && (text = text.slice(1));
    let section = "General";
    st.sprite = null, st.group = null;
    for (let line of text.split(/\r?\n/))
      if (!(line.trim() === "" || line.trimStart().startsWith("//"))) {
        if (section !== "Metadata") {
          let i2 = line.indexOf("//");
          i2 > 0 && (line = line.slice(0, i2));
        }
        if (line = line.trimEnd(), line.startsWith("[") && line.endsWith("]")) {
          let name = line.slice(1, -1);
          section = SECTIONS.has(name) ? name : "General";
          continue;
        }
        try {
          switch (section) {
            case "General":
              handleGeneral(st, line, isPrimary);
              break;
            case "Events":
              handleEvents(st, line, isPrimary);
              break;
            case "Variables":
              handleVariables(st, line);
              break;
          }
        } catch {
        }
      }
  }
  function splitKeyVal(line, sep, trim) {
    let i2 = line.indexOf(sep), key = i2 < 0 ? line : line.slice(0, i2), value = i2 < 0 ? "" : line.slice(i2 + 1);
    return trim && (key = key.trim(), value = value.trim()), [key, value];
  }
  function handleGeneral(st, line, isPrimary) {
    let [key, value] = splitKeyVal(line, ":", !0);
    switch (key) {
      case "UseSkinSprites":
        st.useSkinSprites = value === "1";
        break;
      case "WidescreenStoryboard":
        st.widescreen = parseInt32(value) === 1;
        break;
      case "EpilepsyWarning":
        isPrimary && (st.epilepsyWarning = parseInt32(value) === 1);
        break;
    }
  }
  function handleVariables(st, line) {
    let [key, value] = splitKeyVal(line, "=", !1);
    st.variables.set(key, value);
  }
  function decodeVariables(st, line) {
    if (!line.includes("$")) return line;
    for (let [key, value] of st.variables) {
      if (key === "") throw new Error("empty variable name");
      line = line.split(key).join(value);
    }
    return line;
  }
  function handleEvents(st, rawLine, isPrimary) {
    let line = decodeVariables(st, rawLine), depth = 0;
    for (; depth < line.length && (line[depth] === " " || line[depth] === "_"); ) depth++;
    let split = line.slice(depth).split(",");
    if (depth === 0) {
      st.sprite = null, st.group = null;
      let type = parseEnum(Object.keys(EVENT_TYPES), split[0]);
      if (type == null) throw new Error(`Unknown event type: ${split[0]}`);
      let source = isPrimary ? "beatmap" : "shared";
      switch (type) {
        case 0: {
          isPrimary && (st.backgroundFile = cleanFilename(field(split, 2)));
          break;
        }
        case 1: {
          let offset = parseInt32(field(split, 1)), path = cleanFilename(field(split, 2));
          if (!VIDEO_EXTENSIONS.has(extensionOf(path))) {
            isPrimary && (st.backgroundFile = path);
            break;
          }
          let video = {
            kind: "video",
            path,
            offsetMs: offset,
            commands: newGroup(),
            loops: [],
            triggers: []
          };
          st.layers.get("Video").elements.push(video), st.sprite = video, st.group = video.commands, st.groupOffset = 0;
          break;
        }
        case 4:
        case 6: {
          let layer = parseLayer(st, field(split, 1)), origin = parseOrigin(field(split, 2)), path = cleanFilename(field(split, 3)), x2 = parseFloat32(field(split, 4), 131072), y = parseFloat32(field(split, 5), 131072), base = {
            source,
            path,
            origin,
            initialX: x2,
            initialY: y,
            commands: newGroup(),
            loops: [],
            triggers: [],
            startTime: 1 / 0,
            earliestTransformTime: 1 / 0,
            endTime: -1 / 0,
            endTimeForDisplay: -1 / 0,
            isDrawable: !1
          }, sprite;
          if (type === 4)
            sprite = { kind: "sprite", ...base };
          else {
            let frameCount = parseInt32(field(split, 6)), frameDelay = parseDouble(field(split, 7));
            st.formatVersion < 6 && (frameDelay = Math.round(0.015 * frameDelay) * 1.186 * Math.fround(1e3 / 60));
            let loopType = split.length > 8 ? parseAnimationLoopType(split[8]) : "LoopForever";
            sprite = { kind: "animation", ...base, frameCount, frameDelay, loopType };
          }
          isPrimary && st.backgroundFile === "" && (st.backgroundFile = path), layer.elements.push(sprite), st.sprite = sprite, st.group = sprite.commands, st.groupOffset = 0;
          break;
        }
        case 5: {
          let time = parseDouble(field(split, 1)), layer = parseLayer(st, field(split, 2)), path = cleanFilename(field(split, 3)), volume = split.length > 4 ? parseFloat32(split[4]) : 100, sample = { kind: "sample", path, timeMs: time, volume: Math.trunc(volume), layer: layer.name };
          layer.elements.push(sample);
          break;
        }
      }
      return;
    }
    depth < 2 && (st.group = st.sprite?.commands ?? null, st.groupOffset = 0);
    let commandType = split[0];
    switch (commandType) {
      case "T": {
        let triggerName = field(split, 1), startTime = split.length > 2 ? parseDouble(split[2]) : -1 / 0, endTime = split.length > 3 ? parseDouble(split[3]) : 1 / 0, groupNumber = split.length > 4 ? -parseInt32(split[4]) : 0;
        if (st.sprite) {
          let g = { ...newGroup(), triggerName, triggerStartTime: startTime, triggerEndTime: endTime, groupNumber };
          st.sprite.triggers.push(g), st.group = g, st.groupOffset = 0;
        } else
          st.group = null;
        break;
      }
      case "L": {
        let startTime = parseDouble(field(split, 1)), repeatCount = parseInt32(field(split, 2));
        if (st.sprite) {
          let g = { ...newGroup(), loopStartTime: startTime, totalIterations: Math.max(0, repeatCount - 1) + 1 };
          st.sprite.loops.push(g), st.group = g, st.groupOffset = startTime;
        } else
          st.group = null;
        break;
      }
      default: {
        if (split.length < 4) throw new Error("too few fields");
        split[3] === "" && (split[3] = split[2]);
        let easing = parseInt32(split[1]), startTime = parseDouble(split[2]), endTime = parseDouble(split[3]), g = st.group;
        switch (commandType) {
          case "F": {
            let s = parseFloat32(field(split, 4)), e = split.length > 5 ? parseFloat32(split[5]) : s;
            g && add(st, g, g.alpha, easing, startTime, endTime, s, e);
            break;
          }
          case "S": {
            let s = parseFloat32(field(split, 4)), e = split.length > 5 ? parseFloat32(split[5]) : s;
            g && add(st, g, g.scale, easing, startTime, endTime, s, e);
            break;
          }
          case "V": {
            let sx = parseFloat32(field(split, 4)), sy = parseFloat32(field(split, 5)), ex = split.length > 6 ? parseFloat32(split[6]) : sx, ey = split.length > 7 ? parseFloat32(split[7]) : sy;
            g && add(st, g, g.vectorScale, easing, startTime, endTime, [sx, sy], [ex, ey]);
            break;
          }
          case "R": {
            let s = parseFloat32(field(split, 4)), e = split.length > 5 ? parseFloat32(split[5]) : s;
            g && add(st, g, g.rotation, easing, startTime, endTime, s, e);
            break;
          }
          case "M": {
            let sx = parseFloat32(field(split, 4)), sy = parseFloat32(field(split, 5)), ex = split.length > 6 ? parseFloat32(split[6]) : sx, ey = split.length > 7 ? parseFloat32(split[7]) : sy;
            g && (add(st, g, g.x, easing, startTime, endTime, sx, ex), add(st, g, g.y, easing, startTime, endTime, sy, ey));
            break;
          }
          case "MX": {
            let s = parseFloat32(field(split, 4)), e = split.length > 5 ? parseFloat32(split[5]) : s;
            g && add(st, g, g.x, easing, startTime, endTime, s, e);
            break;
          }
          case "MY": {
            let s = parseFloat32(field(split, 4)), e = split.length > 5 ? parseFloat32(split[5]) : s;
            g && add(st, g, g.y, easing, startTime, endTime, s, e);
            break;
          }
          case "C": {
            let sr = parseFloat32(field(split, 4)), sg = parseFloat32(field(split, 5)), sb = parseFloat32(field(split, 6)), er = split.length > 7 ? parseFloat32(split[7]) : sr, eg = split.length > 8 ? parseFloat32(split[8]) : sg, eb = split.length > 9 ? parseFloat32(split[9]) : sb;
            g && add(st, g, g.colour, easing, startTime, endTime, [sr / 255, sg / 255, sb / 255], [er / 255, eg / 255, eb / 255]);
            break;
          }
          case "P": {
            let type = field(split, 4);
            if (!g) break;
            let instant = startTime === endTime;
            switch (type) {
              case "A":
                add(st, g, g.blending, easing, startTime, endTime, "additive", instant ? "additive" : "inherit");
                break;
              case "H":
                add(st, g, g.flipH, easing, startTime, endTime, !0, instant);
                break;
              case "V":
                add(st, g, g.flipV, easing, startTime, endTime, !0, instant);
                break;
            }
            break;
          }
          default:
            throw new Error(`Unknown command type: ${commandType}`);
        }
      }
    }
  }
  function field(split, i2) {
    let v = split[i2];
    if (v === void 0) throw new Error(`missing field ${i2}`);
    return v;
  }
  function add(st, g, list, easing, startTime, endTime, startValue, endValue) {
    startTime += st.groupOffset, endTime += st.groupOffset, endTime < startTime && (endTime = startTime), list.push({ easing, startTime, endTime, startValue, endValue, seq: st.seq++ }), g.hasCommands = !0, startTime < g.startTime && (g.startTime = startTime), endTime > g.endTime && (g.endTime = endTime);
  }
  function parseLayer(st, value) {
    let v = parseEnum(LAYER_NAMES, value);
    if (v == null) throw new Error(`Unknown layer: ${value}`);
    let name = LAYER_NAMES[v] ?? String(v), layer = st.layers.get(name);
    return layer || (layer = newLayer(name, --st.minimumLayerDepth), st.layers.set(name, layer)), layer;
  }
  function parseOrigin(value) {
    let v = parseEnum(ORIGIN_NAMES, value);
    if (v == null) throw new Error(`Unknown origin: ${value}`);
    let name = ORIGIN_NAMES[v];
    return name === void 0 || name === "Custom" ? "TopLeft" : name;
  }
  function parseAnimationLoopType(value) {
    let v = parseEnum(["LoopForever", "LoopOnce"], value);
    if (v == null) throw new Error(`Unknown loop type: ${value}`);
    return v === 1 ? "LoopOnce" : "LoopForever";
  }
  function sortGroup(g) {
    let byTime = (a, b) => a.startTime - b.startTime || a.endTime - b.endTime || a.seq - b.seq;
    g.x.sort(byTime), g.y.sort(byTime), g.scale.sort(byTime), g.vectorScale.sort(byTime), g.rotation.sort(byTime), g.colour.sort(byTime), g.alpha.sort(byTime), g.blending.sort(byTime), g.flipH.sort(byTime), g.flipV.sort(byTime);
  }
  function finalizeSprite(s) {
    sortGroup(s.commands);
    for (let l of s.loops) sortGroup(l);
    for (let t of s.triggers) sortGroup(t);
    let earliest = s.commands.startTime, end = s.commands.endTime, endForDisplay = s.commands.endTime;
    for (let l of s.loops)
      earliest = Math.min(earliest, l.startTime), end = Math.max(end, l.endTime), l.hasCommands && (endForDisplay = Math.max(endForDisplay, l.startTime + (l.endTime - l.startTime) * l.totalIterations));
    s.earliestTransformTime = earliest, s.endTime = end, s.endTimeForDisplay = endForDisplay, s.isDrawable = s.commands.hasCommands || s.loops.some((l) => l.hasCommands);
    let visible = (c) => c.startValue > 0 || c.endValue > 0, alphas = [], scan = (list) => {
      for (let c of list)
        if (alphas.push(c), visible(c)) break;
    };
    scan(s.commands.alpha);
    for (let l of s.loops) scan(l.alpha);
    if (s.startTime = earliest, alphas.length > 0) {
      let first = alphas[0], firstReal = null;
      for (let c of alphas)
        c.startTime < first.startTime && (first = c), visible(c) && (firstReal == null || c.startTime < firstReal.startTime) && (firstReal = c);
      first.startValue === 0 && firstReal != null && (s.startTime = firstReal.startTime);
    }
  }

  // replayviewer-reference/src/utils/modIcons.ts
  var MOD_TYPE_COLOUR = {
    DifficultyReduction: "#b2ff66",
    DifficultyIncrease: "#ff6666",
    Automation: "#66ccff",
    Conversion: "#8c66ff",
    Fun: "#ff66ab",
    System: "#ffcc22"
  }, MOD_ICON_SPECS = [
    { acronym: "NF", bit: 1, stem: "nofail", type: "DifficultyReduction" },
    { acronym: "EZ", bit: 2, stem: "easy", type: "DifficultyReduction" },
    { acronym: "HD", bit: 8, stem: "hidden", type: "DifficultyIncrease" },
    { acronym: "HR", bit: 16, stem: "hardrock", type: "DifficultyIncrease" },
    { acronym: "SD", bit: 32, stem: "suddendeath", type: "DifficultyIncrease" },
    { acronym: "PF", bit: 16384, stem: "perfect", glyph: "mod-perfect", type: "DifficultyIncrease" },
    { acronym: "DT", bit: 64, stem: "doubletime", glyph: "mod-double-time", type: "DifficultyIncrease" },
    { acronym: "NC", bit: 512, stem: "nightcore", glyph: "mod-nightcore", type: "DifficultyIncrease" },
    { acronym: "HT", bit: 256, stem: "halftime", glyph: "mod-half-time", type: "DifficultyReduction" },
    { acronym: "DC", glyph: "mod-daycore", type: "DifficultyReduction" },
    { acronym: "RX", bit: 128, stem: "relax", type: "Automation" },
    { acronym: "FL", bit: 1024, stem: "flashlight", type: "DifficultyIncrease" },
    { acronym: "SO", bit: 4096, stem: "spunout", type: "Automation" },
    { acronym: "CL", glyph: "mod-classic", type: "Conversion" },
    { acronym: "DA", glyph: "mod-difficulty-adjust", type: "Conversion" },
    { acronym: "AC", glyph: "mod-accuracy-challenge", type: "DifficultyIncrease" },
    // Mania: FadeIn = 1<<20, Mirror = 1<<30 in the stable Mods enum; Cover is lazer-only.
    { acronym: "FI", bit: 1 << 20, stem: "fadein", glyph: "mod-fade-in", type: "DifficultyIncrease" },
    { acronym: "MR", bit: 1 << 30, stem: "mirror", glyph: "mod-mirror", type: "Conversion" },
    { acronym: "CO", glyph: "mod-cover", type: "DifficultyIncrease" }
  ], DEFAULT_RATE = { DT: 1.5, NC: 1.5, HT: 0.75, DC: 0.75 }, DA_SETTINGS = [
    ["circle_size", "CS"],
    ["approach_rate", "AR"],
    ["overall_difficulty", "OD"],
    ["drain_rate", "HP"]
  ];
  function extendedModIconInfo(mod) {
    let s = mod.settings;
    if (s === void 0) return "";
    let defaultRate = DEFAULT_RATE[mod.acronym];
    if (defaultRate !== void 0) {
      let rate = s.speed_change;
      return typeof rate == "number" && rate !== defaultRate ? `${rate.toFixed(2)}x` : "";
    }
    if (mod.acronym === "DA") {
      let changed = DA_SETTINGS.filter(([key2]) => typeof s[key2] == "number");
      if (changed.length !== 1) return "";
      let [key, label] = changed[0], value = s[key];
      return `${label}${(Math.round(value * 10) / 10).toString()}`;
    }
    return "";
  }
  function scaleColour(hex, k) {
    let r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
    return `rgb(${Math.round(r * k)},${Math.round(g * k)},${Math.round(b * k)})`;
  }
  function tinted(src, colour) {
    let osc = new OffscreenCanvas(src.width, src.height), oc = osc.getContext("2d");
    return oc.drawImage(src, 0, 0), oc.globalCompositeOperation = "source-in", oc.fillStyle = colour, oc.fillRect(0, 0, src.width, src.height), osc;
  }
  var UNIT = 135 / 80, EXT_X = 58 * UNIT, EXT_W = 116 * UNIT, EXT_TEXT_DX = 6 * UNIT, EXT_FONT_PX = 46;
  function composeModIcon(textures, spec, extended = "") {
    let glyph = textures.glyphs.get(spec.acronym);
    if (glyph === void 0) return;
    let colour = MOD_TYPE_COLOUR[spec.type], { badge, extender } = textures, withExt = extended !== "" && extender !== null, width = withExt ? Math.round(EXT_X + EXT_W) : badge.width, osc = new OffscreenCanvas(width, badge.height), oc = osc.getContext("2d");
    if (withExt) {
      let extH = extender.height * (EXT_W / extender.width);
      oc.drawImage(tinted(extender, scaleColour(colour, 1 / 3.8)), EXT_X, (badge.height - extH) / 2, EXT_W, extH), oc.font = `bold ${EXT_FONT_PX}px sans-serif`, oc.textAlign = "center", oc.textBaseline = "middle", oc.fillStyle = colour, oc.fillText(extended, EXT_X + EXT_W / 2 + EXT_TEXT_DX, badge.height / 2, EXT_W - 22 * UNIT - 8);
    }
    oc.drawImage(tinted(badge, colour), 0, 0);
    let gh = glyph.height * (badge.width / glyph.width);
    return oc.drawImage(tinted(glyph, scaleColour(colour, 0.1)), 0, (badge.height - gh) / 2, badge.width, gh), osc.transferToImageBitmap();
  }
  function activeModAcronyms(mods, lazerMods) {
    let active = /* @__PURE__ */ new Set();
    if (lazerMods !== void 0 && lazerMods.length > 0)
      for (let mod of lazerMods) active.add(mod.acronym);
    else
      for (let spec of MOD_ICON_SPECS)
        spec.bit !== void 0 && (mods & spec.bit) !== 0 && active.add(spec.acronym);
    active.has("NC") && active.delete("DT"), active.has("PF") && active.delete("SD");
    let out = [];
    for (let spec of MOD_ICON_SPECS) active.has(spec.acronym) && out.push(spec.acronym);
    return out;
  }

  // replayviewer-reference/src/parsers/SkinLoader.ts
  function rgbaFromCsv(val) {
    let parts = val.split(",").map((p) => parseInt(p.trim(), 10));
    if (parts.length < 3) return;
    let [r, g, b] = parts, a = parts.length >= 4 ? parts[3] : 255;
    if ([r, g, b, a].some((v) => Number.isNaN(v))) return;
    let hex = (n) => Math.max(0, Math.min(255, n)).toString(16).padStart(2, "0");
    return `#${hex(r)}${hex(g)}${hex(b)}${hex(a)}`;
  }
  function rgbFromCsv(val) {
    let parts = val.split(",").map((p) => parseInt(p.trim(), 10));
    if (parts.length < 3) return;
    let [r, g, b] = parts;
    if ([r, g, b].some((v) => Number.isNaN(v))) return;
    let hex = (n) => Math.max(0, Math.min(255, n)).toString(16).padStart(2, "0");
    return `#${hex(r)}${hex(g)}${hex(b)}`;
  }
  function parseNumberList(val) {
    return val.split(",").map((p) => {
      let n = parseFloat(p.trim());
      return Number.isFinite(n) ? n : 0;
    });
  }
  function freshManiaSection() {
    return {
      keys: 0,
      imageLookups: {},
      colours: [],
      coloursLight: []
    };
  }
  function applyManiaKey(s, key, val) {
    if (/^(NoteImage|KeyImage)\d+/i.test(key) || /^Stage(Hint|Light|Left|Right)$/i.test(key) || /^Lighting[NL]$/i.test(key)) {
      s.imageLookups[key.toLowerCase()] = val.replace(/\\/g, "/").toLowerCase();
      return;
    }
    let colourM = /^Colour(\d+)$/i.exec(key), colourLightM = /^ColourLight(\d+)$/i.exec(key);
    if (colourM) {
      let idx = parseInt(colourM[1], 10) - 1;
      if (idx >= 0) {
        let c = rgbaFromCsv(val);
        c !== void 0 && (s.colours[idx] = c);
      }
      return;
    }
    if (colourLightM) {
      let idx = parseInt(colourLightM[1], 10) - 1;
      if (idx >= 0) {
        let c = rgbaFromCsv(val);
        c !== void 0 && (s.coloursLight[idx] = c);
      }
      return;
    }
    if (/^ColourColumnLine$/i.test(key)) {
      let c = rgbaFromCsv(val);
      c && (s.colourColumnLine = c);
      return;
    }
    if (/^(JudgementLineColour|ColourJudgementLine)$/i.test(key)) {
      let c = rgbaFromCsv(val);
      c && (s.judgementLineColour = c);
      return;
    }
    if (/^HitPosition$/i.test(key)) {
      let n = parseFloat(val);
      Number.isFinite(n) && (s.hitPosition = n);
      return;
    }
    if (/^ColumnWidth$/i.test(key)) {
      s.columnWidth = parseNumberList(val);
      return;
    }
    if (/^ColumnSpacing$/i.test(key)) {
      s.columnSpacing = parseNumberList(val);
      return;
    }
    if (/^ColumnLineWidth$/i.test(key)) {
      s.columnLineWidth = parseNumberList(val);
      return;
    }
    if (/^BarlineHeight$/i.test(key)) {
      let n = parseFloat(val);
      Number.isFinite(n) && (s.barlineHeight = n);
      return;
    }
    if (/^JudgementLine$/i.test(key)) {
      s.judgementLine = /^(1|true|yes)$/i.test(val.trim());
      return;
    }
    if (/^KeysUnderNotes$/i.test(key)) {
      s.keysUnderNotes = /^(1|true|yes)$/i.test(val.trim());
      return;
    }
    if (/^UpsideDown$/i.test(key)) {
      s.upsideDown = /^(1|true|yes)$/i.test(val.trim());
      return;
    }
    if (/^LightPosition$/i.test(key)) {
      let n = parseFloat(val);
      Number.isFinite(n) && (s.lightPosition = n);
      return;
    }
    if (/^ScorePosition$/i.test(key)) {
      let n = parseFloat(val);
      Number.isFinite(n) && (s.scorePosition = n);
      return;
    }
    if (/^ComboPosition$/i.test(key)) {
      let n = parseFloat(val);
      Number.isFinite(n) && (s.comboPosition = n);
      return;
    }
    if (/^NoteBodyStyle$/i.test(key)) {
      let n = parseInt(val, 10);
      (n === 0 || n === 2 || n === 3 || n === 4) && (s.noteBodyStyle = n);
      return;
    }
    if (/^WidthForNoteHeightScale$/i.test(key)) {
      let n = parseFloat(val);
      Number.isFinite(n) && (s.widthForNoteHeightScale = n);
      return;
    }
    if (/^LightFramePerSecond$/i.test(key)) {
      let n = parseFloat(val);
      Number.isFinite(n) && (s.lightFramePerSecond = n);
      return;
    }
  }
  function parseSkinIni(text) {
    let sparse = [], hitCircleOverlap = -2, hitCirclePrefix = "default", scorePrefix = "score", comboPrefix = "score", sliderBorder = "#ffffff", sliderTrackOverride = null, allowSliderBallTint = !1, name = "", animationFramerate, version = "", section = "", parseBool = (val) => {
      let v = val.trim().toLowerCase();
      return v === "1" || v === "true" || v === "yes";
    }, normalizePrefix = (val) => val.replace(/\\/g, "/").replace(/\/+$/, "").toLowerCase(), maniaSections = [], currentMania = null, commitMania = () => {
      currentMania !== null && currentMania.keys > 0 && maniaSections.push(currentMania), currentMania = null;
    };
    for (let rawLine of text.split(/\r?\n/)) {
      let line = rawLine.trim();
      if (line === "" || line.startsWith("//")) continue;
      if (line.startsWith("[")) {
        commitMania(), section = line.toLowerCase(), section === "[mania]" && (currentMania = freshManiaSection());
        continue;
      }
      let colonIdx = line.indexOf(":");
      if (colonIdx === -1) continue;
      let key = line.slice(0, colonIdx).trim(), val = line.slice(colonIdx + 1).trim();
      if (section === "[general]")
        /^Name$/i.test(key) ? name = val : /^AnimationFramerate$/i.test(key) && Number.isFinite(+val) && +val > 0 ? animationFramerate = Math.min(120, +val) : /^Version$/i.test(key) ? version = val : /^AllowSliderBallTint$/i.test(key) && (allowSliderBallTint = parseBool(val));
      else if (section === "[colours]") {
        let comboMatch = /^Combo(\d+)$/i.exec(key);
        if (comboMatch) {
          let idx = parseInt(comboMatch[1], 10) - 1, c = rgbFromCsv(val);
          c !== void 0 && (sparse[idx] = c);
        } else if (/^SliderBorder$/i.test(key)) {
          let c = rgbFromCsv(val);
          c !== void 0 && (sliderBorder = c);
        } else if (/^SliderTrackOverride$/i.test(key)) {
          let c = rgbFromCsv(val);
          c !== void 0 && (sliderTrackOverride = c);
        }
      } else if (section === "[fonts]")
        if (/^HitCircleOverlap$/i.test(key)) {
          let parsed = parseInt(val, 10);
          isNaN(parsed) || (hitCircleOverlap = parsed);
        } else /^HitCirclePrefix$/i.test(key) && val !== "" ? hitCirclePrefix = normalizePrefix(val) : /^ScorePrefix$/i.test(key) && val !== "" ? scorePrefix = normalizePrefix(val) : /^ComboPrefix$/i.test(key) && val !== "" && (comboPrefix = normalizePrefix(val));
      else if (section === "[mania]" && currentMania !== null)
        if (/^Keys$/i.test(key)) {
          let n = parseInt(val, 10);
          Number.isFinite(n) && n > 0 && (currentMania.keys = n);
        } else
          applyManiaKey(currentMania, key, val);
    }
    return commitMania(), {
      comboColors: sparse.filter((c) => c !== void 0),
      hitCircleOverlap,
      hitCirclePrefix,
      scorePrefix,
      comboPrefix,
      sliderBorder,
      sliderTrackOverride,
      allowSliderBallTint,
      name,
      version,
      maniaSections,
      animationFramerate
    };
  }
  var DECODE_CONCURRENCY = 12;
  async function runPooled(tasks) {
    let next = 0, runner = async () => {
      for (; next < tasks.length; ) {
        let task = tasks[next++];
        await task();
      }
    }, width = Math.min(DECODE_CONCURRENCY, tasks.length);
    await Promise.all(Array.from({ length: width }, runner));
  }
  var audioStemOf = (key) => key.replace(/\.(wav|mp3|ogg)$/i, "");
  function mergeSounds(base, overlay) {
    let overlayStems = /* @__PURE__ */ new Set();
    for (let key of overlay.keys()) overlayStems.add(audioStemOf(key));
    let merged = /* @__PURE__ */ new Map();
    for (let [key, val] of base)
      overlayStems.has(audioStemOf(key)) || merged.set(key, val);
    for (let [key, val] of overlay) merged.set(key, val);
    return merged;
  }
  function mergeSkinAssets(base, overlay) {
    let overlayStems = /* @__PURE__ */ new Set(), overlayFamilyRoots = /* @__PURE__ */ new Set(), stemOf = (key) => key.replace(/@2x\.png$|\.png$/i, "").toLowerCase(), familyOf = (stem) => /^sliderb\d*$/.test(stem) ? "sliderb" : stem.replace(/-\d+$/, "");
    for (let key of overlay.images.keys()) {
      let stem = stemOf(key);
      overlayStems.add(stem), overlayFamilyRoots.add(familyOf(stem));
    }
    overlayStems.has("cursor") && overlayStems.add("cursormiddle");
    let mergedImages = /* @__PURE__ */ new Map();
    for (let [key, val] of base.images) {
      let stem = stemOf(key);
      overlayFamilyRoots.has("sliderb") && /^sliderb-(nd|spec)$/.test(stem) || overlayStems.has(stem) || overlayFamilyRoots.has(familyOf(stem)) || mergedImages.set(key, val);
    }
    for (let [key, val] of overlay.images)
      mergedImages.set(key, val);
    return {
      images: mergedImages,
      sounds: mergeSounds(base.sounds, overlay.sounds),
      config: overlay.config,
      spinnerImages: /* @__PURE__ */ new Map()
    };
  }

  // replayviewer-reference/src/storyboard/StoryboardAssets.ts
  var IMAGE_EXTENSIONS = [".jpg", ".jpeg", ".png"], AUDIO_EXTENSIONS = [".mp3", ".ogg", ".wav"], STORYBOARD_BITMAP_BUDGET_BYTES = 256 * 1024 * 1024, SB_SCALE = 720 / 480, DEFAULT_DECODE_QUALITY = 1, MIN_BUDGET_FACTOR = 0.5;
  function storyboardFilename(meta) {
    let audioStem = meta.audioFilename.replace(/^.*[\\/]/, "").replace(/\.[^.]*$/, "");
    return ((meta.artist.length > 0 ? `${meta.artist} - ${meta.title}` : audioStem) + (meta.creator.length > 0 ? ` (${meta.creator})` : "") + ".osb").replace(/[\x00-\x1f"<>|:*?\\/]/g, "");
  }
  function normaliseStoryboardPath(path) {
    let p = path.replace(/\\/g, "/").toLowerCase();
    for (; p.startsWith("./"); ) p = p.slice(2);
    return p;
  }
  function hasExtension(path) {
    let dot = path.lastIndexOf(".");
    return dot >= 0 && dot < path.length - 1 && path.indexOf("/", dot) < 0;
  }
  function resolveStoryboardPath(index, path, kind) {
    let key = normaliseStoryboardPath(path);
    if (key === "") return null;
    if (index.has(key)) return key;
    if (hasExtension(key) || kind === "video") return null;
    let exts = kind === "image" ? IMAGE_EXTENSIONS : AUDIO_EXTENSIONS;
    for (let ext of exts)
      if (index.has(key + ext)) return key + ext;
    return null;
  }
  function animationFramePath(path, index) {
    let dot = path.lastIndexOf(".");
    return dot < 0 || path.indexOf("/", dot) >= 0 ? `${path}${index}` : `${path.slice(0, dot)}${index}${path.slice(dot)}`;
  }
  function maxScaleOf(groups) {
    let max2 = 0;
    for (let g of groups) {
      for (let c of g.scale) max2 = Math.max(max2, Math.abs(c.startValue), Math.abs(c.endValue));
      for (let c of g.vectorScale)
        max2 = Math.max(max2, Math.abs(c.startValue[0]), Math.abs(c.startValue[1]), Math.abs(c.endValue[0]), Math.abs(c.endValue[1]));
    }
    return max2 > 0 ? max2 : 1;
  }
  function collectStoryboardPaths(data) {
    let images = /* @__PURE__ */ new Map(), samples = /* @__PURE__ */ new Set(), videos = /* @__PURE__ */ new Set(), addImage = (path, scale) => {
      let key = normaliseStoryboardPath(path);
      key !== "" && images.set(key, Math.max(images.get(key) ?? 0, scale));
    };
    for (let layer of data.layers)
      for (let e of layer.elements) {
        if (e.kind === "sample") {
          samples.add(normaliseStoryboardPath(e.path));
          continue;
        }
        if (e.kind === "video") {
          videos.add(normaliseStoryboardPath(e.path));
          continue;
        }
        let sprite = e, scale = maxScaleOf([sprite.commands, ...sprite.loops, ...sprite.triggers]);
        if (sprite.kind === "animation")
          for (let i2 = 0; i2 < sprite.frameCount; i2++) addImage(animationFramePath(sprite.path, i2), scale);
        else
          addImage(sprite.path, scale);
      }
    return {
      images: [...images].map(([path, maxScale]) => ({ path, maxScale })),
      samples: [...samples].filter((s) => s !== ""),
      videos: [...videos].filter((v) => v !== "")
    };
  }
  function readImageSize(bytes) {
    if (bytes.length >= 24 && bytes[0] === 137 && bytes[1] === 80 && bytes[2] === 78 && bytes[3] === 71) {
      let dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
      return { width: dv.getUint32(16), height: dv.getUint32(20) };
    }
    if (bytes.length >= 4 && bytes[0] === 255 && bytes[1] === 216) {
      let dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength), i2 = 2;
      for (; i2 + 9 < bytes.length; ) {
        if (bytes[i2] !== 255) {
          i2++;
          continue;
        }
        let marker = bytes[i2 + 1];
        if (marker === 255) {
          i2++;
          continue;
        }
        if (marker === 216 || marker >= 208 && marker <= 215 || marker === 1) {
          i2 += 2;
          continue;
        }
        let len = dv.getUint16(i2 + 2);
        if (marker >= 192 && marker <= 207 && marker !== 196 && marker !== 200 && marker !== 204) return { height: dv.getUint16(i2 + 5), width: dv.getUint16(i2 + 7) };
        if (marker === 218) break;
        i2 += 2 + len;
      }
    }
    return null;
  }
  function planStoryboardDecode(sizes, opts = {}) {
    let budgetBytes = opts.budgetBytes ?? STORYBOARD_BITMAP_BUDGET_BYTES, quality = opts.quality ?? DEFAULT_DECODE_QUALITY, plans = sizes.map((s) => {
      let maxOnScreen = s.width * SB_SCALE * quality * s.maxScale, f = s.width > 0 && s.width > maxOnScreen ? maxOnScreen / s.width : 1;
      return {
        path: s.path,
        width: s.width,
        height: s.height,
        targetWidth: Math.max(1, Math.round(s.width * f)),
        targetHeight: Math.max(1, Math.round(s.height * f))
      };
    }), total = plans.reduce((sum, p) => sum + p.targetWidth * p.targetHeight * 4, 0);
    if (total > budgetBytes && budgetBytes > 0) {
      let f = Math.max(MIN_BUDGET_FACTOR, Math.sqrt(budgetBytes / total));
      for (let p of plans)
        p.targetWidth = Math.max(1, Math.floor(p.targetWidth * f)), p.targetHeight = Math.max(1, Math.floor(p.targetHeight * f));
      console.warn(
        `StoryboardAssets: decoded images would take ${(total / 1048576).toFixed(0)} MiB (budget ${(budgetBytes / 1048576).toFixed(0)} MiB); scaling all by ${f.toFixed(2)}.`
      );
    }
    return plans;
  }
  function mimeFor(path) {
    return path.endsWith(".jpg") || path.endsWith(".jpeg") ? "image/jpeg" : "image/png";
  }
  async function decodeStoryboardImages(entries, opts = {}) {
    let images = /* @__PURE__ */ new Map(), byPath = new Map(entries.map((e) => [e.path, e])), sized = [], unsized = [];
    for (let e of entries) {
      let size = readImageSize(e.bytes);
      size !== null && size.width > 0 && size.height > 0 ? sized.push({ path: e.path, ...size, maxScale: e.maxScale }) : unsized.push(e);
    }
    let plans = planStoryboardDecode(sized, opts), decode = async (entry, plan) => {
      try {
        let blob = new Blob([entry.bytes], { type: mimeFor(entry.path) }), bitmap = plan !== null && (plan.targetWidth !== plan.width || plan.targetHeight !== plan.height) ? await createImageBitmap(blob, { resizeWidth: plan.targetWidth, resizeHeight: plan.targetHeight, resizeQuality: "high" }) : await createImageBitmap(blob);
        images.set(entry.path, {
          bitmap,
          width: plan?.width ?? bitmap.width,
          height: plan?.height ?? bitmap.height
        });
      } catch (err2) {
        console.warn(`StoryboardAssets: could not decode "${entry.path}":`, err2);
      }
    }, tasks = [
      ...plans.map((p) => () => decode(byPath.get(p.path), p)),
      ...unsized.map((e) => () => decode(e, null))
    ];
    return await runPooled(tasks), images;
  }

  // replayviewer-reference/src/parsers/BeatmapSetLoader.ts
  function extractKey(osuText, key) {
    let re = new RegExp(`^${key}\\s*:\\s*(.*)$`, "i");
    for (let rawLine of osuText.split(/\r?\n/)) {
      let m = re.exec(rawLine.trim());
      if (m) return m[1].trim();
    }
    return "";
  }
  function extractAudioFilename(osuText) {
    return extractKey(osuText, "AudioFilename");
  }
  function findStoryboardOsb(osuText, byName) {
    let name = storyboardFilename({
      artist: extractKey(osuText, "Artist"),
      title: extractKey(osuText, "Title"),
      creator: extractKey(osuText, "Creator"),
      audioFilename: extractAudioFilename(osuText)
    });
    return byName.get(name.toLowerCase()) ?? null;
  }
  function extractBackgroundFilename(osuText) {
    let inEvents = !1;
    for (let rawLine of osuText.split(/\r?\n/)) {
      let line = rawLine.trim();
      if (line === "[Events]") {
        inEvents = !0;
        continue;
      }
      if (line.startsWith("[")) {
        inEvents = !1;
        continue;
      }
      if (!inEvents) continue;
      let m = /^0\s*,\s*0\s*,\s*"?([^",]+)"?/.exec(line);
      if (m) return m[1];
    }
    return "";
  }
  async function loadBeatmapSet(files, targetHash, audioCtx, fetchOsuOverride, opts = {}) {
    let byName = /* @__PURE__ */ new Map(), byPath = /* @__PURE__ */ new Map();
    for (let [path, bytes] of Object.entries(files)) {
      let basename = (path.split("/").pop() ?? path).toLowerCase();
      byName.set(basename, bytes), byPath.set(path.replace(/\\/g, "/").toLowerCase(), bytes);
    }
    let osuEntries = Object.entries(files).filter(([p]) => p.toLowerCase().endsWith(".osu"));
    if (osuEntries.length === 0)
      throw new Error("No .osu file found inside the .osz archive.");
    let matchedBytes = null;
    if (targetHash === "")
      matchedBytes = osuEntries[0][1], console.warn("BeatmapSetLoader: replay has no beatmap hash; using first .osu found.");
    else {
      for (let [, bytes] of osuEntries)
        if (md5(bytes) === targetHash) {
          matchedBytes = bytes;
          break;
        }
      if (matchedBytes === null && fetchOsuOverride !== void 0)
        try {
          let override = await fetchOsuOverride();
          md5(override) === targetHash ? (matchedBytes = override, console.warn(
            `BeatmapSetLoader: no .osu in archive matched ${targetHash}; using canonical .osu fetched from osu! (mirror .osz is stale).`
          )) : console.warn("BeatmapSetLoader: override .osu did not match target hash either.");
        } catch (err2) {
          console.warn("BeatmapSetLoader: failed to fetch override .osu:", err2);
        }
      if (matchedBytes === null)
        throw new Error(
          `No .osu in this archive matches the replay's beatmap hash (${targetHash}).
Make sure you are loading the correct beatmap set.`
        );
    }
    let osuBytes = matchedBytes, osuText = new TextDecoder("utf-8").decode(osuBytes), audioFilename = extractAudioFilename(osuText).replace(/\\/g, "/").toLowerCase(), audioBasename = audioFilename.split("/").pop() ?? "", bgFilename = extractBackgroundFilename(osuText).toLowerCase(), audioBuffer = null;
    if (audioFilename !== "") {
      let audioBytes = byPath.get(audioFilename) ?? byName.get(audioBasename);
      if (audioBytes !== void 0)
        try {
          let copy = audioBytes.buffer.slice(
            audioBytes.byteOffset,
            audioBytes.byteOffset + audioBytes.byteLength
          );
          audioBuffer = await audioCtx.decodeAudioData(copy);
        } catch (err2) {
          console.warn("BeatmapSetLoader: could not decode audio file:", err2);
        }
      else
        console.warn(`BeatmapSetLoader: audio file "${audioFilename}" not found in archive.`);
    }
    let background = null;
    if (bgFilename !== "") {
      let bgBytes = byName.get(bgFilename);
      if (bgBytes !== void 0)
        try {
          let isJpg = bgFilename.endsWith(".jpg") || bgFilename.endsWith(".jpeg"), blob = new Blob([bgBytes], { type: isJpg ? "image/jpeg" : "image/png" });
          background = await createImageBitmap(blob);
        } catch (err2) {
          console.warn("BeatmapSetLoader: could not decode background image:", err2);
        }
    }
    let beatmapSounds = /* @__PURE__ */ new Map(), soundEntries = Object.entries(files).filter(([p]) => {
      let lower = p.toLowerCase();
      return (lower.split("/").pop() ?? lower) === audioBasename ? !1 : lower.endsWith(".wav") || lower.endsWith(".mp3") || lower.endsWith(".ogg");
    });
    await Promise.all(soundEntries.map(async ([path, bytes]) => {
      try {
        let copy = bytes.buffer.slice(
          bytes.byteOffset,
          bytes.byteOffset + bytes.byteLength
        ), audioBuf = await audioCtx.decodeAudioData(copy), lower = path.replace(/\\/g, "/").toLowerCase(), basename = lower.split("/").pop() ?? lower;
        beatmapSounds.set(basename, audioBuf), beatmapSounds.set(lower, audioBuf);
      } catch {
      }
    }));
    let storyboard = null, storyboardImages = /* @__PURE__ */ new Map(), video = null;
    if (opts.storyboard === !0 || opts.video === !0) {
      let osbBytes = findStoryboardOsb(osuText, byName), parsed = parseStoryboard(osuText, osbBytes === null ? null : new TextDecoder("utf-8").decode(osbBytes)), paths = collectStoryboardPaths(parsed);
      if (opts.storyboard === !0) {
        storyboard = parsed;
        let entries = /* @__PURE__ */ new Map(), missing = 0;
        for (let ref of paths.images) {
          let key = resolveStoryboardPath(byPath, ref.path, "image");
          if (key === null) {
            missing++;
            continue;
          }
          let prev = entries.get(key);
          prev === void 0 ? entries.set(key, { path: key, bytes: byPath.get(key), maxScale: ref.maxScale }) : prev.maxScale = Math.max(prev.maxScale, ref.maxScale);
        }
        missing > 0 && console.warn(`BeatmapSetLoader: ${missing} storyboard image path(s) not found in archive.`), storyboardImages = await decodeStoryboardImages([...entries.values()], {
          budgetBytes: opts.storyboardBitmapBudgetBytes,
          quality: opts.storyboardDecodeQuality
        });
      }
      if (opts.video === !0)
        for (let path of paths.videos) {
          let key = resolveStoryboardPath(byPath, path, "video");
          if (key !== null) {
            video = { path: key, bytes: byPath.get(key) };
            break;
          }
        }
    }
    return { osuBytes, audioBuffer, background, beatmapSounds, storyboard, storyboardImages, video };
  }

  // replayviewer-reference/src/utils/modDifficulty.ts
  var Mod = {
    NoFail: 1,
    // 1
    Easy: 2,
    // 2
    TouchDevice: 4,
    // 4
    Hidden: 8,
    // 8
    HardRock: 16,
    // 16
    SuddenDeath: 32,
    // 32
    DoubleTime: 64,
    // 64
    Relax: 128,
    // 128
    HalfTime: 256,
    // 256
    Nightcore: 576,
    // 576 — NC always implies DT
    Flashlight: 1024,
    // 1024
    SpunOut: 4096,
    // 4096
    Perfect: 16384
    // 16384 — PF always implies SD
  };
  function hasMod(mods, flag) {
    return (mods & flag) !== 0;
  }
  function difficultyRate(diff, min, mid, max2) {
    return diff = Math.fround(diff), diff > 5 ? mid + (max2 - mid) * (diff - 5) / 5 : diff < 5 ? mid - (mid - min) * (5 - diff) / 5 : mid;
  }
  function boolSetting(settings, key, defaultValue) {
    if (!settings) return defaultValue;
    let v = settings[key];
    return typeof v == "boolean" ? v : defaultValue;
  }
  function numSetting(settings, key) {
    if (!settings) return;
    let v = settings[key];
    return typeof v == "number" ? v : void 0;
  }
  function lazerVersionAtLeast(clientVersion, year, mdd) {
    if (!clientVersion) return !1;
    let m = clientVersion.match(/^(\d{4})\.(\d{1,4})/);
    if (!m) return !1;
    let y = parseInt(m[1], 10), md = parseInt(m[2], 10);
    return y !== year ? y > year : md >= mdd;
  }
  function computeModDifficulty(beatmap, replay) {
    let scoreInfo = replay.scoreInfo, isLazer = scoreInfo !== void 0 || replay.gameVersion >= 3e7, ar = beatmap.approachRate, cs = beatmap.circleSize, od = beatmap.overallDifficulty, hp = beatmap.hpDrainRate, speed = 1, maniaBaseOd = beatmap.overallDifficulty, isHR = !1, isEZ = !1, isDT = !1, isHT = !1, isNC = !1, isHD = !1, isFL = !1, isNF = !1, isSD = !1, isPF = !1, isAC = !1, isMirror = !1, isFadeIn = !1, isCover = !1, mirrorReflection = 0, coverCoverage = 0.5, coverAlong = !0, maniaDifficultyMultiplier = 1, isCL = !1, lzNoSliderAcc = !1, lzLegacyNotelock = !1, lzLegacySound = !1, lzLegacyHP = !1;
    if (scoreInfo && scoreInfo.mods.length > 0) {
      for (let mod of scoreInfo.mods)
        if (mod.acronym === "DA") {
          let daAr = numSetting(mod.settings, "approach_rate"), daCs = numSetting(mod.settings, "circle_size"), daOd = numSetting(mod.settings, "overall_difficulty"), daHp = numSetting(mod.settings, "drain_rate");
          daAr !== void 0 && (ar = daAr), daCs !== void 0 && (cs = daCs), daOd !== void 0 && (od = daOd), daHp !== void 0 && (hp = daHp);
        }
      maniaBaseOd = od;
      for (let mod of scoreInfo.mods)
        switch (mod.acronym) {
          case "HR":
            isHR = !0, ar = Math.min(ar * 1.4, 10), cs = Math.min(cs * 1.3, 10), od = Math.min(od * 1.4, 10), hp = Math.min(hp * 1.4, 10), maniaDifficultyMultiplier = 1.4;
            break;
          case "EZ":
            isEZ = !0, ar /= 2, cs /= 2, od /= 2, hp /= 2, maniaDifficultyMultiplier = 1 / 1.4;
            break;
          case "DT": {
            isDT = !0, speed = numSetting(mod.settings, "speed_change") ?? 1.5;
            break;
          }
          case "NC": {
            isDT = !0, isNC = !0, speed = numSetting(mod.settings, "speed_change") ?? 1.5;
            break;
          }
          case "HT": {
            isHT = !0, speed = numSetting(mod.settings, "speed_change") ?? 0.75;
            break;
          }
          case "DC": {
            isHT = !0, speed = numSetting(mod.settings, "speed_change") ?? 0.75;
            break;
          }
          case "HD":
            isHD = !0;
            break;
          case "FL":
            isFL = !0;
            break;
          case "MR": {
            isMirror = !0;
            let refl = mod.settings?.reflection;
            typeof refl == "number" ? mirrorReflection = refl : typeof refl == "string" && (mirrorReflection = /both/i.test(refl) ? 2 : /vertical/i.test(refl) ? 1 : 0);
            break;
          }
          case "FI":
            isFadeIn = !0;
            break;
          case "CO": {
            isCover = !0;
            let cov = numSetting(mod.settings, "coverage");
            cov !== void 0 && (coverCoverage = cov);
            let dir = mod.settings?.direction;
            typeof dir == "number" ? coverAlong = dir === 0 : typeof dir == "string" && (coverAlong = !/against/i.test(dir));
            break;
          }
          case "NF":
            isNF = !0;
            break;
          case "SD":
            isSD = !0;
            break;
          case "PF":
            isSD = !0, isPF = !0;
            break;
          case "AC":
            isAC = !0;
            break;
          case "CL":
            isCL = !0, lzNoSliderAcc = boolSetting(mod.settings, "no_slider_head_accuracy", !0), lzLegacyNotelock = boolSetting(mod.settings, "classic_note_lock", !0), lzLegacySound = boolSetting(mod.settings, "always_play_tail_sample", !0), lzLegacyHP = boolSetting(mod.settings, "classic_health", !0);
            break;
        }
    } else {
      let mods = replay.mods;
      hasMod(mods, Mod.HardRock) && (isHR = !0, ar = Math.min(ar * 1.4, 10), cs = Math.min(cs * 1.3, 10), od = Math.min(od * 1.4, 10), hp = Math.min(hp * 1.4, 10), maniaDifficultyMultiplier = 1.4), hasMod(mods, Mod.Easy) && (isEZ = !0, ar /= 2, cs /= 2, od /= 2, hp /= 2, maniaDifficultyMultiplier = 1 / 1.4), hasMod(mods, Mod.DoubleTime) ? (isDT = !0, speed = 1.5) : hasMod(mods, Mod.HalfTime) && (isHT = !0, speed = 0.75), hasMod(mods, 512) && (isNC = !0), hasMod(mods, Mod.Hidden) && (isHD = !0), hasMod(mods, Mod.Flashlight) && (isFL = !0), hasMod(mods, Mod.NoFail) && (isNF = !0), hasMod(mods, Mod.SuddenDeath) && (isSD = !0), hasMod(mods, Mod.Perfect) && (isSD = !0, isPF = !0), hasMod(mods, 1 << 20) && (isFadeIn = !0), hasMod(mods, 1 << 30) && (isMirror = !0);
    }
    let flipX = isMirror && (mirrorReflection === 0 || mirrorReflection === 2), flipY = isHR || isMirror && (mirrorReflection === 1 || mirrorReflection === 2), preempt = difficultyRate(ar, 1800, 1200, 450), fadeIn = 400 * Math.min(1, preempt / 450), circleRadius = isLazer ? 54.4 - 4.48 * cs : (54.4 - 4.48 * cs) * 1.00041, hitWindow300U = 80 - 6 * od, hitWindow100U = 140 - 8 * od, hitWindow50U = 200 - 10 * od, hitWindow300 = Math.floor(hitWindow300U), hitWindow100 = Math.floor(hitWindow100U), hitWindow50 = Math.floor(hitWindow50U), taikoHitWindowGreatU = difficultyRate(od, 50, 35, 20), taikoHitWindowOkU = difficultyRate(od, 120, 80, 50), taikoHitWindowMissU = difficultyRate(od, 135, 95, 70), taikoHitWindowGreat = Math.floor(taikoHitWindowGreatU) - 0.5, taikoHitWindowOk = Math.floor(taikoHitWindowOkU) - 0.5, taikoHitWindowMiss = Math.floor(taikoHitWindowMissU) - 0.5, appliesManiaDiffMult = !isLazer || lazerVersionAtLeast(scoreInfo?.client_version, 2025, 509), maniaTotalMult = speed / (appliesManiaDiffMult ? maniaDifficultyMultiplier : 1), maniaHitWindowPerfect = !isLazer || isCL ? Math.floor(16 * maniaTotalMult) + 0.5 : Math.floor(difficultyRate(maniaBaseOd, 22.4, 19.4, 13.9) * maniaTotalMult) + 0.5, maniaHitWindowGreat = Math.floor(difficultyRate(maniaBaseOd, 64, 49, 34) * maniaTotalMult) + 0.5, maniaHitWindowGood = Math.floor(difficultyRate(maniaBaseOd, 97, 82, 67) * maniaTotalMult) + 0.5, maniaHitWindowOk = Math.floor(difficultyRate(maniaBaseOd, 127, 112, 97) * maniaTotalMult) + 0.5, maniaHitWindowMeh = Math.floor(difficultyRate(maniaBaseOd, 151, 136, 121) * maniaTotalMult) + 0.5, maniaHitWindowMiss = Math.floor(difficultyRate(maniaBaseOd, 188, 173, 158) * maniaTotalMult) + 0.5, modsBitmask;
    return scoreInfo ? (modsBitmask = 0, isHR && (modsBitmask |= Mod.HardRock), isEZ && (modsBitmask |= Mod.Easy), isDT && (modsBitmask |= Mod.DoubleTime), isHT && (modsBitmask |= Mod.HalfTime), isNC && (modsBitmask |= 512), isHD && (modsBitmask |= Mod.Hidden), isFL && (modsBitmask |= Mod.Flashlight), isNF && (modsBitmask |= Mod.NoFail), isSD && (modsBitmask |= Mod.SuddenDeath), isPF && (modsBitmask |= Mod.Perfect), isFadeIn && (modsBitmask |= 1 << 20), isMirror && (modsBitmask |= 1 << 30)) : modsBitmask = replay.mods, {
      ar,
      cs,
      od,
      hp,
      preemptMs: preempt,
      fadeInMs: fadeIn,
      circleRadiusPx: circleRadius,
      hitWindow300,
      hitWindow100,
      hitWindow50,
      hitWindow300U,
      hitWindow100U,
      hitWindow50U,
      taikoHitWindowGreat,
      taikoHitWindowOk,
      taikoHitWindowMiss,
      taikoHitWindowGreatU,
      taikoHitWindowOkU,
      taikoHitWindowMissU,
      maniaHitWindowPerfect,
      maniaHitWindowGreat,
      maniaHitWindowGood,
      maniaHitWindowOk,
      maniaHitWindowMeh,
      maniaHitWindowMiss,
      speed,
      mods: modsBitmask,
      isHR,
      isEZ,
      isDT,
      isHT,
      isNC,
      isHD,
      isFL,
      isNF,
      isSD,
      isPF,
      isAC,
      isMirror,
      isFadeIn,
      isCover,
      coverCoverage,
      coverAlong,
      flipX,
      flipY,
      isLazer,
      isCL,
      lzNoSliderAcc,
      lzLegacyNotelock,
      lzLegacySound,
      lzLegacyHP
    };
  }

  // replayviewer-reference/src/utils/sliderDuration.ts
  var _durationCache = /* @__PURE__ */ new WeakMap();
  function slideDurationMs(beatmap, slider) {
    let cached = _durationCache.get(slider);
    if (cached !== void 0) return cached;
    let baseBeatLength = 500, svMultiplier = 1;
    for (let tp of beatmap.timingPoints) {
      if (tp.time > slider.time) break;
      tp.inherited ? svMultiplier = Math.max(0.1, Math.min(10, -100 / tp.beatLength)) : (baseBeatLength = tp.beatLength, svMultiplier = 1);
    }
    let velocity = 100 * beatmap.sliderMultiplier * svMultiplier / baseBeatLength, duration = velocity > 0 ? slider.length / velocity : 1e3;
    return _durationCache.set(slider, duration), duration;
  }

  // replayviewer-reference/src/player/Player.ts
  var Player = class {
    constructor(durationMs) {
      this._currentTimeMs = 0;
      this._playing = !1;
      this._lastClockMs = 0;
      this._clockFn = () => performance.now();
      this.durationMs = durationMs;
    }
    /** Replace the time source. `fn` must return monotonically increasing ms; pass null to restore `performance.now()`. */
    setClockFn(fn) {
      this._clockFn = fn ?? (() => performance.now());
    }
    /** Current presentation time in ms, clamped to `[0, durationMs]`. */
    get currentTimeMs() {
      if (!this._playing) return this._currentTimeMs;
      let elapsed = this._clockFn() - this._lastClockMs;
      return Math.min(this._currentTimeMs + elapsed, this.durationMs);
    }
    get isPlaying() {
      return this._playing;
    }
    /** Start advancing the clock; restarts from 0 if playback had reached the end. */
    play() {
      this._playing || (this._currentTimeMs >= this.durationMs && (this._currentTimeMs = 0), this._lastClockMs = this._clockFn(), this._playing = !0);
    }
    pause() {
      this._playing && (this._currentTimeMs = this.currentTimeMs, this._playing = !1);
    }
    /** Jump to `ms` (clamped to `[0, durationMs]`) without changing the play/pause state. */
    seek(ms) {
      let clamped = Math.max(0, Math.min(ms, this.durationMs));
      this._currentTimeMs = clamped, this._playing && (this._lastClockMs = this._clockFn());
    }
  };

  // replayviewer-build-tools/node_modules/@soundtouchjs/core/.dist/AbstractSamplePipe.js
  var AbstractSamplePipe = class {
    /**
     * Input buffer for audio samples.
     */
    _inputBuffer;
    /**
     * Output buffer for processed audio samples.
     */
    _outputBuffer;
    /**
     * Constructs an AbstractSamplePipe.
     * @param options Constructor options.
     *
     * @remarks
     * When `createBuffers` is true, both factories are required so subclasses can
     * control exact buffer implementations without unsafe casting.
     */
    constructor({ createBuffers = !1, inputBufferFactory, outputBufferFactory } = {}) {
      if (createBuffers) {
        if (!inputBufferFactory || !outputBufferFactory)
          throw new Error("buffer factories are required when createBuffers is true");
        this._inputBuffer = inputBufferFactory(), this._outputBuffer = outputBufferFactory();
      } else
        this._inputBuffer = null, this._outputBuffer = null;
    }
    /**
     * Gets the input buffer.
     * @returns The current input buffer instance, or null if not set.
     */
    get inputBuffer() {
      return this._inputBuffer;
    }
    /**
     * Sets the input buffer.
     * @param inputBuffer The new input buffer instance, or null to unset.
     */
    set inputBuffer(inputBuffer) {
      this._inputBuffer = inputBuffer;
    }
    /**
     * Gets the output buffer.
     * @returns The current output buffer instance, or null if not set.
     */
    get outputBuffer() {
      return this._outputBuffer;
    }
    /**
     * Sets the output buffer.
     * @param outputBuffer The new output buffer instance, or null to unset.
     */
    set outputBuffer(outputBuffer) {
      this._outputBuffer = outputBuffer;
    }
    /**
     * Clears both input and output buffers.
     *
     * @remarks
     * Resets the state of both input and output buffers, if present, by calling their `clear()` methods.
     */
    clear() {
      this._inputBuffer?.clear(), this._outputBuffer?.clear();
    }
  };

  // replayviewer-build-tools/node_modules/@soundtouchjs/core/.dist/FifoSampleBuffer.js
  var FifoSampleBuffer = class {
    /**
     * Backing ArrayBuffer for sample storage.
     * @remarks
     * Underlying memory for the buffer, which may be resized as needed.
     */
    _buffer;
    /**
     * Float32Array view of the buffer.
     * @remarks
     * Provides direct access to the sample data for reading and writing.
     */
    _vector;
    /**
     * Current read position (frame index).
     * @remarks
     * Indicates the logical start of readable data within the buffer.
     */
    _position;
    /**
     * Number of frames currently stored.
     * @remarks
     * Represents the number of complete stereo frames available for reading.
     */
    _frameCount;
    /**
     * Creates a new FifoSampleBuffer.
     * @param maxFrames Maximum number of frames for buffer allocation.
     */
    constructor(maxFrames = 131072) {
      this._buffer = new ArrayBuffer(0, {
        maxByteLength: maxFrames * 8
      }), this._vector = new Float32Array(this._buffer), this._position = 0, this._frameCount = 0;
    }
    /**
     * Returns the Float32Array view of the buffer.
     * @returns The Float32Array containing the sample data.
     */
    get vector() {
      return this._vector;
    }
    /**
     * Returns the current read position (frame index).
     * @returns The current frame index for reading.
     */
    get position() {
      return this._position;
    }
    /**
     * Returns the start sample index for reading.
     * @returns The sample index corresponding to the start of readable data.
     */
    get startIndex() {
      return this._position * 2;
    }
    /**
     * Returns the number of frames currently stored.
     * @returns The number of complete frames available for reading.
     */
    get frameCount() {
      return this._frameCount;
    }
    /**
     * Returns the end sample index for reading.
     * @returns The sample index corresponding to the end of readable data.
     */
    get endIndex() {
      return (this._position + this._frameCount) * 2;
    }
    /**
     * Clears the buffer and resets position and frame count.
     * @remarks
     * Fills the buffer with zeros and resets all internal state.
     */
    clear() {
      this._vector.fill(0), this._position = 0, this._frameCount = 0;
    }
    /**
     * Adds empty frames to the buffer.
     * @param numFrames Number of frames to add.
     */
    put(numFrames) {
      this._frameCount += numFrames;
    }
    /**
     * Adds samples to the buffer from a Float32Array.
     * @param samples Source samples (interleaved stereo).
     * @param position Start frame index in source.
     * @param numFrames Number of frames to copy (default: all available).
     * @remarks
     * Automatically grows the buffer if needed. Only complete frames are appended.
     */
    putSamples(samples, position = 0, numFrames = 0) {
      let sourceOffset = position * 2;
      (!(numFrames >= 0) || numFrames === 0) && (numFrames = (samples.length - sourceOffset) / 2);
      let numSamples = numFrames * 2;
      this.ensureCapacity(numFrames + this._frameCount);
      let destOffset = this.endIndex;
      this._vector.set(samples.subarray(sourceOffset, sourceOffset + numSamples), destOffset), this._frameCount += numFrames;
    }
    /**
     * Adds samples from another FifoSampleBuffer.
     * @param buffer Source buffer.
     * @param position Start frame index in source buffer.
     * @param numFrames Number of frames to copy (default: all available).
     */
    putBuffer(buffer, position = 0, numFrames = 0) {
      (!(numFrames >= 0) || numFrames === 0) && (numFrames = buffer.frameCount - position), this.putSamples(buffer.vector, buffer.position + position, numFrames);
    }
    /**
     * Advances the read position and reduces frame count.
     * @param numFrames Number of frames to receive (default: all available).
     * @remarks
     * Consumed frames are no longer available for reading.
     */
    receive(numFrames) {
      (numFrames === void 0 || !(numFrames >= 0) || numFrames > this._frameCount) && (numFrames = this._frameCount), this._frameCount -= numFrames, this._position += numFrames;
    }
    /**
     * Copies and receives samples into an output array.
     * @param output Destination Float32Array.
     * @param numFrames Number of frames to copy and receive.
     * @remarks
     * Advances the read position after copying.
     */
    receiveSamples(output, numFrames = 0) {
      let numSamples = numFrames * 2, sourceOffset = this.startIndex;
      output.set(this._vector.subarray(sourceOffset, sourceOffset + numSamples)), this.receive(numFrames);
    }
    /**
     * Extracts samples into an output array without advancing position.
     * @param output Destination Float32Array.
     * @param position Start frame index in buffer.
     * @param numFrames Number of frames to extract.
     */
    extract(output, position = 0, numFrames = 0) {
      let sourceOffset = this.startIndex + position * 2, numSamples = numFrames * 2;
      output.set(this._vector.subarray(sourceOffset, sourceOffset + numSamples));
    }
    /**
     * Ensures the buffer has capacity for at least numFrames.
     * @param numFrames Minimum number of frames required.
     * @remarks
     * Grows the buffer if needed, preserving all readable frames in order.
     */
    ensureCapacity(numFrames = 0) {
      let minLength = Math.floor(numFrames * 2);
      if (this._vector.length < minLength) {
        let newByteLength = minLength * 4;
        if (newByteLength <= this._buffer.maxByteLength)
          this.rewind(), this._buffer.resize(newByteLength), this._vector = new Float32Array(this._buffer);
        else {
          let newMaxBytes = newByteLength * 2, newBuffer = new ArrayBuffer(newByteLength, {
            maxByteLength: newMaxBytes
          }), newVector = new Float32Array(newBuffer);
          newVector.set(this._vector.subarray(this.startIndex, this.endIndex)), this._buffer = newBuffer, this._vector = newVector, this._position = 0;
        }
      } else
        this.rewind();
    }
    /**
     * Ensures buffer has capacity for additional frames.
     * @param numFrames Number of additional frames required.
     */
    ensureAdditionalCapacity(numFrames = 0) {
      this.ensureCapacity(this._frameCount + numFrames);
    }
    /**
     * Moves all unread samples to the start of the buffer.
     * @remarks
     * Compacts the buffer so that all unread samples are at the beginning, freeing space for new data.
     */
    rewind() {
      this._position > 0 && (this._vector.set(this._vector.subarray(this.startIndex, this.endIndex)), this._position = 0);
    }
  };

  // replayviewer-build-tools/node_modules/@soundtouchjs/core/.dist/Stretch.js
  var FifoStretchBufferAdapter = class {
    buffer;
    fallbackBuffer;
    fallbackScratch;
    constructor() {
      this.buffer = null, this.fallbackBuffer = new FifoSampleBuffer(), this.fallbackScratch = new Float32Array(0);
    }
    /**
     * @param buffer Source buffer to expose through FIFO-style reads.
     */
    setBuffer(buffer) {
      if (buffer instanceof FifoSampleBuffer) {
        this.buffer = buffer;
        return;
      }
      let frameCount = buffer.frameCount;
      if (frameCount > 0) {
        let sampleCount = frameCount * 2;
        this.fallbackScratch.length < sampleCount && (this.fallbackScratch = new Float32Array(sampleCount)), buffer.extract(this.fallbackScratch, 0, frameCount), this.fallbackBuffer.clear(), this.fallbackBuffer.putSamples(this.fallbackScratch, 0, frameCount), buffer.receive(frameCount);
      } else
        this.fallbackBuffer.clear();
      this.buffer = this.fallbackBuffer;
    }
    /**
     * Returns the currently bound FIFO buffer.
     * @throws Error when `setBuffer` has not been called yet.
     */
    getBoundBuffer() {
      if (this.buffer === null)
        throw new Error("buffer is not set");
      return this.buffer;
    }
    get frameCount() {
      return this.getBoundBuffer().frameCount;
    }
    get startIndex() {
      return this.getBoundBuffer().startIndex;
    }
    readSample(sampleIndex) {
      let boundBuffer = this.getBoundBuffer(), start = boundBuffer.startIndex, end = start + boundBuffer.frameCount * 2;
      return sampleIndex < start || sampleIndex >= end ? 0 : boundBuffer.vector[sampleIndex];
    }
    readSubarray(start, end) {
      return this.getBoundBuffer().vector.subarray(start, end);
    }
    receive(numFrames) {
      this.getBoundBuffer().receive(numFrames);
    }
    receiveSamples(output, numFrames) {
      this.getBoundBuffer().receiveSamples(output, numFrames);
    }
  }, GenericStretchWriteBufferAdapter = class {
    buffer;
    constructor() {
      this.buffer = null;
    }
    setOutputBuffer(buffer) {
      this.buffer = buffer;
    }
    /**
     * Returns the currently bound output buffer.
     * @throws Error when `setOutputBuffer` has not been called.
     */
    getBoundBuffer() {
      if (this.buffer === null)
        throw new Error("output buffer is not set");
      return this.buffer;
    }
    appendSamples(samples, numFrames) {
      this.getBoundBuffer().putSamples(samples, 0, numFrames);
    }
    putFrom(source, position, numFrames) {
      let sourceStart = source.startIndex + position * 2, sourceEnd = sourceStart + numFrames * 2, chunk = source.readSubarray(sourceStart, sourceEnd);
      this.getBoundBuffer().putSamples(chunk, 0, numFrames);
    }
  };
  var createFifoStretchInputBufferAdapter = () => new FifoStretchBufferAdapter();
  var USE_AUTO_SEQUENCE_LEN = 0, DEFAULT_SEQUENCE_MS = USE_AUTO_SEQUENCE_LEN, USE_AUTO_SEEKWINDOW_LEN = 0, DEFAULT_SEEKWINDOW_MS = USE_AUTO_SEEKWINDOW_LEN, DEFAULT_OVERLAP_MS = 8, AUTOSEQ_TEMPO_LOW = 0.25, AUTOSEQ_TEMPO_TOP = 4, AUTOSEQ_AT_MIN = 125, AUTOSEQ_AT_MAX = 50, AUTOSEQ_K = (AUTOSEQ_AT_MAX - AUTOSEQ_AT_MIN) / (AUTOSEQ_TEMPO_TOP - AUTOSEQ_TEMPO_LOW), AUTOSEQ_C = AUTOSEQ_AT_MIN - AUTOSEQ_K * AUTOSEQ_TEMPO_LOW, AUTOSEEK_AT_MIN = 25, AUTOSEEK_AT_MAX = 15, AUTOSEEK_K = (AUTOSEEK_AT_MAX - AUTOSEEK_AT_MIN) / (AUTOSEQ_TEMPO_TOP - AUTOSEQ_TEMPO_LOW), AUTOSEEK_C = AUTOSEEK_AT_MIN - AUTOSEEK_K * AUTOSEQ_TEMPO_LOW, NORMALIZED_CORRELATION_EPSILON = 1e-12, QUICK_SEEK_FALLBACK_THRESHOLD = 256, QUICK_SEEK_MIN_VALID_CANDIDATES = 8, Stretch = class _Stretch extends AbstractSamplePipe {
    inputBufferAdapterFactory;
    sampleBufferFactory;
    inputBufferAdapter;
    outputBufferAdapter;
    overlapScratch;
    _quickSeek;
    midBufferDirty;
    midBuffer;
    refMidBuffer;
    refMidBufferEnergy;
    overlapLength;
    autoSeqSetting;
    autoSeekSetting;
    _tempo;
    sampleRate;
    _overlapMs;
    sequenceMs;
    seekWindowMs;
    seekWindowLength;
    seekLength;
    nominalSkip;
    skipFract;
    sampleReq;
    /**
     * Creates a Stretch instance.
     * @param options Constructor options.
     */
    constructor({ sampleRate = 44100, createBuffers = !1, inputBufferAdapterFactory = createFifoStretchInputBufferAdapter, sampleBufferFactory = () => new FifoSampleBuffer() } = {}) {
      super({
        createBuffers,
        inputBufferFactory: sampleBufferFactory,
        outputBufferFactory: sampleBufferFactory
      }), this.inputBufferAdapterFactory = inputBufferAdapterFactory, this.sampleBufferFactory = sampleBufferFactory, this.inputBufferAdapter = inputBufferAdapterFactory(), this.outputBufferAdapter = new GenericStretchWriteBufferAdapter(), this.overlapScratch = new Float32Array(0), this._quickSeek = !0, this.midBufferDirty = !0, this.midBuffer = null, this.refMidBufferEnergy = 0, this.overlapLength = 0, this.autoSeqSetting = !0, this.autoSeekSetting = !0, this._tempo = 1, this.setParameters(sampleRate, DEFAULT_SEQUENCE_MS, DEFAULT_SEEKWINDOW_MS, DEFAULT_OVERLAP_MS);
    }
    clear() {
      super.clear(), this.clearMidBuffer();
    }
    clearMidBuffer() {
      this.midBufferDirty = !0, this.midBuffer && this.midBuffer.fill(0), this.refMidBuffer && this.refMidBuffer.fill(0), this.skipFract = 0;
    }
    setParameters(sampleRate, sequenceMs, seekWindowMs, overlapMs) {
      sampleRate > 0 && (this.sampleRate = sampleRate), overlapMs > 0 && (this._overlapMs = overlapMs), sequenceMs > 0 ? (this.sequenceMs = sequenceMs, this.autoSeqSetting = !1) : this.autoSeqSetting = !0, seekWindowMs > 0 ? (this.seekWindowMs = seekWindowMs, this.autoSeekSetting = !1) : this.autoSeekSetting = !0, this.calculateSequenceParameters(), this.calculateOverlapLength(this._overlapMs), this.updateTempoDerivedState();
    }
    set tempo(newTempo) {
      this._tempo = newTempo, this.updateTempoDerivedState();
    }
    get tempo() {
      return this._tempo;
    }
    get inputChunkSize() {
      return this.sampleReq;
    }
    get outputChunkSize() {
      return this.overlapLength + Math.max(0, this.seekWindowLength - 2 * this.overlapLength);
    }
    calculateOverlapLength(overlapInMsec = 0) {
      let newOvl = this.sampleRate * overlapInMsec / 1e3;
      if (newOvl = newOvl < 16 ? 16 : newOvl, newOvl -= newOvl % 8, newOvl === this.overlapLength && this.midBuffer !== null)
        return;
      this.overlapLength = newOvl;
      let needed = this.overlapLength * 2;
      (!this.refMidBuffer || this.refMidBuffer.length < needed) && (this.refMidBuffer = new Float32Array(needed)), (!this.midBuffer || this.midBuffer.length < needed) && (this.midBuffer = new Float32Array(needed));
    }
    checkLimits(x2, mi, ma) {
      return x2 < mi ? mi : x2 > ma ? ma : x2;
    }
    calculateSequenceParameters() {
      if (this.autoSeqSetting) {
        let seq = AUTOSEQ_C + AUTOSEQ_K * this._tempo;
        seq = this.checkLimits(seq, AUTOSEQ_AT_MAX, AUTOSEQ_AT_MIN), this.sequenceMs = Math.floor(seq + 0.5);
      }
      if (this.autoSeekSetting) {
        let seek = AUTOSEEK_C + AUTOSEEK_K * this._tempo;
        seek = this.checkLimits(seek, AUTOSEEK_AT_MAX, AUTOSEEK_AT_MIN), this.seekWindowMs = Math.floor(seek + 0.5);
      }
      this.seekWindowLength = Math.floor(this.sampleRate * this.sequenceMs / 1e3), this.seekLength = Math.floor(this.sampleRate * this.seekWindowMs / 1e3), this.normalizeWindowInvariants();
    }
    normalizeWindowInvariants() {
      this.seekLength = Math.max(1, this.seekLength), this.seekWindowLength = Math.max(this.seekWindowLength, this.overlapLength);
    }
    updateTempoDerivedState() {
      this.calculateSequenceParameters(), this.nominalSkip = this._tempo * (this.seekWindowLength - this.overlapLength), this.skipFract = 0;
      let intskip = Math.floor(this.nominalSkip + 0.5);
      this.sampleReq = Math.max(intskip + this.overlapLength, this.seekWindowLength) + this.seekLength;
    }
    /**
     * Whether the fast multi-pass seek algorithm is active.
     * @returns `true` if quick seek is enabled (default); `false` for exhaustive search.
     */
    get quickSeek() {
      return this._quickSeek;
    }
    set quickSeek(enable) {
      this._quickSeek = enable;
    }
    /**
     * Current overlap crossfade length in milliseconds.
     * @returns The overlap period used at the current sample rate.
     */
    get overlapMs() {
      return this._overlapMs;
    }
    /**
     * Sets the overlap crossfade length and recalculates derived parameters.
     * @param ms Overlap period in milliseconds (must be > 0).
     */
    set overlapMs(ms) {
      ms > 0 && (this._overlapMs = ms, this.calculateOverlapLength(this._overlapMs), this.calculateSequenceParameters(), this.updateTempoDerivedState());
    }
    /**
     * Applies a partial set of WSOLA timing parameters.
     *
     * @remarks
     * Only the provided fields are updated; omitted fields remain unchanged.
     * Pass `sequenceMs: 0` or `seekWindowMs: 0` to switch that dimension back to auto-calculation.
     *
     * @param params Partial set of WSOLA timing parameters to apply.
     *
     * @example
     * stretch.setStretchParameters({ overlapMs: 12, quickSeek: false });
     */
    setStretchParameters(params) {
      params.quickSeek !== void 0 && (this._quickSeek = params.quickSeek);
      let needsRecalc = !1;
      params.sequenceMs !== void 0 && (params.sequenceMs > 0 ? (this.sequenceMs = params.sequenceMs, this.autoSeqSetting = !1) : this.autoSeqSetting = !0, needsRecalc = !0), params.seekWindowMs !== void 0 && (params.seekWindowMs > 0 ? (this.seekWindowMs = params.seekWindowMs, this.autoSeekSetting = !1) : this.autoSeekSetting = !0, needsRecalc = !0), params.overlapMs !== void 0 && params.overlapMs > 0 && (this._overlapMs = params.overlapMs, this.calculateOverlapLength(this._overlapMs), needsRecalc = !0), needsRecalc && (this.calculateSequenceParameters(), this.updateTempoDerivedState());
    }
    clone() {
      let result = new _Stretch({
        createBuffers: !1,
        inputBufferAdapterFactory: this.inputBufferAdapterFactory,
        sampleBufferFactory: this.sampleBufferFactory
      });
      return result.tempo = this._tempo, result.setParameters(this.sampleRate, this.sequenceMs, this.seekWindowMs, this._overlapMs), result;
    }
    seekBestOverlapPosition(inputBuffer) {
      let resolvedInputBuffer = inputBuffer ?? this.getInputBufferAdapter();
      return !this._quickSeek || this.seekLength <= QUICK_SEEK_FALLBACK_THRESHOLD ? this.seekBestOverlapPositionStereo(resolvedInputBuffer) : this.seekBestOverlapPositionStereoQuick(resolvedInputBuffer);
    }
    seekBestOverlapPositionStereo(inputBuffer) {
      let bestOffset, bestCorrelation, correlation;
      this.preCalculateCorrelationReferenceStereo(), bestOffset = 0, bestCorrelation = -1 / 0;
      for (let i2 = 0; i2 < this.seekLength; i2++)
        correlation = this.calculateCrossCorrelationStereo(2 * i2, this.refMidBuffer, inputBuffer), correlation > bestCorrelation && (bestCorrelation = correlation, bestOffset = i2);
      return bestOffset;
    }
    seekBestOverlapPositionStereoQuick(inputBuffer) {
      let bestOffset, bestCorrelation, correlation, correlationOffset, tempOffset, evaluatedCandidates;
      this.preCalculateCorrelationReferenceStereo(), bestCorrelation = this.calculateCrossCorrelationStereo(0, this.refMidBuffer, inputBuffer), evaluatedCandidates = 1, bestOffset = 0, correlationOffset = 0;
      for (let scanCount = 0; scanCount < 4; scanCount++) {
        let previousTempOffset = Number.MIN_SAFE_INTEGER, scanOffsets = this.getQuickScanOffsets(scanCount);
        for (let scanOffset of scanOffsets)
          tempOffset = correlationOffset + scanOffset, tempOffset !== previousTempOffset && (previousTempOffset = tempOffset, !(tempOffset < 0) && (tempOffset >= this.seekLength || (correlation = this.calculateCrossCorrelationStereo(2 * tempOffset, this.refMidBuffer, inputBuffer), evaluatedCandidates++, correlation > bestCorrelation && (bestCorrelation = correlation, bestOffset = tempOffset))));
        correlationOffset = bestOffset;
      }
      return evaluatedCandidates < QUICK_SEEK_MIN_VALID_CANDIDATES ? this.seekBestOverlapPositionStereo(inputBuffer) : bestOffset;
    }
    getQuickScanOffsets(stage) {
      let maxOffset = Math.max(1, this.seekLength - 1);
      return stage === 0 ? this.generateFractionalScanOffsets(maxOffset, 2, 1, 14, 24) : stage === 1 ? this.generateSymmetricScanOffsets(maxOffset, 0.2) : stage === 2 ? this.generateSymmetricScanOffsets(maxOffset, 0.06) : this.generateSymmetricScanOffsets(maxOffset, 0.015);
    }
    generateFractionalScanOffsets(maxOffset, startNumerator, stepNumerator, denominator, steps) {
      let offsets = [], seen = /* @__PURE__ */ new Set(), safeDenominator = Math.max(1, denominator), safeSteps = Math.max(1, steps);
      for (let i2 = 0; i2 < safeSteps; i2++) {
        let numerator = startNumerator + i2 * stepNumerator, value = Math.round(maxOffset * numerator / safeDenominator);
        value <= 0 || value >= this.seekLength || seen.has(value) || (seen.add(value), offsets.push(value));
      }
      return offsets;
    }
    generateSymmetricScanOffsets(maxOffset, spanRatio) {
      let span = Math.max(1, Math.round(maxOffset * spanRatio)), scales = [1, 0.75, 0.5, 0.25], negative = [], positive = [], seen = /* @__PURE__ */ new Set();
      for (let scale of scales) {
        let magnitude = Math.max(1, Math.round(span * scale)), neg = -magnitude, pos = magnitude;
        seen.has(neg) || (seen.add(neg), negative.push(neg)), seen.has(pos) || (seen.add(pos), positive.push(pos));
      }
      return negative.concat(positive);
    }
    preCalculateCorrelationReferenceStereo() {
      let energy = 0;
      for (let i2 = 0; i2 < this.overlapLength; i2++) {
        let temp = i2 * (this.overlapLength - i2), ctx = i2 * 2, left = this.midBuffer[ctx] * temp, right = this.midBuffer[ctx + 1] * temp;
        this.refMidBuffer[ctx] = left, this.refMidBuffer[ctx + 1] = right, energy += left * left + right * right;
      }
      this.refMidBufferEnergy = energy;
    }
    calculateCrossCorrelationStereo(mixingPos, compare, inputBuffer) {
      mixingPos += inputBuffer.startIndex;
      let dot = 0, sourceEnergy = 0, calcLength = 2 * this.overlapLength, source = inputBuffer.readSubarray(mixingPos, mixingPos + calcLength);
      for (let i2 = 0; i2 < calcLength; i2 += 2) {
        let sourceLeft = i2 < source.length ? source[i2] : 0, sourceRight = i2 + 1 < source.length ? source[i2 + 1] : 0, compareLeft = compare[i2], compareRight = compare[i2 + 1];
        dot += sourceLeft * compareLeft + sourceRight * compareRight, sourceEnergy += sourceLeft * sourceLeft + sourceRight * sourceRight;
      }
      return sourceEnergy <= NORMALIZED_CORRELATION_EPSILON || this.refMidBufferEnergy <= NORMALIZED_CORRELATION_EPSILON ? -1 : dot / Math.sqrt(sourceEnergy * this.refMidBufferEnergy);
    }
    overlapStereo(inputPosition, inputBuffer, outputBuffer) {
      inputPosition += inputBuffer.startIndex;
      let overlapSamples = this.overlapLength * 2;
      this.overlapScratch.length < overlapSamples && (this.overlapScratch = new Float32Array(overlapSamples));
      let output = this.overlapScratch, input = inputBuffer.readSubarray(inputPosition, inputPosition + overlapSamples), frameScale = 1 / this.overlapLength;
      for (let i2 = 0; i2 < this.overlapLength; i2++) {
        let tempFrame = (this.overlapLength - i2) * frameScale, fi = i2 * frameScale, ctx = 2 * i2, inputLeft = ctx < input.length ? input[ctx] : 0, inputRight = ctx + 1 < input.length ? input[ctx + 1] : 0;
        output[ctx] = inputLeft * fi + this.midBuffer[ctx] * tempFrame, output[ctx + 1] = inputRight * fi + this.midBuffer[ctx + 1] * tempFrame;
      }
      outputBuffer.appendSamples(output, this.overlapLength);
    }
    process() {
      let inputBuffer = this.getInputBufferAdapter(), outputBuffer = this.getOutputBufferAdapter();
      if (this.bootstrapMidBuffer(inputBuffer))
        for (; inputBuffer.frameCount >= this.sampleReq; )
          this.processOneWindow(inputBuffer, outputBuffer);
    }
    bootstrapMidBuffer(inputBuffer) {
      if (!this.midBufferDirty)
        return !0;
      if (inputBuffer.frameCount < this.overlapLength)
        return !1;
      let needed = this.overlapLength * 2;
      return (!this.midBuffer || this.midBuffer.length < needed) && (this.midBuffer = new Float32Array(needed)), inputBuffer.receiveSamples(this.midBuffer, this.overlapLength), this.midBufferDirty = !1, !0;
    }
    processOneWindow(inputBuffer, outputBuffer) {
      let offset = this.seekBestOverlapPosition(inputBuffer);
      this.overlapStereo(2 * Math.floor(offset), inputBuffer, outputBuffer);
      let middleFrames = this.seekWindowLength - 2 * this.overlapLength;
      middleFrames > 0 && outputBuffer.putFrom(inputBuffer, offset + this.overlapLength, middleFrames), this.captureOverlapHistory(offset, inputBuffer), this.advanceInputByNominalSkip(inputBuffer);
    }
    captureOverlapHistory(offset, inputBuffer) {
      let start = inputBuffer.startIndex + 2 * (offset + this.seekWindowLength - this.overlapLength);
      this.midBuffer.set(inputBuffer.readSubarray(start, start + 2 * this.overlapLength));
    }
    advanceInputByNominalSkip(inputBuffer) {
      this.skipFract += this.nominalSkip;
      let overlapSkip = Math.floor(this.skipFract);
      this.skipFract -= overlapSkip, inputBuffer.receive(overlapSkip);
    }
    getInputBufferAdapter() {
      if (this._inputBuffer === null)
        throw new Error("inputBuffer is not set");
      return this.inputBufferAdapter.setBuffer(this._inputBuffer), this.inputBufferAdapter;
    }
    getOutputBufferAdapter() {
      if (this._outputBuffer === null)
        throw new Error("outputBuffer is not set");
      return this.outputBufferAdapter.setOutputBuffer(this._outputBuffer), this.outputBufferAdapter;
    }
  };

  // replayviewer-reference/src/player/TimeStretch.ts
  function timeStretchChannels(L, R, sampleRate, tempo) {
    if (!Number.isFinite(tempo) || tempo <= 0) throw new RangeError("Tempo must be positive and finite.");
    let reader = stretchReader(L, R, sampleRate, tempo), frames = Math.max(1, Math.round(L.length / tempo)), left = new Float32Array(frames), right = new Float32Array(frames);
    return reader(left, right), { L: left, R: right };
  }
  function stretchReader(L, R, sampleRate, tempo, start = 0) {
    let stretch = new Stretch({ createBuffers: !0 });
    stretch.setParameters(sampleRate, 0, 0, 0), stretch.tempo = tempo;
    let input = stretch.inputBuffer, output = stretch.outputBuffer, scratch = new Float32Array(8192 * 2), pos = start;
    return (left, right) => {
      let written = 0;
      for (; written < left.length; ) {
        if (!output.frameCount) {
          for (let i2 = 0; i2 < scratch.length / 2; i2++, pos++)
            scratch[i2 * 2] = L[pos] ?? 0, scratch[i2 * 2 + 1] = R[pos] ?? 0;
          input.putSamples(scratch, 0, scratch.length / 2), stretch.process();
          continue;
        }
        let n = Math.min(left.length - written, output.frameCount, scratch.length / 2);
        output.extract(scratch, 0, n), output.receive(n);
        for (let i2 = 0; i2 < n; i2++, written++)
          left[written] = scratch[i2 * 2], right[written] = scratch[i2 * 2 + 1];
      }
    };
  }
  function timeStretch(input, tempo, ctx) {
    if (tempo === 1) return input;
    let L = input.getChannelData(0), R = input.numberOfChannels > 1 ? input.getChannelData(1) : L, out = timeStretchChannels(L, R, input.sampleRate, tempo), buf = ctx.createBuffer(2, out.L.length, input.sampleRate);
    return buf.getChannelData(0).set(out.L), buf.getChannelData(1).set(out.R), buf;
  }

  // replayviewer-reference/src/player/workers.ts
  var configuredManifest = {};
  function manifest() {
    return typeof window > "u" ? null : window.__WORKER_JS__ ?? null;
  }
  function workerUrl(name) {
    let file = configuredManifest[name] ?? manifest()?.[name];
    return typeof file == "string" && file.length > 0 ? file : null;
  }
  function spawnWorker(name) {
    let url = workerUrl(name);
    if (url === null || typeof Worker != "function") return null;
    try {
      return new Worker(url, { type: "module" });
    } catch {
      return null;
    }
  }

  // replayviewer-reference/src/player/stretchClient.ts
  async function stretchAudioBuffer(input, tempo, ctx) {
    if (tempo === 1) return input;
    let worker = spawnWorker("stretch");
    if (worker === null) return timeStretch(input, tempo, ctx);
    let L = input.getChannelData(0), R = input.numberOfChannels > 1 ? input.getChannelData(1) : L;
    try {
      let out = await new Promise((resolve, reject) => {
        worker.onmessage = (e) => {
          let d = e.data;
          d.L instanceof Float32Array && d.R instanceof Float32Array ? resolve({ L: d.L, R: d.R }) : reject(new Error(d.error ?? "stretch worker returned no data"));
        }, worker.onerror = (e) => reject(new Error(e.message || "stretch worker error")), worker.postMessage({ L, R, sampleRate: input.sampleRate, tempo });
      }), buf = ctx.createBuffer(2, out.L.length, input.sampleRate);
      return buf.getChannelData(0).set(out.L), buf.getChannelData(1).set(out.R), buf;
    } catch {
      return timeStretch(input, tempo, ctx);
    } finally {
      worker.terminate();
    }
  }

  // replayviewer-reference/src/player/hitsoundSchedule.ts
  var AUDIO_EXTS = [".wav", ".mp3", ".ogg"], COMBO_BREAK_MIN = 20;
  function scheduleComboBreaks(sounds, comboFrames, oldOffsetMs, fromBeatmapMs) {
    let prev = 0;
    for (let f of comboFrames)
      f.combo === 0 && prev > COMBO_BREAK_MIN && f.time >= fromBeatmapMs - 10 && sounds.push({ beatmapMs: f.time + oldOffsetMs, type: "combobreak", sampleSet: 0, sampleIndex: 0, customFile: "" }), prev = f.combo;
  }
  var SET_NAMES = { 1: "normal", 2: "soft", 3: "drum" }, STORYBOARD_LATE_START_MS = 100, MINIMUM_SAMPLE_VOLUME = 5;
  function computeHitsoundSchedule(input) {
    let sounds = [], { mode, beatmap, hitResults, maniaSamples, taikoGhostTaps, oldOffsetMs, fromBeatmapMs, comboFrames } = input;
    return mode === 1 ? scheduleTaiko(sounds, beatmap, hitResults, taikoGhostTaps, oldOffsetMs, fromBeatmapMs) : mode === 3 ? scheduleMania(sounds, beatmap, hitResults, maniaSamples, oldOffsetMs, fromBeatmapMs) : mode === 2 ? scheduleCatch(sounds, beatmap, hitResults, oldOffsetMs, fromBeatmapMs) : scheduleStd(sounds, beatmap, hitResults, oldOffsetMs, fromBeatmapMs), scheduleComboBreaks(sounds, comboFrames, oldOffsetMs, fromBeatmapMs), input.storyboardSamples != null && scheduleStoryboardSamples(sounds, input.storyboardSamples, fromBeatmapMs), sounds.sort((a, b) => a.beatmapMs - b.beatmapMs), sounds;
  }
  function scheduleStoryboardSamples(sounds, samples, fromBeatmapMs) {
    for (let s of samples) {
      if (s.timeMs < fromBeatmapMs - STORYBOARD_LATE_START_MS) continue;
      let volume = Math.max(0, Math.min(100, s.volume)) / 100;
      volume !== 0 && sounds.push({ beatmapMs: s.timeMs, type: "storyboard", sampleSet: 0, sampleIndex: 0, customFile: s.path, volume });
    }
  }
  function scheduleStd(sounds, beatmap, hitResults, oldOffsetMs, fromBeatmapMs) {
    for (let result of hitResults) {
      if (result.isSliderSub || result.comboBreak || result.time < fromBeatmapMs - 10) continue;
      let beatmapMs = result.time + oldOffsetMs, obj = beatmap.hitObjects[result.objectIndex], tp = activeTimingPoint(beatmap, result.time), bitmask = obj?.type === "slider" ? obj.edgeSounds[0] ?? obj.hitSound : obj?.hitSound ?? result.hitSound, hs = obj?.hitSample ?? { normalSet: 0, additionSet: 0, index: 0, volume: 0, filename: "" }, normalSet = hs.normalSet || tp.sampleSet || 1, additionSet = hs.additionSet || normalSet, sampleIndex = hs.index || tp.sampleIndex || 0, customFile = hs.filename, volume = sampleGain(hs.volume, tp.volume);
      sounds.push({ beatmapMs, type: "normal", sampleSet: normalSet, sampleIndex, customFile, volume }), pushAdditions(sounds, beatmapMs, bitmask, additionSet, sampleIndex, volume);
    }
    for (let obj of beatmap.hitObjects) {
      if (obj.type !== "slider") continue;
      let slideDur = slideDurationMs(beatmap, obj);
      for (let n = 1; n <= obj.slides; n++) {
        let edgeBeatmapMs = obj.time + slideDur * n;
        if (edgeBeatmapMs < fromBeatmapMs - 10) continue;
        let beatmapMs = edgeBeatmapMs + oldOffsetMs, tp = activeTimingPoint(beatmap, edgeBeatmapMs), bitmask = obj.edgeSounds[n] ?? obj.hitSound, edgeSet = obj.edgeSets[n] ?? { normalSet: 0, additionSet: 0 }, normalSet = edgeSet.normalSet || obj.hitSample.normalSet || tp.sampleSet || 1, additionSet = edgeSet.additionSet || obj.hitSample.additionSet || normalSet, sampleIndex = obj.hitSample.index || tp.sampleIndex || 0, customFile = obj.hitSample.filename, volume = sampleGain(obj.hitSample.volume, tp.volume);
        sounds.push({ beatmapMs, type: "normal", sampleSet: normalSet, sampleIndex, customFile, volume }), pushAdditions(sounds, beatmapMs, bitmask, additionSet, sampleIndex, volume);
      }
    }
    for (let result of hitResults) {
      let bonusTimes = result.spinnerBonusTimes;
      if (bonusTimes !== void 0)
        for (let t of bonusTimes) {
          if (t < fromBeatmapMs - 10) continue;
          let tp = activeTimingPoint(beatmap, t);
          sounds.push({
            beatmapMs: t + oldOffsetMs,
            type: "spinnerbonus",
            sampleSet: 0,
            sampleIndex: 0,
            customFile: "",
            volume: sampleGain(0, tp.volume)
          });
        }
    }
  }
  function scheduleMania(sounds, beatmap, hitResults, maniaSamples, oldOffsetMs, fromBeatmapMs) {
    for (let result of hitResults) {
      if (result.time < fromBeatmapMs - 10 || result.subResult === "body" || result.subResult === "tail" || result.judgement === 0) continue;
      let beatmapMs = result.time + oldOffsetMs, sample = maniaSamples?.get(result.objectIndex), tp = activeTimingPoint(beatmap, result.time), hs = sample ?? { normalSet: 0, additionSet: 0, index: 0, volume: 0, filename: "" }, normalSet = hs.normalSet || tp.sampleSet || 1, additionSet = hs.additionSet || normalSet, sampleIndex = hs.index || tp.sampleIndex || 0, customFile = hs.filename, bitmask = result.hitSound, volume = sampleGain(hs.volume, tp.volume);
      (!((bitmask & 14) !== 0) || customFile !== "") && sounds.push({ beatmapMs, type: "normal", sampleSet: normalSet, sampleIndex, customFile, volume }), pushAdditions(sounds, beatmapMs, bitmask, additionSet, sampleIndex, volume);
    }
  }
  function scheduleCatch(sounds, beatmap, hitResults, oldOffsetMs, fromBeatmapMs) {
    for (let result of hitResults) {
      if (result.time < fromBeatmapMs - 10 || result.judgement === 0 || result.catchType === "tinyDroplet") continue;
      let beatmapMs = result.time + oldOffsetMs, tp = activeTimingPoint(beatmap, result.time);
      if (result.catchType === "banana") {
        let volume2 = sampleGain(0, tp.volume);
        sounds.push({ beatmapMs, type: "normal", sampleSet: 0, sampleIndex: 0, customFile: "catch-banana", volume: volume2 });
        continue;
      }
      let hs = beatmap.hitObjects[result.objectIndex]?.hitSample ?? { normalSet: 0, additionSet: 0, index: 0, volume: 0, filename: "" }, bitmask = result.hitSound, normalSet = hs.normalSet || tp.sampleSet || 1, additionSet = hs.additionSet || normalSet, sampleIndex = hs.index || tp.sampleIndex || 0, customFile = hs.filename, volume = sampleGain(hs.volume, tp.volume);
      sounds.push({ beatmapMs, type: "normal", sampleSet: normalSet, sampleIndex, customFile, volume }), pushAdditions(sounds, beatmapMs, bitmask, additionSet, sampleIndex, volume);
    }
  }
  function scheduleTaiko(sounds, beatmap, hitResults, taikoGhostTaps, oldOffsetMs, fromBeatmapMs) {
    for (let result of hitResults) {
      let obj = beatmap.hitObjects[result.objectIndex], objTime = obj?.time ?? result.time;
      if (result.judgement === 0 && result.time > objTime + 0.5 || result.comboIgnore && result.strong === !0 || result.time < fromBeatmapMs - 10) continue;
      let beatmapMs = result.time + oldOffsetMs, tp = activeTimingPoint(beatmap, result.time), hs = obj?.hitSample ?? { normalSet: 0, additionSet: 0, index: 0, volume: 0, filename: "" }, normalSet = hs.normalSet || tp.sampleSet || 1, additionSet = hs.additionSet || normalSet, sampleIndex = hs.index || tp.sampleIndex || 0, customFile = hs.filename, volume = sampleGain(hs.volume, tp.volume), isKat = (result.hitSound & 10) !== 0;
      isKat ? sounds.push({ beatmapMs, type: "clap", sampleSet: additionSet, sampleIndex, customFile, volume }) : sounds.push({ beatmapMs, type: "normal", sampleSet: normalSet, sampleIndex, customFile, volume }), (result.hitSound & 4) !== 0 && sounds.push({ beatmapMs, type: isKat ? "whistle" : "finish", sampleSet: additionSet, sampleIndex, customFile: "", volume });
    }
    if (taikoGhostTaps !== null)
      for (let ev of taikoGhostTaps) {
        if (ev.time < fromBeatmapMs - 10) continue;
        let isRim = ev.action === "LeftRim" || ev.action === "RightRim", tp = activeTimingPoint(beatmap, ev.time);
        sounds.push({
          beatmapMs: ev.time + oldOffsetMs,
          type: isRim ? "clap" : "normal",
          sampleSet: tp.sampleSet || 1,
          sampleIndex: tp.sampleIndex || 0,
          customFile: "",
          volume: sampleGain(0, tp.volume)
        });
      }
  }
  function pushAdditions(sounds, beatmapMs, bitmask, additionSet, sampleIndex, volume) {
    bitmask & 2 && sounds.push({ beatmapMs, type: "whistle", sampleSet: additionSet, sampleIndex, customFile: "", volume }), bitmask & 4 && sounds.push({ beatmapMs, type: "finish", sampleSet: additionSet, sampleIndex, customFile: "", volume }), bitmask & 8 && sounds.push({ beatmapMs, type: "clap", sampleSet: additionSet, sampleIndex, customFile: "", volume });
  }
  function activeTimingPoint(beatmap, beatmapMs) {
    let tps = beatmap.timingPoints, lo = 0, hi = tps.length;
    for (; lo < hi; ) {
      let mid = lo + hi >>> 1;
      tps[mid].time <= beatmapMs ? lo = mid + 1 : hi = mid;
    }
    if (lo === 0) return { sampleSet: 1, sampleIndex: 0, volume: 100 };
    let tp = tps[lo - 1];
    return { sampleSet: tp.sampleSet || 1, sampleIndex: tp.sampleIndex, volume: tp.volume };
  }
  function sampleGain(hitSampleVolume, tpVolume) {
    let effectiveVol = hitSampleVolume > 0 ? hitSampleVolume : tpVolume;
    return Math.max(effectiveVol, MINIMUM_SAMPLE_VOLUME) / 100;
  }
  function lookupSkinSound(skinSounds, basename) {
    for (let ext of AUDIO_EXTS) {
      let buf = skinSounds.get(`${basename}${ext}`);
      if (buf !== void 0) return buf;
    }
    return null;
  }
  function lookupEffectSound(skinSounds, beatmapSounds, basename) {
    if (beatmapSounds !== null) {
      let buf = lookupSkinSound(beatmapSounds, basename);
      if (buf !== null) return buf;
    }
    return lookupSkinSound(skinSounds, basename);
  }
  function lookupCustomSound(beatmapSounds, filename) {
    let basename = (filename.split(/[\\/]/).pop() ?? filename).toLowerCase(), exact = beatmapSounds.get(basename);
    if (exact !== void 0) return exact;
    let stem = basename.replace(/\.(wav|mp3|ogg)$/, "");
    return stem === "" ? null : lookupSkinSound(beatmapSounds, stem);
  }
  function lookupStoryboardSample(beatmapSounds, skinSounds, path) {
    let full = path.replace(/\\/g, "/").toLowerCase(), exact = beatmapSounds.get(full);
    if (exact !== void 0) return exact;
    let stem = full.replace(/\.(wav|mp3|ogg)$/, "");
    if (stem !== "") {
      let byStem = lookupSkinSound(beatmapSounds, stem);
      if (byStem !== null) return byStem;
    }
    return lookupCustomSound(beatmapSounds, full) ?? lookupCustomSound(skinSounds, full);
  }
  function firstSound(sounds, names) {
    for (let name of names) {
      let buf = lookupSkinSound(sounds, name);
      if (buf !== null) return buf;
    }
    return null;
  }
  function resolveSample(type, sampleSet, sampleIndex, customFile, deps) {
    let { mode, skinSounds, beatmapSounds, lazerDefaultSounds, synthCache, ctx } = deps, set = sampleSet, idx = sampleIndex;
    if (customFile !== "") {
      if (beatmapSounds !== null) {
        let buf2 = lookupCustomSound(beatmapSounds, customFile);
        if (buf2 !== null) return buf2;
      }
      set = 1, idx = 0;
    }
    let setName = SET_NAMES[set] ?? "normal", suffix = idx >= 2 ? String(idx) : "", prefix = mode === 1 ? "taiko-" : "";
    if (beatmapSounds !== null && idx >= 1) {
      let buf2 = firstSound(beatmapSounds, [`${prefix}${setName}-hit${type}${suffix}`, `${prefix}hit${type}`]);
      if (buf2 !== null) return buf2;
    }
    let buf = firstSound(skinSounds, [`${prefix}${setName}-hit${type}`, `${prefix}hit${type}`]);
    if (buf !== null) return buf;
    if (mode !== 1) {
      let lz = lazerDefaultSounds?.get(`${setName}-hit${type}.wav`);
      if (lz !== void 0) return lz;
    }
    return synthBuffer(type, ctx, synthCache);
  }
  function synthBuffer(type, ctx, synthCache) {
    let cached = synthCache.get(type);
    if (cached !== void 0) return cached;
    let sr = ctx.sampleRate, buf;
    switch (type) {
      case "normal":
        buf = synthDecaySine(ctx, sr, 800, 0.08, 40);
        break;
      case "whistle":
        buf = synthDecaySine(ctx, sr, 1480, 0.14, 20);
        break;
      case "finish":
        buf = synthDecaySine(ctx, sr, 440, 0.22, 12);
        break;
      case "clap":
        buf = synthNoise(ctx, sr, 0.09, 35);
        break;
      default:
        buf = synthDecaySine(ctx, sr, 800, 0.08, 40);
        break;
    }
    return synthCache.set(type, buf), buf;
  }
  function synthDecaySine(ctx, sr, freqHz, durationS, decay) {
    let len = Math.floor(sr * durationS), buf = ctx.createBuffer(1, len, sr), data = buf.getChannelData(0), twoPiF = 2 * Math.PI * freqHz;
    for (let i2 = 0; i2 < len; i2++) {
      let t = i2 / sr;
      data[i2] = Math.sin(twoPiF * t) * Math.exp(-decay * t) * 0.25;
    }
    return buf;
  }
  function synthNoise(ctx, sr, durationS, decay) {
    let len = Math.floor(sr * durationS), buf = ctx.createBuffer(1, len, sr), data = buf.getChannelData(0);
    for (let i2 = 0; i2 < len; i2++) {
      let t = i2 / sr;
      data[i2] = (Math.random() * 2 - 1) * Math.exp(-decay * t) * 0.15;
    }
    return buf;
  }

  // replayviewer-reference/src/player/AudioSync.ts
  var FLUSH_HORIZON_S = 2, FLUSH_INTERVAL_MS = 500, SAMPLE_CONCURRENCY = 2, stretchedAudio = /* @__PURE__ */ new WeakMap(), CACHED_STRETCH_SECONDS = 10;
  function bufferAtTempo(input, tempo, ctx) {
    if (tempo === 1 || Math.max(input.duration, input.duration / tempo) > CACHED_STRETCH_SECONDS) return Promise.resolve(input);
    let cache = stretchedAudio.get(input);
    cache === void 0 && (cache = /* @__PURE__ */ new Map(), stretchedAudio.set(input, cache));
    let existing = cache.get(tempo);
    if (existing !== void 0)
      return cache.delete(tempo), cache.set(tempo, existing), existing;
    for (; cache.size >= 2; ) cache.delete(cache.keys().next().value);
    let pending = stretchAudioBuffer(input, tempo, ctx).catch((error) => {
      throw cache.get(tempo) === pending && cache.delete(tempo), error;
    });
    return cache.set(tempo, pending), pending;
  }
  var AudioSync = class {
    constructor(options) {
      this._preserveManualPitch = !0;
      this._rateGen = 0;
      this._destroyed = !1;
      this.synthCache = /* @__PURE__ */ new Map();
      this._bufferTempo = 1;
      this.songChunks = /* @__PURE__ */ new Set();
      this.activeSong = null;
      this.activeHitsounds = [];
      this._isPlaying = !1;
      this._playRequested = !1;
      this._presTimeAtStart = 0;
      this._ctxTimeAtStart = 0;
      this._pausedPresTime = 0;
      // Pre-creating thousands of AudioBufferSourceNodes starves Chromium's audio thread and
      // glitches song start. Queue records and only flush the next ~2s on a periodic timer.
      this._pendingSounds = [];
      this._pendingSoundIdx = 0;
      this._flushTimer = null;
      // Per-sample voice tracker (key = resolved sample identity â†’ active voices sorted
      // by start). Enforces the BASS concurrency cap; rebuilt each schedule.
      this._sampleVoices = null;
      // Cancels pending preparation/resume when pause, seek, rate selection or disposal wins.
      this._playGen = 0;
      this.ctx = options.ctx, this.songBuffer = options.songBuffer, this._skinOnlySounds = options.skinSounds, this._beatmapSounds = options.beatmapSounds, this._beatmapHitsounds = options.beatmapHitsounds ?? !0, this.hitResults = options.hitResults, this.beatmap = options.beatmap, this.introOffsetMs = options.introOffsetMs, this.speed = options.speed ?? 1, this.oldOffsetMs = options.beatmap.formatVersion < 5 ? 24 : 0, this.mode = options.mode ?? 0, this.maniaSamples = options.maniaSamples ?? null, this.taikoGhostTaps = options.taikoGhostTaps ?? null, this.comboFrames = options.comboFrames ?? [], this.lazerDefaultSounds = options.lazerDefaultSounds ?? null, this._storyboardSamples = options.storyboardSamples?.length ? options.storyboardSamples : null, this._storyboardOn = options.storyboardOn ?? !0, this.songGain = options.ctx.createGain(), this.effectsGain = options.ctx.createGain(), this.songGain.connect(options.ctx.destination), this.effectsGain.connect(options.ctx.destination), this._isNC = options.isNC ?? !1, this._userRate = Number.isFinite(options.userRate) ? Math.max(0.1, Math.min(2, options.userRate)) : 1, this._playBuffer = this.songBuffer;
    }
    get _playRate() {
      return (this._isNC ? this.speed : 1) * (this._preserveManualPitch ? 1 : this._userRate);
    }
    setSongVolume(v) {
      this.songGain.gain.value = Math.max(0, Math.min(1, v));
    }
    setEffectsVolume(v) {
      this.effectsGain.gain.value = Math.max(0, Math.min(1, v));
    }
    /** Beatmap sounds the resolver may consult: the archive's files when ON, null when OFF. */
    get _activeBeatmapSounds() {
      return this._beatmapHitsounds ? this._beatmapSounds : null;
    }
    /**
     * Toggle "Beatmap Hitsounds" live. Flips which sound map backs every resolved sample;
     * the PendingSound schedule is identity-only, so nothing about it changes â€” only the
     * buffer the resolver picks. If playing, reschedule hitsounds from the current position
     * (song clock untouched) so the change is audible on the next hit instead of after the
     * ~2s look-ahead window rolls over.
     */
    setBeatmapHitsounds(on) {
      on !== this._beatmapHitsounds && (this._beatmapHitsounds = on, this._rescheduleIfPlaying());
    }
    /**
     * Toggle storyboard samples live â€” the audio half of `RenderOptions.showStoryboard`; hosts
     * set both. Off drops them from the schedule (and from `getMixdownInputs`); a running sample
     * stops at once, as lazer stops long storyboard samples when playback is disabled.
     */
    setStoryboardSamples(on) {
      on !== this._storyboardOn && (this._storyboardOn = on, this._rescheduleIfPlaying());
    }
    /** Storyboard samples the schedule should carry right now (null when off or none). */
    get _activeStoryboardSamples() {
      return this._storyboardOn ? this._storyboardSamples : null;
    }
    // Hitsound-only reschedule from the current position (song clock untouched), so a toggle is
    // audible on the next hit instead of after the ~2s look-ahead window rolls over.
    _rescheduleIfPlaying() {
      if (this._isPlaying) {
        for (let src of this.activeHitsounds) {
          try {
            src.stop();
          } catch {
          }
          src.disconnect();
        }
        this.activeHitsounds = [], this._flushTimer !== null && (clearInterval(this._flushTimer), this._flushTimer = null), this._scheduleHitsounds(this.currentTimeMs);
      }
    }
    /**
     * Snapshot the audio inputs for an offline mixdown (the offline twin of this live
     * scheduler). Volumes are read from the live gain nodes, so an offline render reflects
     * the current volume settings. Feed the result to the same pure schedule/resolve
     * functions in hitsoundSchedule.ts that live playback uses.
     */
    getMixdownInputs() {
      return {
        songBuffer: this.songBuffer,
        skinSounds: this._skinOnlySounds,
        beatmapSounds: this._activeBeatmapSounds,
        lazerDefaultSounds: this.lazerDefaultSounds,
        beatmap: this.beatmap,
        hitResults: this.hitResults,
        mode: this.mode,
        maniaSamples: this.maniaSamples,
        taikoGhostTaps: this.taikoGhostTaps,
        comboFrames: this.comboFrames,
        storyboardSamples: this._activeStoryboardSamples,
        storyboardSounds: this._beatmapSounds,
        introOffsetMs: this.introOffsetMs,
        oldOffsetMs: this.oldOffsetMs,
        speed: this.speed,
        isNC: this._isNC,
        musicVol: this.songGain.gain.value,
        effectsVol: this.effectsGain.gain.value
      };
    }
    get isPlaying() {
      return this._isPlaying;
    }
    get songPitchPreserved() {
      return !this._isNC;
    }
    get userRate() {
      return this._userRate;
    }
    /**
     * Current presentation time (ms). Plain linear clock for every mode: the song is an
     * AudioBufferSourceNode started at `_ctxTimeAtStart` and its buffer advances at a constant
     * rate, so presentation time is an exact linear function of the AudioContext hardware
     * clock â€” monotonic and smooth by construction, with no slewing or jitter absorption needed.
     */
    get currentTimeMs() {
      return this._isPlaying ? this._presTimeAtStart + (this.ctx.currentTime - this._ctxTimeAtStart) * 1e3 * this._userRate : this._pausedPresTime;
    }
    _tempoAtRate(rate, preservePitch = this._preserveManualPitch) {
      return (this._isNC ? 1 : this.speed) * (preservePitch ? rate : 1);
    }
    /**
     * Prepare a manual tempo (0.1..2), then switch source and hitsounds
     * together at the current hardware-clock position. Await this; no extra seek is needed.
     * Failed preparation preserves the previous rate. Only the latest request can apply.
     */
    async setUserRate(rate, preservePitch = this._preserveManualPitch) {
      if (!Number.isFinite(rate)) throw new RangeError("Playback rate must be finite.");
      let r = Math.max(0.1, Math.min(2, rate)), generation = ++this._rateGen, tempo = this._tempoAtRate(r, preservePitch);
      if (r === this._userRate && tempo === this._bufferTempo && preservePitch === this._preserveManualPitch) return;
      let buffer = this.songBuffer === null ? null : await bufferAtTempo(this.songBuffer, tempo, this.ctx);
      if (generation !== this._rateGen || this._destroyed) return;
      let pres = this.currentTimeMs, playing = this._isPlaying;
      playing && this._stopAll(), this._playBuffer = buffer, this._bufferTempo = tempo, this._userRate = r, this._preserveManualPitch = preservePitch, this._pausedPresTime = pres, this._presTimeAtStart = pres, this._ctxTimeAtStart = this.ctx.currentTime, playing && (this._startSong(pres), this._scheduleHitsounds(pres));
    }
    /** Clock function suitable for `Player.setClockFn`, so the playback loop follows the audio clock. */
    get clockFn() {
      return () => this.currentTimeMs;
    }
    /** Start (or restart) playback from a presentation time (ms). Resumes the AudioContext if suspended. */
    async playFrom(presMs) {
      if (this._destroyed) return;
      let myGen = ++this._playGen;
      this._playRequested = !0;
      try {
        if (await this.ctx.resume(), myGen !== this._playGen || this._destroyed) return;
        if (this.ctx.state !== "running") throw new Error("Audio is suspended. Try Play again.");
        for (; myGen === this._playGen && !this._destroyed; ) {
          let tempo = this._tempoAtRate(this._userRate), buffer = this.songBuffer === null ? null : await bufferAtTempo(this.songBuffer, tempo, this.ctx);
          if (myGen !== this._playGen || this._destroyed) return;
          if (tempo === this._tempoAtRate(this._userRate)) {
            this._isPlaying && this._stopAll(), this._playBuffer = buffer, this._bufferTempo = tempo, this._presTimeAtStart = presMs, this._ctxTimeAtStart = this.ctx.currentTime, this._isPlaying = !0, this._startSong(presMs), this._scheduleHitsounds(presMs);
            return;
          }
        }
      } catch (error) {
        throw myGen === this._playGen && (this._playRequested = this._isPlaying), error;
      }
    }
    pause() {
      this._playGen++, this._playRequested = !1, this._isPlaying && (this._pausedPresTime = this.currentTimeMs), this._stopAll(), this._isPlaying = !1;
    }
    async seekTo(presMs) {
      this._playGen++;
      let wasPlaying = this._playRequested;
      this._isPlaying && (this._stopAll(), this._isPlaying = !1), this._pausedPresTime = presMs, wasPlaying && await this.playFrom(presMs);
    }
    /** Stop everything and disconnect the gain nodes. Does NOT close the AudioContext â€” the caller owns it and may share it across sessions. */
    destroy() {
      this._destroyed = !0, this._playRequested = !1, this._rateGen++, this._playGen++, this._stopAll(), this._isPlaying = !1, this.songGain.disconnect(), this.effectsGain.disconnect();
    }
    _startSong(presMs) {
      if (this._playBuffer === null) return;
      let beatmapMs = presMs * this.speed + this.introOffsetMs;
      if (this._bufferTempo !== 1 && this._playBuffer === this.songBuffer) {
        this._streamSong(this._playBuffer, beatmapMs);
        return;
      }
      let source = this.ctx.createBufferSource();
      if (source.buffer = this._playBuffer, source.playbackRate.value = this._playRate, source.connect(this.songGain), beatmapMs < 0) {
        let delayS = -beatmapMs / (1e3 * this.speed * this._userRate);
        source.start(this._ctxTimeAtStart + delayS, 0);
      } else {
        let offsetS = beatmapMs / (1e3 * this._bufferTempo);
        if (offsetS >= this._playBuffer.duration) {
          source.disconnect();
          return;
        }
        source.start(this._ctxTimeAtStart, offsetS);
      }
      this.activeSong = source;
    }
    _streamSong(song, beatmapMs) {
      let sr = song.sampleRate, tempo = this._bufferTempo, left = song.getChannelData(0), right = song.getChannelData(song.numberOfChannels > 1 ? 1 : 0), when = this._ctxTimeAtStart + Math.max(0, -beatmapMs) / (1e3 * tempo * this._playRate), start = Math.max(0, Math.round(beatmapMs * sr / 1e3)), read = stretchReader(left, right, sr, tempo, start), remaining = Math.round((song.length - start) / tempo), queue = () => {
        let late = this.ctx.currentTime - when;
        if (late > 0.05) {
          let skipped = Math.round(late * sr * this._playRate);
          remaining -= skipped, start = song.length - Math.round(remaining * tempo), read = stretchReader(left, right, sr, tempo, start), when = this.ctx.currentTime;
        }
        if (remaining <= 0) return;
        let frames = Math.min(remaining, Math.ceil(sr * this._playRate)), buffer = this.ctx.createBuffer(2, frames, sr);
        read(buffer.getChannelData(0), buffer.getChannelData(1));
        let source = this.ctx.createBufferSource();
        source.buffer = buffer, source.playbackRate.value = this._playRate, source.connect(this.songGain), this.songChunks.add(source), source.onended = () => {
          this.songChunks.delete(source) && (source.disconnect(), queue());
        }, source.start(when), when += frames / (sr * this._playRate), remaining -= frames;
      };
      queue(), queue();
    }
    // Build queue only; _flushPendingSounds creates nodes lazily within the horizon. The
    // sorted queue comes from the shared pure builder (computeHitsoundSchedule); this method
    // owns only the live flush/clock wiring. An offline mixdown calls the same builder and
    // schedules into an OfflineAudioContext instead.
    _scheduleHitsounds(fromPresMs) {
      let fromBeatmapMs = fromPresMs * this.speed + this.introOffsetMs;
      this._pendingSounds = computeHitsoundSchedule({
        mode: this.mode,
        beatmap: this.beatmap,
        hitResults: this.hitResults,
        maniaSamples: this.maniaSamples,
        taikoGhostTaps: this.taikoGhostTaps,
        comboFrames: this.comboFrames,
        oldOffsetMs: this.oldOffsetMs,
        fromBeatmapMs,
        storyboardSamples: this._activeStoryboardSamples
      }), this._pendingSoundIdx = 0, this._sampleVoices = null, this._flushPendingSounds(), this._pendingSoundIdx < this._pendingSounds.length && (this._flushTimer = setInterval(() => this._flushPendingSounds(), FLUSH_INTERVAL_MS));
    }
    _flushPendingSounds() {
      if (!this._isPlaying) return;
      let now = this.ctx.currentTime, horizon = now + FLUSH_HORIZON_S, anchorCtxS = this._ctxTimeAtStart, anchorBeatmapMs = this._presTimeAtStart * this.speed + this.introOffsetMs, toRealSec = 1e3 * this.speed * this._userRate;
      for (; this._pendingSoundIdx < this._pendingSounds.length; ) {
        let ev = this._pendingSounds[this._pendingSoundIdx], when = anchorCtxS + (ev.beatmapMs - anchorBeatmapMs) / toRealSec;
        if (when > horizon) return;
        this._pendingSoundIdx++;
        let clampedWhen = when < now ? now : when;
        ev.type === "combobreak" ? this._scheduleCombobreak(clampedWhen) : ev.type === "spinnerbonus" ? this._scheduleSpinnerBonus(clampedWhen, ev.volume ?? 1) : ev.type === "storyboard" ? this._scheduleStoryboardSample(ev.customFile, clampedWhen, ev.volume ?? 1) : this._scheduleResolvedSound(ev.type, ev.sampleSet, ev.sampleIndex, ev.customFile, clampedWhen, ev.volume ?? 1);
      }
      this._flushTimer !== null && (clearInterval(this._flushTimer), this._flushTimer = null);
    }
    _scheduleCombobreak(when) {
      let buf = lookupEffectSound(this._skinOnlySounds, this._activeBeatmapSounds, "combobreak");
      if (buf === null) return;
      let src = this.ctx.createBufferSource();
      src.buffer = buf, src.connect(this.effectsGain), src.start(when), this.activeHitsounds.push(src);
    }
    // Spinner bonus sample (one per bonus spin). Silent if the skin ships no spinnerbonus
    // file â€” same policy as combobreak (no default exists for it), no synth proxy.
    _scheduleSpinnerBonus(when, volume) {
      let buf = lookupEffectSound(this._skinOnlySounds, this._activeBeatmapSounds, "spinnerbonus");
      if (buf === null) return;
      let src = this.ctx.createBufferSource();
      if (src.buffer = buf, volume !== 1) {
        let gain = this.ctx.createGain();
        gain.gain.value = volume, src.connect(gain), gain.connect(this.effectsGain);
      } else
        src.connect(this.effectsGain);
      src.start(when), this.activeHitsounds.push(src);
    }
    // Storyboard sample: silent if the archive and skin lack the file (no synth proxy); never
    // concurrency-capped (each `Sample` line is its own voice in osu!).
    _scheduleStoryboardSample(path, when, volume) {
      let buf = lookupStoryboardSample(this._beatmapSounds, this._skinOnlySounds, path);
      if (buf === null) return;
      let src = this.ctx.createBufferSource();
      if (src.buffer = buf, volume !== 1) {
        let gain = this.ctx.createGain();
        gain.gain.value = volume, src.connect(gain), gain.connect(this.effectsGain);
      } else
        src.connect(this.effectsGain);
      src.start(when), this.activeHitsounds.push(src);
    }
    _scheduleResolvedSound(type, sampleSet, sampleIndex, customFile, when, volume) {
      let buf = resolveSample(type, sampleSet, sampleIndex, customFile, {
        mode: this.mode,
        skinSounds: this._skinOnlySounds,
        beatmapSounds: this._activeBeatmapSounds,
        lazerDefaultSounds: this.lazerDefaultSounds,
        synthCache: this.synthCache,
        ctx: this.ctx
      }), src = this.ctx.createBufferSource();
      if (src.buffer = buf, volume !== 1) {
        let gain = this.ctx.createGain();
        gain.gain.value = volume, src.connect(gain), gain.connect(this.effectsGain);
      } else
        src.connect(this.effectsGain);
      {
        let key = `${type}|${sampleSet}|${sampleIndex}|${customFile}`, voices = this._sampleVoices ??= /* @__PURE__ */ new Map(), list = voices.get(key);
        list === void 0 && (list = [], voices.set(key, list));
        for (let i2 = list.length - 1; i2 >= 0; i2--) list[i2].endWhen <= when && list.splice(i2, 1);
        if (list.length >= SAMPLE_CONCURRENCY) {
          let minIdx = 0;
          for (let i2 = 1; i2 < list.length; i2++) list[i2].when < list[minIdx].when && (minIdx = i2);
          let victim = list[minIdx];
          try {
            victim.src.stop(when);
          } catch {
          }
          list.splice(minIdx, 1);
        }
        list.push({ when, endWhen: when + buf.duration, src });
      }
      src.start(when), this.activeHitsounds.push(src);
    }
    _stopAll() {
      for (let source of this.songChunks)
        source.onended = null, source.stop(), source.disconnect();
      if (this.songChunks.clear(), this.activeSong !== null) {
        try {
          this.activeSong.stop();
        } catch {
        }
        this.activeSong.disconnect(), this.activeSong = null;
      }
      for (let src of this.activeHitsounds) {
        try {
          src.stop();
        } catch {
        }
        src.disconnect();
      }
      this.activeHitsounds = [], this._flushTimer !== null && (clearInterval(this._flushTimer), this._flushTimer = null), this._pendingSounds = [], this._pendingSoundIdx = 0, this._sampleVoices = null;
    }
  };

  // replayviewer-reference/src/player/TimeMapper.ts
  var TimeMapper = class {
    constructor(frames, introOffsetMs = 0, outroOffsetMs = 0, speed = 1) {
      let cumTime = 0;
      for (let frame of frames)
        cumTime += frame.timeDelta;
      this.mapDurationMs = cumTime, this.speed = speed;
      let maxTrim = Math.max(0, cumTime - 1e3);
      this.introOffsetMs = Math.min(introOffsetMs, maxTrim), this.outroOffsetMs = Math.max(0, Math.min(outroOffsetMs, maxTrim - this.introOffsetMs)), this.presentationDurationMs = Math.max(
        1e3,
        (cumTime - this.introOffsetMs - this.outroOffsetMs) / speed
      );
    }
    /**
     * Convert presentation (real) time → beatmap time.
     * With speed mods, beatmap time advances faster than real time.
     */
    toMapTime(presentationMs) {
      return presentationMs * this.speed + this.introOffsetMs;
    }
  };

  // replayviewer-reference/src/renderer/EditorHover.ts
  var pointers = /* @__PURE__ */ new WeakMap(), selections = /* @__PURE__ */ new WeakMap(), objects = /* @__PURE__ */ new WeakMap(), frameParents = /* @__PURE__ */ new WeakMap();
  function beginEditorFrame(ctx) {
    objects.set(ctx, []), frameParents.delete(ctx);
  }
  function endSharedEditorFrame(ctx) {
    frameParents.delete(ctx), objects.delete(ctx), pointers.delete(ctx), selections.delete(ctx);
  }
  function shareEditorFrame(child, parent) {
    objects.set(child, objects.get(parent) ?? []), frameParents.set(child, parent);
    let pointer = pointers.get(parent);
    if (pointer) {
      let m = parent.getTransform().inverse(), scale = child.canvas.width / 1280;
      setEditorPointer(child, { x: (m.a * pointer.x + m.c * pointer.y + m.e) * scale, y: (m.b * pointer.x + m.d * pointer.y + m.f) * scale });
    } else setEditorPointer(child, void 0);
    setEditorSelection(child, selections.get(parent));
  }
  function remember(ctx, index, left, top, right, bottom) {
    let list = objects.get(ctx);
    if (!list || index === void 0) return;
    let matrix = ctx.getTransform(), scale = ctx.canvas.width / 1280, parent = frameParents.get(ctx), parentMatrix = parent?.getTransform(), parentScale = parent ? parent.canvas.width / 1280 : 1, points = [[left, top], [right, top], [left, bottom], [right, bottom]].map(([x2, y]) => {
      let px = (matrix.a * x2 + matrix.c * y + matrix.e) / scale, py = (matrix.b * x2 + matrix.d * y + matrix.f) / scale;
      return parentMatrix ? { x: (parentMatrix.a * px + parentMatrix.c * py + parentMatrix.e) / parentScale, y: (parentMatrix.b * px + parentMatrix.d * py + parentMatrix.f) / parentScale } : { x: px, y: py };
    });
    list.push({ index, left: Math.min(...points.map((p) => p.x)), right: Math.max(...points.map((p) => p.x)), top: Math.min(...points.map((p) => p.y)), bottom: Math.max(...points.map((p) => p.y)) });
  }
  function editorObjectsInRect(ctx, rect) {
    return new Set((objects.get(ctx) ?? []).filter((o) => o.right >= rect.left && o.left <= rect.right && o.bottom >= rect.top && o.top <= rect.bottom).map((o) => o.index));
  }
  function setEditorSelection(ctx, selection) {
    selection ? selections.set(ctx, selection) : selections.delete(ctx);
  }
  function isEditorSelected(ctx, index) {
    return selections.get(ctx)?.has(index) ?? !1;
  }
  function setEditorPointer(ctx, pointer) {
    pointer ? pointers.set(ctx, pointer) : pointers.delete(ctx);
  }
  function outline(ctx, path) {
    ctx.save(), ctx.globalAlpha = 0.96, ctx.strokeStyle = "#6cff5c", ctx.lineWidth = 3.5, ctx.shadowColor = "#142b10", ctx.shadowBlur = 3, ctx.setLineDash([6, 4]), ctx.stroke(path), ctx.restore();
  }
  function hoverCircle(ctx, x2, y, radius, index) {
    remember(ctx, index, x2 - radius, y - radius, x2 + radius, y + radius);
    let pointer = pointers.get(ctx), selected = index !== void 0 && selections.get(ctx)?.has(index);
    if (!pointer && !selected) return;
    let path = new Path2D();
    path.arc(x2, y, radius + 3, 0, Math.PI * 2), (selected || pointer && ctx.isPointInPath(path, pointer.x, pointer.y)) && outline(ctx, path);
  }
  function hoverRect(ctx, x2, y, width, height, index) {
    remember(ctx, index, x2, y, x2 + width, y + height);
    let pointer = pointers.get(ctx), selected = index !== void 0 && selections.get(ctx)?.has(index);
    if (!pointer && !selected) return;
    let path = new Path2D();
    path.rect(x2, y, width, height), (selected || pointer && ctx.isPointInPath(path, pointer.x, pointer.y)) && outline(ctx, path);
  }
  function hoverSlider(ctx, points, controls, radius, project, index) {
    if (points.length) {
      let left = 1 / 0, top = 1 / 0, right = -1 / 0, bottom = -1 / 0;
      for (let point of points) {
        let [x2, y] = project(point.x, point.y);
        left = Math.min(left, x2), right = Math.max(right, x2), top = Math.min(top, y), bottom = Math.max(bottom, y);
      }
      remember(ctx, index, left - radius, top - radius, right + radius, bottom + radius);
    }
    let pointer = pointers.get(ctx), selected = index !== void 0 && selections.get(ctx)?.has(index);
    if (!pointer && !selected || points.length < 2) return;
    let track = new Path2D();
    track.moveTo(...project(points[0].x, points[0].y));
    for (let i2 = 1; i2 < points.length; i2++) track.lineTo(...project(points[i2].x, points[i2].y));
    ctx.save(), ctx.lineWidth = radius * 2, ctx.lineCap = ctx.lineJoin = "round";
    let hit = selected || pointer && ctx.isPointInStroke(track, pointer.x, pointer.y);
    if (ctx.restore(), !hit) return;
    ctx.save(), ctx.globalAlpha = 0.95, ctx.strokeStyle = selected ? "#6cff5c" : "#e6efff", ctx.lineWidth = selected ? 3 : 1.4, ctx.stroke(track);
    let guides = new Path2D(), handles = controls.map((point) => project(point.x, point.y));
    handles.forEach(([x2, y], index2) => index2 ? guides.lineTo(x2, y) : guides.moveTo(x2, y)), ctx.strokeStyle = "#90b9e4", ctx.setLineDash([3, 4]), ctx.stroke(guides), ctx.setLineDash([]), ctx.fillStyle = "#e1edff";
    for (let [x2, y] of handles) ctx.fillRect(x2 - 3, y - 3, 6, 6);
    ctx.restore();
    for (let p of [points[0], points[points.length - 1]]) {
      let ring = new Path2D();
      ring.arc(...project(p.x, p.y), radius + 4, 0, 2 * Math.PI), outline(ctx, ring);
    }
  }

  // replayviewer-reference/src/renderer/KiaiRenderer.ts
  function drawKiai(ctx, beatmap, time, width, height) {
    let active = !1, found = !1, beatLength = 500, origin = 0;
    for (let i2 = beatmap.timingPoints.length - 1; i2 >= 0; i2--) {
      let point = beatmap.timingPoints[i2];
      if (!(point.time > time)) {
        if (!found && (active = point.kiai, found = !0, !active))
          return;
        if (point.beatLength > 0) {
          beatLength = point.beatLength, origin = point.time;
          break;
        }
      }
    }
    if (!active) return;
    let alpha = 0.06 + 0.12 * (1 - ((time - origin) % beatLength + beatLength) % beatLength / beatLength) ** 2;
    ctx.save();
    for (let [from, to] of [[0, width * 0.1], [width, width * 0.9]]) {
      let glow = ctx.createLinearGradient(from, 0, to, 0);
      glow.addColorStop(0, `rgba(255,225,150,${alpha})`), glow.addColorStop(1, "rgba(255,225,150,0)"), ctx.fillStyle = glow, ctx.fillRect(Math.min(from, to), 0, Math.abs(to - from), height);
    }
    ctx.restore();
  }

  // replayviewer-reference/src/renderer/EditorGuides.ts
  var snapColours = {
    1: "#dedede",
    2: "#e44049",
    4: "#438bff",
    8: "#e1cb29",
    16: "#9ca1a8",
    3: "#dc55df",
    6: "#ad78cb",
    12: "#8276af"
  };
  function editorSnapLines(points, start, end, divisor) {
    let lines = [];
    if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start || !Number.isInteger(divisor) || divisor < 1 || divisor > 16) return lines;
    for (let i2 = 0; i2 < points.length && lines.length < 1024; i2++) {
      let beat = points[i2];
      if (beat.beatLength <= 0 || !Number.isFinite(beat.beatLength)) continue;
      let until = Math.min(end, points[i2 + 1]?.time ?? end), from = Math.max(start, i2 ? beat.time : start);
      if (until <= from) continue;
      let step = beat.beatLength / divisor;
      for (let n = Math.ceil((from - beat.time) / step - 1e-7); beat.time + n * step < until - 1e-7 && lines.length < 1024; n++) {
        let a = Math.abs(n), b = divisor;
        for (; b; ) {
          let r = a % b;
          a = b, b = r;
        }
        let denominator = divisor / (a || divisor), colour = snapColours[denominator] ?? "#e99b6c";
        lines.push({ time: beat.time + n * step, colour, denominator, major: n % (divisor * (beat.meter || 4)) === 0 });
      }
    }
    return lines;
  }
  var timing = /* @__PURE__ */ new WeakMap();
  function beatPoints(map) {
    let beats = timing.get(map);
    return beats || (beats = map.timingPoints.filter((point) => !point.inherited && point.beatLength > 0), timing.set(map, beats)), beats;
  }
  function drawLaneWaveform(ctx, wave, start, end, project, vertical, from, to) {
    let first = Math.max(0, Math.floor(start * wave.binsPerMs)), last = Math.min(wave.peaks.length, Math.ceil(end * wave.binsPerMs)), step = Math.max(1, Math.ceil((last - first) / 600)), middle = (from + to) / 2, scale = (to - from) * 0.36;
    ctx.save(), ctx.globalAlpha = 0.3, ctx.fillStyle = "#dcf1ff";
    for (let i2 = first; i2 < last; i2 += step) {
      let peak = 0;
      for (let j = i2; j < Math.min(i2 + step, last); j++) peak = Math.max(peak, wave.peaks[j]);
      if (!peak) continue;
      let position = project(i2 / wave.binsPerMs), next = project((i2 + step) / wave.binsPerMs);
      if (!Number.isFinite(position) || !Number.isFinite(next)) continue;
      let band = Math.max(1, Math.min(6, Math.abs(next - position))), edge = next < position ? position - band : position, amplitude = Math.min(1, peak) * scale;
      vertical ? ctx.fillRect(edge, middle - amplitude, band, amplitude * 2) : ctx.fillRect(middle - amplitude, edge, amplitude * 2, band);
    }
    ctx.restore();
  }
  function drawSnapGuides(ctx, map, start, end, divisor, project, vertical, from, to, waveform) {
    if (waveform && drawLaneWaveform(ctx, waveform, start, end, project, vertical, from, to), !divisor) return;
    let scale = Math.min(ctx.canvas.clientWidth / 1280, ctx.canvas.clientHeight / 720) || 1, pixelsPerUnit = Math.abs(vertical ? ctx.getTransform().a : ctx.getTransform().d), pixelWidth = Math.max(1, Math.round(pixelsPerUnit / scale));
    ctx.save(), ctx.globalAlpha = 0.9;
    for (let tick of editorSnapLines(beatPoints(map), start, end, divisor)) {
      let width = tick.major ? pixelWidth * 2 : pixelWidth, centre = project(tick.time);
      if (!Number.isFinite(centre)) continue;
      let edge = Math.round(centre * pixelsPerUnit - width / 2) / pixelsPerUnit;
      ctx.fillStyle = tick.colour, vertical ? ctx.fillRect(edge, from, width / pixelsPerUnit, to - from) : ctx.fillRect(from, edge, to - from, width / pixelsPerUnit);
    }
    ctx.restore();
  }
  function drawSpatialGrid(ctx) {
    ctx.save(), ctx.strokeStyle = "#ffffff20", ctx.lineWidth = 0.75, ctx.beginPath();
    for (let x2 = 0; x2 <= 512; x2 += 32)
      ctx.moveTo(256 + x2 * 1.5, 84), ctx.lineTo(256 + x2 * 1.5, 84 + 384 * 1.5);
    for (let y = 0; y <= 384; y += 32)
      ctx.moveTo(256, 84 + y * 1.5), ctx.lineTo(256 + 512 * 1.5, 84 + y * 1.5);
    ctx.stroke(), ctx.restore();
  }

  // replayviewer-reference/src/renderer/HUDRenderer.ts
  var CANVAS_W = 1280, SCORE_RIGHT_X = CANVAS_W - 4, SCORE_Y = 4, SCORE_DIGIT_H = 30, SCORE_DIGITS = 8, ACC_DIGIT_H = 22, ACC_RIGHT_X = CANVAS_W - 4, ACC_Y = SCORE_Y + SCORE_DIGIT_H + 2, COMBO_LEFT_X = 14, CANVAS_H = 720, COMBO_DIGIT_H = 32, COMBO_Y = CANVAS_H - COMBO_DIGIT_H - 4, COMBO_ANIM_MS = 250;
  function computeAccTimeline(results) {
    let sorted = [...results].sort((a, b) => a.time - b.time), frames = [], judgeSum = 0, objCount = 0;
    for (let r of sorted)
      r.isSliderSub || r.comboIgnore || (judgeSum += r.judgement, objCount++, frames.push({ time: r.time, acc: judgeSum / (300 * objCount) }));
    return frames;
  }
  function computeTaikoAccTimeline(results) {
    let sorted = [...results].sort((a, b) => a.time - b.time), frames = [], weightedSum = 0, objCount = 0;
    for (let r of sorted)
      r.comboIgnore || (r.judgement === 300 ? weightedSum += 300 : r.judgement === 100 && (weightedSum += 150), objCount++, frames.push({ time: r.time, acc: weightedSum / (300 * objCount) }));
    return frames;
  }
  function computeComboTimeline(results) {
    let sorted = [...results].sort((a, b) => a.time - b.time), frames = [], combo = 0;
    for (let r of sorted)
      r.comboIgnore || (r.comboBreak && (combo = 0), r.judgement > 0 && !r.comboBreak && combo++, frames.push({ time: r.time, combo }));
    return frames;
  }
  function findBefore(frames, timeMs) {
    if (frames.length === 0 || timeMs < frames[0].time) return -1;
    if (timeMs >= frames[frames.length - 1].time) return frames.length - 1;
    let lo = 0, hi = frames.length - 2;
    for (; lo < hi; ) {
      let mid = lo + hi + 1 >> 1;
      frames[mid].time <= timeMs ? lo = mid : hi = mid - 1;
    }
    return lo;
  }
  var SCORE_GLYPH_SUFFIX = {
    0: "0",
    1: "1",
    2: "2",
    3: "3",
    4: "4",
    5: "5",
    6: "6",
    7: "7",
    8: "8",
    9: "9",
    ".": "dot",
    "%": "percent",
    x: "x"
  };
  function glyphImage(images, prefix, ch, targetPx) {
    let suffix = SCORE_GLYPH_SUFFIX[ch];
    if (suffix === void 0) return;
    let hi = images.get(`${prefix}-${suffix}@2x.png`), lo = images.get(`${prefix}-${suffix}.png`);
    return hi === void 0 ? lo : lo === void 0 || targetPx === void 0 || targetPx > lo.height ? hi : lo;
  }
  var _glyphAspectCache = /* @__PURE__ */ new WeakMap();
  function glyphAspect(skin, prefix, ch) {
    if (skin === void 0) return 0.65;
    let byPrefix = _glyphAspectCache.get(skin);
    byPrefix === void 0 && (byPrefix = /* @__PURE__ */ new Map(), _glyphAspectCache.set(skin, byPrefix));
    let byChar = byPrefix.get(prefix);
    byChar === void 0 && (byChar = /* @__PURE__ */ new Map(), byPrefix.set(prefix, byChar));
    let aspect = byChar.get(ch);
    if (aspect === void 0) {
      let bmp = glyphImage(skin.images, prefix, ch);
      aspect = bmp !== void 0 ? bmp.width / bmp.height : 0.65, byChar.set(ch, aspect);
    }
    return aspect;
  }
  function drawScoreText(ctx, text, rightX, y, digitH, prefix, skin) {
    let totalW = 0;
    for (let i2 = 0; i2 < text.length; i2++)
      totalW += glyphAspect(skin, prefix, text.charAt(i2)) * digitH;
    let scale = (typeof ctx.getTransform == "function" ? ctx.getTransform().a : 1) || 1, targetPx = digitH * scale, x2 = rightX - totalW;
    for (let i2 = 0; i2 < text.length; i2++) {
      let ch = text.charAt(i2), w = glyphAspect(skin, prefix, ch) * digitH, bmp = skin ? glyphImage(skin.images, prefix, ch, targetPx) : void 0;
      bmp ? ctx.drawImage(bmp, x2, y, w, digitH) : (ctx.save(), ctx.font = `bold ${Math.round(digitH * 0.85)}px monospace`, ctx.textAlign = "left", ctx.textBaseline = "top", ctx.strokeStyle = "rgba(0,0,0,0.75)", ctx.lineWidth = 2, ctx.strokeText(ch, x2, y), ctx.fillStyle = "#ffffff", ctx.fillText(ch, x2, y), ctx.restore()), x2 += w;
    }
  }
  var MOD_ICON_SPEC_BY_ACRONYM = new Map(MOD_ICON_SPECS.map((spec) => [spec.acronym, spec])), MOD_ICON_H = 30, MOD_ICON_GAP = 2, MOD_Y = ACC_Y + ACC_DIGIT_H + 6;
  function buildModIconRow(acronyms, lazerMods, skin, textures) {
    return acronyms.map((acronym) => {
      let spec = MOD_ICON_SPEC_BY_ACRONYM.get(acronym), lazerMod = lazerMods?.find((m) => m.acronym === acronym), extended = lazerMod !== void 0 ? extendedModIconInfo(lazerMod) : "", bitmap;
      return spec !== void 0 && textures !== null && extended !== "" && (bitmap = composeModIcon(textures, spec, extended)), bitmap === void 0 && spec?.stem !== void 0 && (bitmap = skin?.images.get(`selection-mod-${spec.stem}@2x.png`) ?? skin?.images.get(`selection-mod-${spec.stem}.png`)), bitmap === void 0 && spec !== void 0 && textures !== null && (bitmap = composeModIcon(textures, spec)), { acronym, bitmap };
    });
  }
  function drawModIcons(ctx, row) {
    if (row.length === 0) return;
    let widths = row.map(({ bitmap }) => bitmap ? bitmap.width / bitmap.height * MOD_ICON_H : MOD_ICON_H * 1.6), totalW = widths.reduce((s, w) => s + w, 0) + MOD_ICON_GAP * (row.length - 1), x2 = ACC_RIGHT_X - totalW;
    for (let i2 = 0; i2 < row.length; i2++) {
      let { acronym, bitmap } = row[i2], w = widths[i2];
      if (bitmap)
        ctx.drawImage(bitmap, x2, MOD_Y, w, MOD_ICON_H);
      else {
        ctx.save(), ctx.beginPath();
        let r = 4;
        ctx.moveTo(x2 + r, MOD_Y), ctx.arcTo(x2 + w, MOD_Y, x2 + w, MOD_Y + MOD_ICON_H, r), ctx.arcTo(x2 + w, MOD_Y + MOD_ICON_H, x2, MOD_Y + MOD_ICON_H, r), ctx.arcTo(x2, MOD_Y + MOD_ICON_H, x2, MOD_Y, r), ctx.arcTo(x2, MOD_Y, x2 + w, MOD_Y, r), ctx.closePath(), ctx.fillStyle = "rgba(0,0,0,0.6)", ctx.fill(), ctx.font = `bold ${Math.round(MOD_ICON_H * 0.55)}px sans-serif`, ctx.textAlign = "center", ctx.textBaseline = "middle", ctx.fillStyle = "#ffffff", ctx.fillText(acronym, x2 + w / 2, MOD_Y + MOD_ICON_H / 2), ctx.restore();
      }
      x2 += w + MOD_ICON_GAP;
    }
  }
  function drawScore(ctx, scoreFrames, timeMs, skin) {
    let i2 = findBefore(scoreFrames, timeMs), score = i2 >= 0 ? scoreFrames[i2].score : 0, text = String(Math.max(0, Math.trunc(score))).padStart(SCORE_DIGITS, "0");
    drawScoreText(ctx, text, SCORE_RIGHT_X, SCORE_Y, SCORE_DIGIT_H, skin?.config.scorePrefix ?? "score", skin);
  }
  function drawHUD(ctx, accFrames, timeMs, skin) {
    let i2 = findBefore(accFrames, timeMs), text = ((i2 >= 0 ? accFrames[i2].acc : 1) * 100).toFixed(2) + "%";
    drawScoreText(ctx, text, ACC_RIGHT_X, ACC_Y, ACC_DIGIT_H, skin?.config.scorePrefix ?? "score", skin);
  }
  var MANIA_COMBO_DIGIT_H = 28;
  function drawPopCombo(ctx, comboFrames, timeMs, suffix, digitH, skin, anchor) {
    let i2 = findBefore(comboFrames, timeMs), combo = i2 >= 0 ? comboFrames[i2].combo : 0;
    if (combo === 0) return;
    let text = String(combo) + suffix, elapsed = i2 >= 0 ? timeMs - comboFrames[i2].time : COMBO_ANIM_MS, comboPrefix = skin?.config.comboPrefix ?? "score", totalW = 0;
    for (let k = 0; k < text.length; k++)
      totalW += glyphAspect(skin, comboPrefix, text.charAt(k)) * digitH;
    let popScale = elapsed < COMBO_ANIM_MS ? 1 + 0.4 * (1 - elapsed / COMBO_ANIM_MS) : 1, { rightX, topY, cx, cy } = anchor(totalW);
    ctx.save(), ctx.translate(cx, cy), ctx.scale(popScale, popScale), ctx.translate(-cx, -cy), drawScoreText(ctx, text, rightX, topY, digitH, comboPrefix, skin), ctx.restore();
  }
  function drawCombo(ctx, comboFrames, timeMs, skin) {
    drawPopCombo(ctx, comboFrames, timeMs, "x", COMBO_DIGIT_H, skin, (totalW) => ({
      rightX: COMBO_LEFT_X + 4 + totalW,
      topY: COMBO_Y,
      cx: COMBO_LEFT_X + 4 + totalW / 2,
      cy: COMBO_Y + COMBO_DIGIT_H / 2
    }));
  }
  function drawManiaCombo(ctx, comboFrames, timeMs, centerX, centerY, skin) {
    drawPopCombo(ctx, comboFrames, timeMs, "", MANIA_COMBO_DIGIT_H, skin, (totalW) => ({
      rightX: centerX + totalW / 2,
      topY: centerY - MANIA_COMBO_DIGIT_H / 2,
      cx: centerX,
      cy: centerY
    }));
  }

  // replayviewer-reference/src/renderer/URBarRenderer.ts
  var COLOR_300 = "rgb(51, 204, 255)", COLOR_100 = "rgb(112, 250, 46)", COLOR_50 = "rgb(217, 173, 69)", COLOR_MANIA_PERFECT = "rgb(51, 204, 255)", COLOR_MANIA_GREAT = "rgb(0, 230, 150)", COLOR_MANIA_GOOD = "rgb(112, 250, 46)", COLOR_MANIA_OK = "rgb(217, 173, 69)", COLOR_MANIA_MEH = "rgb(229, 110, 90)";
  function buildHits(raw) {
    raw.sort((a, b) => a.time - b.time);
    let hits = [], emaPx = 0, lastTriX = 0, lastEmaPx = 0, lastTime = 0, n = 0;
    for (let e of raw) {
      let errorPx = e.errorMs * 0.8, triangleStartPx;
      if (n === 0)
        triangleStartPx = 0;
      else {
        let dt = e.time - lastTime;
        if (dt >= 800)
          triangleStartPx = lastEmaPx;
        else {
          let t = dt / 800, eased = t * (2 - t);
          triangleStartPx = lastTriX + (lastEmaPx - lastTriX) * eased;
        }
      }
      emaPx = emaPx * 0.8 + errorPx * 0.2, hits.push({ time: e.time, errorPx, color: e.color, emaPx, triangleStartPx }), n++, lastTriX = triangleStartPx, lastEmaPx = emaPx, lastTime = e.time;
    }
    return hits;
  }
  function computeURTimeline(results, beatmap, modDiff) {
    let w300 = modDiff.hitWindow300, w100 = modDiff.hitWindow100, w50 = modDiff.hitWindow50, raw = [];
    for (let r of results) {
      if (r.isSliderSub) continue;
      let obj = beatmap.hitObjects[r.objectIndex];
      if (obj === void 0 || obj.type === "spinner") continue;
      let errorMs = r.time - obj.time, absMs = Math.abs(errorMs);
      if (absMs >= w50) continue;
      let color = absMs < w300 ? COLOR_300 : absMs < w100 ? COLOR_100 : COLOR_50;
      raw.push({ time: r.time, errorMs, color });
    }
    let zones = [
      { color: COLOR_300, window: w300 },
      { color: COLOR_100, window: w100 },
      { color: COLOR_50, window: w50 }
    ];
    return { hits: buildHits(raw), zones };
  }
  function computeTaikoURTimeline(objects2, results, modDiff) {
    let greatW = modDiff.taikoHitWindowGreat, okW = modDiff.taikoHitWindowOk, missW = modDiff.taikoHitWindowMiss, hitSequence = [];
    for (let o of objects2)
      o.kind === "hit" && hitSequence.push({ sourceIndex: o.sourceIndex, time: o.time });
    let raw = [], hi = 0;
    for (let r of results) {
      if (r.comboIgnore) continue;
      let h = hitSequence[hi];
      if (h === void 0) break;
      hi++;
      let errorMs = r.time - h.time, absMs = Math.abs(errorMs);
      if (absMs >= missW) continue;
      let color = absMs < greatW ? COLOR_300 : absMs < okW ? COLOR_100 : COLOR_50;
      raw.push({ time: r.time, errorMs, color });
    }
    let zones = [
      { color: COLOR_300, window: greatW },
      { color: COLOR_100, window: okW },
      { color: COLOR_50, window: missW }
    ];
    return { hits: buildHits(raw), zones };
  }
  function computeManiaURTimeline(objects2, results, modDiff) {
    let objBySource = /* @__PURE__ */ new Map();
    for (let o of objects2) objBySource.set(o.sourceIndex, o);
    let colorFor = (j) => j === 305 ? COLOR_MANIA_PERFECT : j === 300 ? COLOR_MANIA_GREAT : j === 200 ? COLOR_MANIA_GOOD : j === 100 ? COLOR_MANIA_OK : COLOR_MANIA_MEH, raw = [];
    for (let r of results) {
      if (r.judgement === 0 || r.subResult === "body") continue;
      let o = objBySource.get(r.objectIndex);
      if (o === void 0) continue;
      let errorMs;
      o.kind === "note" ? errorMs = r.time - o.time : r.subResult === "tail" ? errorMs = (r.time - o.endTime) / 1.5 : errorMs = r.time - o.startTime, raw.push({ time: r.time, errorMs, color: colorFor(r.judgement) });
    }
    let zones = [
      { color: COLOR_MANIA_PERFECT, window: modDiff.maniaHitWindowPerfect },
      { color: COLOR_MANIA_GREAT, window: modDiff.maniaHitWindowGreat },
      { color: COLOR_MANIA_GOOD, window: modDiff.maniaHitWindowGood },
      { color: COLOR_MANIA_OK, window: modDiff.maniaHitWindowOk },
      { color: COLOR_MANIA_MEH, window: modDiff.maniaHitWindowMeh }
    ];
    return { hits: buildHits(raw), zones };
  }
  function findLatestHit(hits, timeMs) {
    if (hits.length === 0 || timeMs < hits[0].time) return -1;
    if (timeMs >= hits[hits.length - 1].time) return hits.length - 1;
    let lo = 0, hi = hits.length - 2;
    for (; lo < hi; ) {
      let mid = lo + hi + 1 >> 1;
      hits[mid].time <= timeMs ? lo = mid : hi = mid - 1;
    }
    return lo;
  }
  function drawURBar(ctx, timeline, timeMs) {
    let i2 = findLatestHit(timeline.hits, timeMs);
    if (i2 < 0) return;
    let last = timeline.hits[i2], dt = timeMs - last.time, widgetAlpha;
    if (dt <= 4e3) widgetAlpha = 1;
    else if (dt <= 5e3) {
      let t = (dt - 4e3) / 1e3;
      widgetAlpha = 1 - t * t;
    } else widgetAlpha = 0;
    if (widgetAlpha <= 1e-3) return;
    let stripH = 4.8 * 1, bgH = 4.8 * 4 * 1, stripTop = 706 - stripH / 2, bgTop = 706 - bgH / 2;
    ctx.save(), ctx.globalAlpha = widgetAlpha;
    let prevPx = 0;
    for (let z of timeline.zones) {
      let endPx = z.window * 0.8, w = (endPx - prevPx) * 1;
      ctx.fillStyle = z.color, ctx.fillRect(640 + prevPx * 1, stripTop, w, stripH), ctx.fillRect(640 - endPx * 1, stripTop, w, stripH), prevPx = endPx;
    }
    ctx.fillStyle = "#ffffff", ctx.fillRect(639, bgTop, 2, bgH), ctx.save(), ctx.globalCompositeOperation = "lighter";
    for (let j = i2; j >= 0; j--) {
      let h = timeline.hits[j], age = timeMs - h.time;
      if (age >= 1e4) break;
      let fade = 1 - age / 1e4;
      ctx.globalAlpha = widgetAlpha * 0.4 * fade, ctx.fillStyle = h.color, ctx.fillRect(640 + h.errorPx * 1 - 1.5, bgTop, 3, bgH);
    }
    ctx.restore(), ctx.globalAlpha = widgetAlpha;
    let triPx;
    if (dt >= 800)
      triPx = last.emaPx;
    else {
      let t = dt / 800, eased = t * (2 - t);
      triPx = last.triangleStartPx + (last.emaPx - last.triangleStartPx) * eased;
    }
    let triX = 640 + triPx * 1, triBaseY = 706 - 4.8 * 2.5 * 1, triH = 4.8 * 1.4 * 1, triHalfW = triH * 0.7;
    ctx.fillStyle = "#ffffff", ctx.beginPath(), ctx.moveTo(triX, triBaseY), ctx.lineTo(triX - triHalfW, triBaseY - triH), ctx.lineTo(triX + triHalfW, triBaseY - triH), ctx.closePath(), ctx.fill(), ctx.restore();
  }

  // replayviewer-reference/src/renderer/SliderGeometry.ts
  var _sliderPathCache = /* @__PURE__ */ new WeakMap();
  function sampleSlider(slider) {
    let cached = _sliderPathCache.get(slider);
    return cached === void 0 && (cached = computeSliderPath(slider), _sliderPathCache.set(slider, cached)), cached;
  }
  function computeSliderPath(slider) {
    let { curveType, curvePoints, length } = slider;
    switch (curveType) {
      case "L":
        return sampleLinear(curvePoints, length);
      case "P":
        return samplePerfectCircle(curvePoints, length);
      default:
        return sampleBezier(curvePoints, length);
    }
  }
  function warmSliderPaths(beatmap) {
    for (let obj of beatmap.hitObjects)
      obj.type === "slider" && sampleSlider(obj);
  }
  function sampleLinear(points, length) {
    if (points.length === 0) return [];
    if (points.length === 1 || length <= 0) return [{ ...points[0] }];
    let count = Math.max(2, Math.ceil(length) + 1), dists = buildCumulativeDists(points), clampedLen = Math.min(length, dists[dists.length - 1]), result = [];
    for (let i2 = 0; i2 < count; i2++) {
      let t = i2 / (count - 1) * clampedLen;
      result.push(lerpPolyline(points, dists, t));
    }
    return result;
  }
  function sampleBezier(points, length) {
    if (points.length === 0) return [];
    if (points.length === 1 || length <= 0) return [{ ...points[0] }];
    let segments = splitBezierSegments(points), densePoly = [];
    for (let seg of segments) {
      let polyLen = controlPolygonLength(seg), nDense = Math.max(2, Math.ceil(polyLen) + 1), first = densePoly.length === 0;
      for (let i2 = first ? 0 : 1; i2 < nDense; i2++)
        densePoly.push(evalBezier(seg, i2 / (nDense - 1)));
    }
    return samplePolyline(densePoly, length, Math.max(2, Math.ceil(length) + 1));
  }
  function samplePerfectCircle(points, length) {
    if (points.length !== 3) return sampleBezier(points, length);
    if (length <= 0) return [{ ...points[0] }];
    let [a, b, c] = [points[0], points[1], points[2]], count = Math.max(2, Math.ceil(length) + 1), D = 2 * (a.x * (b.y - c.y) + b.x * (c.y - a.y) + c.x * (a.y - b.y));
    if (Math.abs(D) < 1e-6)
      return sampleLinear(points, length);
    let a2 = a.x * a.x + a.y * a.y, b22 = b.x * b.x + b.y * b.y, c2 = c.x * c.x + c.y * c.y, ox = (a2 * (b.y - c.y) + b22 * (c.y - a.y) + c2 * (a.y - b.y)) / D, oy = (a2 * (c.x - b.x) + b22 * (a.x - c.x) + c2 * (b.x - a.x)) / D, radius = Math.hypot(a.x - ox, a.y - oy), startAngle = Math.atan2(a.y - oy, a.x - ox), midAngle = Math.atan2(b.y - oy, b.x - ox), endAngle = Math.atan2(c.y - oy, c.x - ox), midNorm = normalizeAngle(midAngle - startAngle), endNorm = normalizeAngle(endAngle - startAngle), sweepAngle = midNorm < endNorm ? endNorm : endNorm - 2 * Math.PI, arcLength = Math.abs(sweepAngle) * radius, clampedSweep = arcLength > 0 ? sweepAngle * Math.min(1, length / arcLength) : 0, result = [];
    for (let i2 = 0; i2 < count; i2++) {
      let angle = startAngle + clampedSweep * (i2 / (count - 1));
      result.push({ x: ox + radius * Math.cos(angle), y: oy + radius * Math.sin(angle) });
    }
    return result;
  }
  function splitBezierSegments(points) {
    let segments = [], current = [points[0]], i2 = 1;
    for (; i2 < points.length; )
      current.push(points[i2]), i2 + 1 < points.length && points[i2].x === points[i2 + 1].x && points[i2].y === points[i2 + 1].y ? (segments.push(current), current = [points[i2 + 1]], i2 += 2) : i2++;
    return current.length > 1 && segments.push(current), segments.length > 0 ? segments : [points];
  }
  function evalBezier(points, t) {
    let pts = points.map((p) => ({ x: p.x, y: p.y }));
    for (let r = 1; r < pts.length; r++)
      for (let j = 0; j < pts.length - r; j++)
        pts[j] = {
          x: pts[j].x + (pts[j + 1].x - pts[j].x) * t,
          y: pts[j].y + (pts[j + 1].y - pts[j].y) * t
        };
    return pts[0];
  }
  function controlPolygonLength(points) {
    let len = 0;
    for (let i2 = 1; i2 < points.length; i2++)
      len += Math.hypot(points[i2].x - points[i2 - 1].x, points[i2].y - points[i2 - 1].y);
    return len;
  }
  function buildCumulativeDists(points) {
    let dists = [0];
    for (let i2 = 1; i2 < points.length; i2++)
      dists.push(
        dists[i2 - 1] + Math.hypot(points[i2].x - points[i2 - 1].x, points[i2].y - points[i2 - 1].y)
      );
    return dists;
  }
  function samplePolyline(pts, length, count) {
    let dists = buildCumulativeDists(pts), clampedLen = Math.min(length, dists[dists.length - 1]), result = [];
    for (let i2 = 0; i2 < count; i2++) {
      let t = i2 / (count - 1) * clampedLen;
      result.push(lerpPolyline(pts, dists, t));
    }
    return result;
  }
  function lerpPolyline(points, dists, t) {
    if (t <= 0) return { ...points[0] };
    if (t >= dists[dists.length - 1]) return { ...points[points.length - 1] };
    let lo = 0, hi = dists.length - 2;
    for (; lo < hi; ) {
      let mid = lo + hi >> 1;
      dists[mid + 1] < t ? lo = mid + 1 : hi = mid;
    }
    let segStart = dists[lo], segLen = dists[lo + 1] - segStart, frac = segLen < 1e-10 ? 0 : (t - segStart) / segLen, p0 = points[lo], p1 = points[lo + 1];
    return {
      x: p0.x + (p1.x - p0.x) * frac,
      y: p0.y + (p1.y - p0.y) * frac
    };
  }
  function normalizeAngle(a) {
    let TWO_PI = 2 * Math.PI;
    return (a % TWO_PI + TWO_PI) % TWO_PI;
  }

  // replayviewer-reference/src/renderer/SliderGeometryLazer.ts
  function sampleSliderLazer(slider) {
    return sampleSlider(slider);
  }
  function sliderTickTimesLazer(beatmap, slider, slideDur) {
    let baseBeatLength = 500;
    for (let tp of beatmap.timingPoints) {
      if (tp.time > slider.time) break;
      tp.inherited || (baseBeatLength = tp.beatLength);
    }
    let tickInterval = baseBeatLength / beatmap.sliderTickRate;
    if (!isFinite(tickInterval) || tickInterval <= 0) return [];
    let ticks = [];
    for (let slide = 0; slide < slider.slides; slide++) {
      let slideStart = slider.time + slide * slideDur;
      for (let k = 1; k * tickInterval <= slideDur - 1; k++)
        ticks.push(slideStart + k * tickInterval);
    }
    return ticks;
  }
  function sliderBallPosLazer(path, timeMs, sliderStartTime, slideDur, slides) {
    let elapsed = timeMs - sliderStartTime, slideF = Math.max(0, Math.min(slides, elapsed / slideDur)), slideIdx = Math.min(Math.floor(slideF), slides - 1), frac = slideF - slideIdx;
    return slideIdx % 2 === 1 && (frac = 1 - frac), pointAtFraction(path, frac);
  }
  function pointAtFraction(path, t) {
    if (path.length === 0) return { x: 0, y: 0 };
    if (t <= 0 || path.length === 1) return { ...path[0] };
    if (t >= 1) return { ...path[path.length - 1] };
    let idx = t * (path.length - 1), lo = Math.floor(idx), hi = Math.min(lo + 1, path.length - 1), frac = idx - lo;
    return {
      x: path[lo].x + (path[hi].x - path[lo].x) * frac,
      y: path[lo].y + (path[hi].y - path[lo].y) * frac
    };
  }

  // replayviewer-reference/src/utils/hitJudge.ts
  var SPINNER_CENTER_X = 256, SPINNER_CENTER_Y = 192, HITTABLE_RANGE = 400, NOTELOCK_TOLERANCE = 3;
  function getSpinnerStateAt(data, timeMs) {
    if (data.times.length === 0) return { cumAngle: 0, absAngle: 0 };
    if (timeMs <= data.times[0]) return { cumAngle: 0, absAngle: 0 };
    let lo = 0, hi = data.times.length - 1;
    for (; lo < hi; ) {
      let mid = lo + hi + 1 >> 1;
      data.times[mid] <= timeMs ? lo = mid : hi = mid - 1;
    }
    return { cumAngle: data.cumAngles[lo], absAngle: data.absAngles[lo] };
  }
  function difficultyRate2(od, minV, midV, maxV) {
    let d = Math.fround(od);
    return d > 5 ? midV + (maxV - midV) * (d - 5) / 5 : d < 5 ? midV - (midV - minV) * (5 - d) / 5 : midV;
  }
  function stableSpinnerRequirementHalfSpins(od, durationMs) {
    return Math.floor(durationMs / 1e3 * difficultyRate2(od, 3, 5, 7.5));
  }
  function lazerSpinnerRequirementFullSpins(od, durationMs) {
    return Math.floor(durationMs / 1e3 * difficultyRate2(od, 1.5, 2.5, 3.75) + 1e-4);
  }
  function lazerSpinnerMaxBonusSpins(od, durationMs) {
    let maxRps = difficultyRate2(od, 250, 380, 430) / 60, maxTotal = Math.floor(durationMs / 1e3 * maxRps + 1e-4);
    return Math.max(0, maxTotal - lazerSpinnerRequirementFullSpins(od, durationMs) - 2);
  }
  function spinnerBonusTickTimes(times, absAngles, od, durationMs, isLazer) {
    let out = [];
    if (isLazer) {
      let req = lazerSpinnerRequirementFullSpins(od, durationMs), last = req + 2 + lazerSpinnerMaxBonusSpins(od, durationMs), k = req + 3;
      for (let i2 = 0; i2 < absAngles.length && k <= last; i2++) {
        let spins = Math.floor(absAngles[i2] / (2 * Math.PI));
        for (; k <= spins && k <= last; )
          out.push(times[i2]), k++;
      }
    } else {
      let req = stableSpinnerRequirementHalfSpins(od, durationMs), c = 1;
      for (let i2 = 0; i2 < absAngles.length; i2++) {
        let half = Math.floor(absAngles[i2] / Math.PI);
        for (; c <= half; )
          c > req + 3 && (c - (req + 3)) % 2 === 0 && out.push(times[i2]), c++;
      }
    }
    return out;
  }
  function spinnerProgress(od, durationMs, totalRad, isLazer) {
    if (isLazer) {
      let req2 = lazerSpinnerRequirementFullSpins(od, durationMs);
      return req2 === 0 ? 1 : Math.min(1, totalRad / (2 * Math.PI) / req2);
    }
    let req = stableSpinnerRequirementHalfSpins(od, durationMs);
    return req === 0 ? 1 : Math.min(1, totalRad / Math.PI / req);
  }
  function judgeSpinner(od, durationMs, totalRad, isLazer) {
    if (isLazer) {
      let req2 = lazerSpinnerRequirementFullSpins(od, durationMs);
      if (req2 === 0) return 300;
      let completion = totalRad / (2 * Math.PI) / req2;
      return completion >= 1 ? 300 : completion >= 0.9 ? 100 : completion >= 0.75 ? 50 : 0;
    }
    let req = stableSpinnerRequirementHalfSpins(od, durationMs);
    if (req === 0) return 300;
    let halfSpins = totalRad / Math.PI;
    return halfSpins >= req + 1 ? 300 : halfSpins >= req - 1 ? 100 : halfSpins >= Math.floor(req / 4) ? 50 : 0;
  }
  var TAU = 2 * Math.PI;
  function makeSpinHistory() {
    let totalAccum = 0, accumAtLastCompletion = 0, currentMax = 0, completedSpins = 0;
    return {
      report(delta) {
        totalAccum += delta;
        let currentSpin = totalAccum - accumAtLastCompletion;
        for (currentMax = Math.max(currentMax, Math.abs(currentSpin)); currentMax >= TAU; ) {
          let dir = Math.sign(currentSpin) || 1;
          completedSpins++, accumAtLastCompletion += dir * TAU, currentSpin = totalAccum - accumAtLastCompletion, currentMax = Math.abs(currentSpin);
        }
      },
      total() {
        return TAU * completedSpins + currentMax;
      }
    };
  }
  function buildSpinnerAngles(spinner, frames, cumTimes, od, isLazer, speed) {
    let times = [], cumAngles = [], absAngles = [], hist = makeSpinHistory(), prevAngle = null, prevDelta = 0, cumAngle = 0, sample = (t, x2, y) => {
      let dx = x2 - SPINNER_CENTER_X, dy = y - SPINNER_CENTER_Y;
      if (dx * dx + dy * dy >= 25) {
        let angle = Math.atan2(dy, dx);
        if (prevAngle !== null) {
          let d = angle - prevAngle;
          for (; d - prevDelta > Math.PI; ) d -= TAU;
          for (; d - prevDelta < -Math.PI; ) d += TAU;
          prevDelta = d;
          let scaled = d * speed;
          cumAngle += scaled, hist.report(scaled);
        }
        prevAngle = angle;
      }
      times.push(t), cumAngles.push(cumAngle), absAngles.push(hist.total());
    }, start = cursorAt(frames, cumTimes, spinner.time);
    sample(spinner.time, start.x, start.y);
    for (let j = 0; j < frames.length; j++) {
      let t = cumTimes[j];
      if (t <= spinner.time) continue;
      if (t >= spinner.endTime) break;
      let f = frames[j];
      sample(t, f.x, f.y);
    }
    let end = cursorAt(frames, cumTimes, spinner.endTime);
    sample(spinner.endTime, end.x, end.y);
    let bonusTimes = spinnerBonusTickTimes(
      times,
      absAngles,
      od,
      spinner.endTime - spinner.time,
      isLazer
    );
    return { times, cumAngles, absAngles, bonusTimes };
  }
  function buildCumTimes(frames) {
    let cumTimes = new Array(frames.length), acc = 0;
    for (let i2 = 0; i2 < frames.length; i2++)
      acc += frames[i2].timeDelta, cumTimes[i2] = acc;
    return cumTimes;
  }
  var LEFT_BTN = 5, RIGHT_BTN = 10;
  function buildKeyPresses(frames, cumTimes) {
    let presses = [], prevKeys = 0;
    for (let i2 = 0; i2 < frames.length; i2++) {
      let f = frames[i2], curKeys = f.keys & 15, leftRise = (prevKeys & LEFT_BTN) === 0 && (curKeys & LEFT_BTN) !== 0, rightRise = (prevKeys & RIGHT_BTN) === 0 && (curKeys & RIGHT_BTN) !== 0;
      leftRise && presses.push({ timeMs: cumTimes[i2], x: f.x, y: f.y }), rightRise && presses.push({ timeMs: cumTimes[i2], x: f.x, y: f.y }), prevKeys = curKeys;
    }
    return presses;
  }
  function cursorAt(frames, cumTimes, timeMs) {
    if (frames.length === 0) return { x: 0, y: 0 };
    let last = frames.length - 1;
    if (timeMs <= cumTimes[0]) return { x: frames[0].x, y: frames[0].y };
    if (timeMs >= cumTimes[last]) return { x: frames[last].x, y: frames[last].y };
    let lo = 0, hi = last - 1;
    for (; lo < hi; ) {
      let mid = lo + hi + 1 >> 1;
      cumTimes[mid] <= timeMs ? lo = mid : hi = mid - 1;
    }
    let t0 = cumTimes[lo], t1 = cumTimes[lo + 1], frac = t1 > t0 ? (timeMs - t0) / (t1 - t0) : 0, f0 = frames[lo], f1 = frames[lo + 1];
    return { x: f0.x + (f1.x - f0.x) * frac, y: f0.y + (f1.y - f0.y) * frac };
  }
  function anyKeyHeld(frames, cumTimes, timeMs) {
    if (frames.length === 0) return !1;
    let last = frames.length - 1;
    if (timeMs <= cumTimes[0]) return (frames[0].keys & 15) !== 0;
    if (timeMs >= cumTimes[last]) return (frames[last].keys & 15) !== 0;
    let lo = 0, hi = last;
    for (; lo < hi; ) {
      let mid = lo + hi + 1 >> 1;
      cumTimes[mid] <= timeMs ? lo = mid : hi = mid - 1;
    }
    return (frames[lo].keys & 15) !== 0;
  }
  function pointAtFraction2(path, t) {
    if (path.length === 0) return { x: 0, y: 0 };
    if (t <= 0 || path.length === 1) return { ...path[0] };
    if (t >= 1) return { ...path[path.length - 1] };
    let idx = t * (path.length - 1), lo = Math.floor(idx), hi = Math.min(lo + 1, path.length - 1), frac = idx - lo;
    return {
      x: path[lo].x + (path[hi].x - path[lo].x) * frac,
      y: path[lo].y + (path[hi].y - path[lo].y) * frac
    };
  }
  function sliderBallPos(path, timeMs, sliderStartTime, slideDur, slides) {
    let elapsed = timeMs - sliderStartTime, slideF = Math.max(0, Math.min(slides, elapsed / slideDur)), slideIdx = Math.min(Math.floor(slideF), slides - 1), frac = slideF - slideIdx;
    return slideIdx % 2 === 1 && (frac = 1 - frac), pointAtFraction2(path, frac);
  }
  function sliderTickTimes(beatmap, slider, slideDur) {
    let baseBeatLength = 500;
    for (let tp of beatmap.timingPoints) {
      if (tp.time > slider.time) break;
      tp.inherited || (baseBeatLength = tp.beatLength);
    }
    let tickInterval = baseBeatLength / beatmap.sliderTickRate;
    if (!isFinite(tickInterval) || tickInterval <= 0) return [];
    let ticks = [];
    for (let slide = 0; slide < slider.slides; slide++) {
      let slideStart = slider.time + slide * slideDur, slideEnd = slideStart + slideDur;
      for (let t = slideStart + tickInterval; t < slideEnd - 1; t += tickInterval)
        ticks.push(t);
    }
    return ticks;
  }
  function computeHitResults(beatmap, replay, modDiff) {
    let od = modDiff.od, useLazerRules = modDiff.isLazer && !modDiff.lzLegacyNotelock, useLazerSliderScoring = modDiff.isLazer && !modDiff.lzNoSliderAcc, w300 = useLazerRules ? modDiff.hitWindow300U : modDiff.hitWindow300, w100 = useLazerRules ? modDiff.hitWindow100U : modDiff.hitWindow100, w50 = useLazerRules ? modDiff.hitWindow50U : modDiff.hitWindow50, hitRadius = modDiff.circleRadiusPx, hitRadiusSq = hitRadius * hitRadius, fx = modDiff.flipX ? (x2) => 512 - x2 : (x2) => x2, fy = modDiff.flipY ? (y) => 384 - y : (y) => y, cumTimes = buildCumTimes(replay.frames), keyPresses = buildKeyPresses(replay.frames, cumTimes), spinnerAngles = /* @__PURE__ */ new Map(), states = new Array(beatmap.hitObjects.length);
    for (let i2 = 0; i2 < beatmap.hitObjects.length; i2++) {
      let obj = beatmap.hitObjects[i2];
      if (obj.type === "spinner")
        spinnerAngles.set(i2, buildSpinnerAngles(obj, replay.frames, cumTimes, modDiff.od, modDiff.isLazer, modDiff.speed)), states[i2] = {
          type: "spinner",
          startTime: obj.time,
          endTime: obj.endTime,
          x: SPINNER_CENTER_X,
          y: SPINNER_CENTER_Y,
          headResolved: !0,
          headHit: !0,
          headPressTime: obj.endTime,
          headJudgement: 0
        };
      else if (obj.type === "circle") {
        let stackShift = obj.stackHeight * hitRadius / 10;
        states[i2] = {
          type: "circle",
          startTime: obj.time,
          endTime: obj.time,
          x: fx(obj.x) - stackShift,
          y: fy(obj.y) - stackShift,
          headResolved: !1,
          headHit: !1,
          headPressTime: 0,
          headJudgement: 0
        };
      } else {
        let stackShift = obj.stackHeight * hitRadius / 10, slideDur = slideDurationMs(beatmap, obj);
        states[i2] = {
          type: "slider",
          startTime: obj.time,
          endTime: obj.time + slideDur * obj.slides,
          x: fx(obj.x) - stackShift,
          y: fy(obj.y) - stackShift,
          headResolved: !1,
          headHit: !1,
          headPressTime: 0,
          headJudgement: 0
        };
      }
    }
    let walkStart = 0;
    for (let pi = 0; pi < keyPresses.length; pi++) {
      let p = keyPresses[pi];
      for (; walkStart < states.length; ) {
        let s = states[walkStart];
        if (s.type === "spinner" || s.headResolved) {
          walkStart++;
          continue;
        }
        let expireAt = s.type === "slider" && !modDiff.isLazer ? Math.min(s.startTime + w50, s.endTime) : s.startTime + w50;
        if (expireAt < p.timeMs) {
          s.headResolved = !0, s.headHit = !1, s.headJudgement = 0, s.headPressTime = expireAt, walkStart++;
          continue;
        }
        break;
      }
      let candIdx = -1;
      for (let j = walkStart; j < states.length; j++) {
        let s = states[j];
        if (s.startTime > p.timeMs + HITTABLE_RANGE) break;
        if (s.type === "spinner" || s.headResolved) continue;
        let dx = p.x - s.x, dy = p.y - s.y;
        if (!(dx * dx + dy * dy > hitRadiusSq)) {
          candIdx = j;
          break;
        }
      }
      if (candIdx < 0) continue;
      let X = states[candIdx], blocked = !1;
      if (useLazerRules) {
        let lastObj = null;
        for (let j = candIdx - 1; j >= 0; j--) {
          let Y = states[j];
          if (Y.type !== "spinner") {
            lastObj = Y;
            break;
          }
        }
        lastObj !== null && !lastObj.headHit && p.timeMs < lastObj.startTime && (blocked = !0);
      } else
        for (let j = 0; j < candIdx; j++) {
          let Y = states[j];
          if ((Y.type === "circle" ? !Y.headResolved : p.timeMs < Y.endTime) && Y.endTime + NOTELOCK_TOLERANCE < X.startTime) {
            blocked = !0;
            break;
          }
        }
      if (!blocked && Math.abs(p.timeMs - X.startTime) >= HITTABLE_RANGE && (blocked = !0), blocked)
        continue;
      let offset = Math.abs(p.timeMs - X.startTime), judgement;
      if (useLazerRules ? offset <= w300 ? judgement = 300 : offset <= w100 ? judgement = 100 : offset <= w50 ? judgement = 50 : judgement = 0 : offset < w300 ? judgement = 300 : offset < w100 ? judgement = 100 : offset < w50 ? judgement = 50 : judgement = 0, X.headResolved = !0, X.headHit = judgement !== 0, X.headJudgement = judgement, X.headPressTime = p.timeMs, useLazerRules && judgement !== 0)
        for (let j = walkStart; j < candIdx; j++) {
          let Y = states[j];
          Y.type === "spinner" || Y.headResolved || (Y.headResolved = !0, Y.headHit = !1, Y.headJudgement = 0, Y.headPressTime = p.timeMs);
        }
    }
    for (let s of states)
      s.type === "spinner" || s.headResolved || (s.headResolved = !0, s.headHit = !1, s.headJudgement = 0, s.headPressTime = s.startTime + w50);
    let results = [], trackingIntervals = [];
    for (let i2 = 0; i2 < beatmap.hitObjects.length; i2++) {
      let obj = beatmap.hitObjects[i2], s = states[i2];
      if (obj.type === "spinner") {
        let duration = obj.endTime - obj.time, angleData = spinnerAngles.get(i2), totalRad = angleData.absAngles.length > 0 ? angleData.absAngles[angleData.absAngles.length - 1] : 0, judgement = judgeSpinner(od, duration, totalRad, modDiff.isLazer);
        results.push({
          objectIndex: i2,
          judgement,
          time: obj.endTime,
          x: SPINNER_CENTER_X,
          y: SPINNER_CENTER_Y,
          hitSound: obj.hitSound,
          comboBreak: judgement === 0,
          spinnerTotalRad: totalRad,
          spinnerBonusTimes: angleData.bonusTimes
        });
        continue;
      }
      if (obj.type === "circle") {
        results.push({
          objectIndex: i2,
          judgement: s.headJudgement,
          time: s.headPressTime,
          x: s.x,
          y: s.y,
          hitSound: obj.hitSound ?? 0,
          comboBreak: s.headJudgement === 0
        });
        continue;
      }
      let slider = obj, slideDur = slideDurationMs(beatmap, slider), path = modDiff.isLazer ? sampleSliderLazer(slider) : sampleSlider(slider), followBase2 = hitRadius * hitRadius, followExp2 = (2.4 * hitRadius) ** 2, tailTime = slider.time + slideDur * slider.slides, totalDur = slideDur * slider.slides, tailLeniency = Math.min(36, totalDur / 2), stackShift = slider.stackHeight * hitRadius / 10, tickTimes = modDiff.isLazer ? sliderTickTimesLazer(beatmap, slider, slideDur) : sliderTickTimes(beatmap, slider, slideDur), nonTail = [];
      for (let t of tickTimes) nonTail.push({ t, kind: "tick" });
      for (let edge = 1; edge < slider.slides; edge++)
        nonTail.push({ t: slider.time + slideDur * edge, kind: "repeat" });
      nonTail.sort((a, b) => a.t - b.t);
      let headHit = s.headHit, totalNested = 1 + tickTimes.length + slider.slides, hitNested = headHit ? 1 : 0, tracking = !1, trackingStart = null, ballStackedAt = (t) => {
        let raw = modDiff.isLazer ? sliderBallPosLazer(path, t, slider.time, slideDur, slider.slides) : sliderBallPos(path, t, slider.time, slideDur, slider.slides);
        return { x: fx(raw.x) - stackShift, y: fy(raw.y) - stackShift };
      }, stepTracking = (t, cx, cy, keysHeld) => {
        let wasTracking = tracking;
        if (!keysHeld)
          tracking = !1;
        else {
          let b = ballStackedAt(t), dx = cx - b.x, dy = cy - b.y, d2 = dx * dx + dy * dy;
          tracking = tracking ? d2 <= followExp2 : d2 <= followBase2;
        }
        !wasTracking && tracking ? trackingStart = t : wasTracking && !tracking && trackingStart !== null && (trackingIntervals.push({ start: trackingStart, end: t }), trackingStart = null);
      }, frameIdx = 0;
      for (; frameIdx < replay.frames.length && cumTimes[frameIdx] < slider.time; ) frameIdx++;
      for (let ev of nonTail) {
        for (; frameIdx < replay.frames.length && cumTimes[frameIdx] < ev.t; ) {
          let f = replay.frames[frameIdx];
          stepTracking(cumTimes[frameIdx], f.x, f.y, (f.keys & 15) !== 0), frameIdx++;
        }
        let cur = cursorAt(replay.frames, cumTimes, ev.t), kh = anyKeyHeld(replay.frames, cumTimes, ev.t);
        stepTracking(ev.t, cur.x, cur.y, kh);
        let hit = tracking;
        hit && hitNested++;
        let b = ballStackedAt(ev.t);
        results.push({
          objectIndex: i2,
          judgement: hit ? 300 : 0,
          time: ev.t,
          x: b.x,
          y: b.y,
          hitSound: 0,
          comboBreak: !hit && headHit,
          isSliderSub: !0
        });
      }
      let tailStart = nonTail.length > 0 ? Math.max(tailTime - tailLeniency, nonTail[nonTail.length - 1].t) : tailTime - tailLeniency;
      for (; frameIdx < replay.frames.length && cumTimes[frameIdx] < tailStart; ) {
        let f = replay.frames[frameIdx];
        stepTracking(cumTimes[frameIdx], f.x, f.y, (f.keys & 15) !== 0), frameIdx++;
      }
      {
        let cur = cursorAt(replay.frames, cumTimes, tailStart), kh = anyKeyHeld(replay.frames, cumTimes, tailStart);
        stepTracking(tailStart, cur.x, cur.y, kh);
      }
      let tailHit = tracking;
      tailHit && hitNested++, trackingStart !== null && (trackingIntervals.push({ start: trackingStart, end: tailTime }), trackingStart = null);
      let tb = ballStackedAt(tailStart);
      results.push({
        objectIndex: i2,
        judgement: tailHit ? 300 : 0,
        time: tailTime,
        x: tb.x,
        y: tb.y,
        hitSound: 0,
        comboBreak: !1,
        isSliderSub: !0,
        // Default lazer: the tail is a SliderTail (acc-affecting, max 150).
        // CL / stable: tail has no acc contribution — accMax stays undefined and
        // isSliderSub alone keeps it out of the accuracy denominator.
        ...useLazerSliderScoring ? { accMax: 150 } : {}
      });
      let sliderJudgement;
      useLazerSliderScoring ? sliderJudgement = s.headJudgement : hitNested === totalNested ? sliderJudgement = 300 : hitNested === 0 ? sliderJudgement = 0 : hitNested / totalNested >= 0.5 ? sliderJudgement = 100 : sliderJudgement = 50;
      let finalBall = ballStackedAt(tailTime);
      results.push({
        objectIndex: i2,
        judgement: sliderJudgement,
        time: s.headPressTime,
        displayTime: tailTime,
        x: finalBall.x,
        y: finalBall.y,
        hitSound: slider.hitSound ?? 0,
        comboBreak: !headHit
      });
    }
    return { results, spinnerAngles, trackingIntervals };
  }

  // replayviewer-reference/src/renderer/HitObjectRenderer.ts
  var SPINNER_CENTER_X2 = 256, SPINNER_CENTER_Y2 = 192, sliderTicks = /* @__PURE__ */ new WeakMap(), sliderAnimations = /* @__PURE__ */ new WeakMap();
  function toCanvas(x2, y) {
    return [256 + x2 * 1.5, 84 + y * 1.5];
  }
  var _circleRatioCache = /* @__PURE__ */ new WeakMap();
  function hitCircleRatio(bitmap) {
    let cached = _circleRatioCache.get(bitmap);
    if (cached !== void 0) return cached;
    let size = 64, oc = new OffscreenCanvas(size, size).getContext("2d");
    oc.drawImage(bitmap, 0, 0, size, size);
    let { data } = oc.getImageData(0, 0, size, size), half = size / 2, maxR = 0;
    for (let y = 0; y < size; y++)
      for (let x2 = 0; x2 < size; x2++)
        if (data[(y * size + x2) * 4 + 3] > 64) {
          let dx = x2 + 0.5 - half, dy = y + 0.5 - half, r = Math.sqrt(dx * dx + dy * dy);
          r > maxR && (maxR = r);
        }
    let ratio = Math.min(1, Math.max(0.5, maxR / half));
    return _circleRatioCache.set(bitmap, ratio), ratio;
  }
  var _isBlankCache = /* @__PURE__ */ new WeakMap();
  function isBlankImage(bitmap) {
    let cached = _isBlankCache.get(bitmap);
    if (cached !== void 0) return cached;
    let blank;
    if (bitmap.width <= 1 || bitmap.height <= 1)
      blank = !0;
    else {
      let oc = new OffscreenCanvas(32, 32).getContext("2d");
      oc.drawImage(bitmap, 0, 0, 32, 32);
      let { data } = oc.getImageData(0, 0, 32, 32);
      blank = !0;
      for (let i2 = 3; i2 < data.length; i2 += 4)
        if (data[i2] > 64) {
          blank = !1;
          break;
        }
    }
    return _isBlankCache.set(bitmap, blank), blank;
  }
  function warmSkinCaches(skin) {
    let digitPrefix = `${skin.config.hitCirclePrefix.toLowerCase()}-`;
    for (let [key, bitmap] of skin.images) {
      let k = key.toLowerCase();
      k.startsWith("hitcircle") || k.startsWith("sliderstartcircle") || k.startsWith("pippidon") ? isBlankImage(bitmap) : k.startsWith(digitPrefix) && (hitCircleRatio(bitmap), isBlankImage(bitmap));
    }
  }
  function skinImg(images, stem) {
    return images.get(`${stem}@2x.png`) ?? images.get(`${stem}.png`);
  }
  function skinImgScaled(images, stem) {
    let hd = images.get(`${stem}@2x.png`);
    if (hd !== void 0) return { bmp: hd, scale: 2 };
    let sd = images.get(`${stem}.png`);
    if (sd !== void 0) return { bmp: sd, scale: 1 };
  }
  var OBJECT_DIAMETER_PX = 128;
  function canonicalDiameter(img, radius) {
    return img.bmp.width / img.scale / OBJECT_DIAMETER_PX * (2 * radius);
  }
  var _tintCache = /* @__PURE__ */ new WeakMap();
  function tintBitmap(bitmap, color) {
    let colorMap = _tintCache.get(bitmap);
    colorMap === void 0 && (colorMap = /* @__PURE__ */ new Map(), _tintCache.set(bitmap, colorMap));
    let cached = colorMap.get(color);
    if (cached !== void 0) return cached;
    let { width: w, height: h } = bitmap, osc = new OffscreenCanvas(w, h), oc = osc.getContext("2d");
    return oc.drawImage(bitmap, 0, 0), oc.globalCompositeOperation = "multiply", oc.fillStyle = color, oc.fillRect(0, 0, w, h), oc.globalCompositeOperation = "destination-in", oc.drawImage(bitmap, 0, 0), colorMap.set(color, osc), osc;
  }
  var _sliderPathsFlipped = /* @__PURE__ */ new WeakMap();
  function getSliderPathForMod(slider, flipX, flipY) {
    if (!flipX && !flipY) return sampleSlider(slider);
    let cached = _sliderPathsFlipped.get(slider);
    if (cached !== void 0 && cached.flipX === flipX && cached.flipY === flipY) return cached.path;
    let path = sampleSlider(slider).map((p) => ({
      x: flipX ? 512 - p.x : p.x,
      y: flipY ? 384 - p.y : p.y
    }));
    return _sliderPathsFlipped.set(slider, { flipX, flipY, path }), path;
  }
  var EXPLOSION_SCALE_DUR = 240, EXPLOSION_FADE_DUR = 240, EXPLOSION_TOTAL_DUR = EXPLOSION_FADE_DUR, DEFAULT_COMBO_COLORS = [
    "#e879a0",
    "#68b3f0",
    "#f7e04a",
    "#90e070",
    "#f08040"
  ];
  function buildComboIndices(beatmap) {
    let indices = new Array(beatmap.hitObjects.length), colorIndex = -1;
    for (let i2 = 0; i2 < beatmap.hitObjects.length; i2++) {
      let obj = beatmap.hitObjects[i2], isNewCombo = obj.type !== "spinner" && (i2 === 0 || obj.newCombo), skip = obj.type !== "spinner" ? obj.comboSkip : 0;
      isNewCombo && (colorIndex += 1 + skip), indices[i2] = Math.max(0, colorIndex);
    }
    return indices;
  }
  function buildComboNumbers(beatmap) {
    let numbers = new Array(beatmap.hitObjects.length), current = 0;
    for (let i2 = 0; i2 < beatmap.hitObjects.length; i2++) {
      let obj = beatmap.hitObjects[i2];
      if (obj.type === "spinner") {
        numbers[i2] = 0;
        continue;
      }
      i2 === 0 || obj.newCombo ? current = 1 : current++, numbers[i2] = current;
    }
    return numbers;
  }
  var _comboCache = /* @__PURE__ */ new WeakMap();
  function getComboData(beatmap) {
    let cached = _comboCache.get(beatmap);
    return cached === void 0 && (cached = {
      indices: buildComboIndices(beatmap),
      numbers: buildComboNumbers(beatmap)
    }, _comboCache.set(beatmap, cached)), cached;
  }
  var _maxObjectLifetimeCache = /* @__PURE__ */ new WeakMap();
  function getMaxObjectLifetime(beatmap) {
    let cached = _maxObjectLifetimeCache.get(beatmap);
    if (cached !== void 0) return cached;
    let max2 = 500;
    for (let obj of beatmap.hitObjects) {
      let life = 500;
      obj.type === "slider" ? life = slideDurationMs(beatmap, obj) * obj.slides + 500 : obj.type === "spinner" && (life = obj.endTime - obj.time + 500), life > max2 && (max2 = life);
    }
    return _maxObjectLifetimeCache.set(beatmap, max2), max2;
  }
  var _hitCirclesCache = /* @__PURE__ */ new WeakMap();
  function getHitCirclesSet(hitResults) {
    let cached = _hitCirclesCache.get(hitResults);
    if (cached === void 0) {
      cached = /* @__PURE__ */ new Set();
      for (let r of hitResults)
        !r.isSliderSub && r.judgement > 0 && cached.add(r.objectIndex);
      _hitCirclesCache.set(hitResults, cached);
    }
    return cached;
  }
  function findVisibleRange(beatmap, timeMs, preempt, maxLifetime) {
    let objects2 = beatmap.hitObjects, n = objects2.length;
    if (n === 0) return { firstIdx: 0, lastIdx: -1 };
    let minTime = timeMs - maxLifetime, maxTime = timeMs + preempt, lo = 0, hi = n;
    for (; lo < hi; ) {
      let mid = lo + hi >>> 1;
      objects2[mid].time < minTime ? lo = mid + 1 : hi = mid;
    }
    let firstIdx = lo;
    if (firstIdx >= n || objects2[firstIdx].time > maxTime)
      return { firstIdx, lastIdx: firstIdx - 1 };
    for (lo = firstIdx, hi = n - 1; lo < hi; ) {
      let mid = lo + hi + 1 >>> 1;
      objects2[mid].time <= maxTime ? lo = mid : hi = mid - 1;
    }
    return { firstIdx, lastIdx: lo };
  }
  function hdCircleAlpha(timeMs, appearTime, preempt) {
    let fadeInEnd = appearTime + preempt * 0.4, fadeOutEnd = appearTime + preempt * 0.7;
    return timeMs < fadeInEnd ? (timeMs - appearTime) / (preempt * 0.4) : timeMs < fadeOutEnd ? 1 - (timeMs - fadeInEnd) / (preempt * 0.3) : 0;
  }
  function hdSliderBodyAlpha(timeMs, appearTime, preempt, activeEnd) {
    let fadeInEnd = appearTime + preempt * 0.4;
    if (timeMs < appearTime) return 0;
    if (timeMs < fadeInEnd) return (timeMs - appearTime) / (preempt * 0.4);
    if (timeMs >= activeEnd) return 0;
    let p = Math.min(1, (timeMs - fadeInEnd) / (activeEnd - fadeInEnd));
    return 1 - p * (2 - p);
  }
  var _visible = [], _order = [];
  function drawHitObjects(ctx, beatmap, skin, timeMs, hitResults = [], spinnerAngles = /* @__PURE__ */ new Map(), modDiff, qualityTotal = 1) {
    let preempt = modDiff.preemptMs, fadeIn = modDiff.fadeInMs, radius = modDiff.circleRadiusPx * 1.5, fx = modDiff.flipX ? (x2) => 512 - x2 : (x2) => x2, fy = modDiff.flipY ? (y) => 384 - y : (y) => y, isHD = modDiff.isHD, firstObjIdx = 0;
    if (isHD) {
      for (let j = 0; j < beatmap.hitObjects.length; j++)
        if (beatmap.hitObjects[j].type !== "spinner") {
          firstObjIdx = j;
          break;
        }
    }
    let { beatLength: curBeatLen, tpTime: curTpTime } = getActiveTiming(beatmap.timingPoints, timeMs), comboColors = skin.config.comboColors.length > 0 ? skin.config.comboColors : DEFAULT_COMBO_COLORS, { indices: comboIndices, numbers: comboNumbers } = getComboData(beatmap), _instafadeHc = skinImg(skin.images, "hitcircle"), circleInstafade = _instafadeHc !== void 0 && isBlankImage(_instafadeHc), _instafadeSc = skinImg(skin.images, "sliderstartcircle"), sliderHeadInstafade = _instafadeSc !== void 0 ? isBlankImage(_instafadeSc) : circleInstafade, hitCircles = getHitCirclesSet(hitResults), SLIDER_FADE = 240, CIRCLE_FADE = 200, w100 = modDiff.hitWindow100, w50 = modDiff.hitWindow50, visible = _visible;
    visible.length = 0;
    let { firstIdx, lastIdx } = findVisibleRange(
      beatmap,
      timeMs,
      preempt,
      getMaxObjectLifetime(beatmap)
    );
    for (let i2 = firstIdx; i2 <= lastIdx; i2++) {
      let obj = beatmap.hitObjects[i2], color = comboColors[comboIndices[i2] % comboColors.length], hitTime = obj.time, appearTime = hitTime - preempt;
      if (timeMs < appearTime) continue;
      let slideDur = obj.type === "slider" ? slideDurationMs(beatmap, obj) : 0, wasHit = (obj.type === "circle" || obj.type === "slider") && hitCircles.has(i2), disappearTime;
      if (isHD && obj.type === "circle" ? disappearTime = appearTime + preempt * 0.7 : obj.type === "slider" ? disappearTime = hitTime + slideDur * obj.slides + SLIDER_FADE : obj.type === "spinner" ? disappearTime = obj.endTime + CIRCLE_FADE : wasHit ? disappearTime = hitTime + EXPLOSION_TOTAL_DUR : disappearTime = hitTime + w50, timeMs > disappearTime) continue;
      let alpha;
      if (isHD && obj.type === "circle")
        alpha = hdCircleAlpha(timeMs, appearTime, preempt);
      else if (isHD && obj.type === "slider")
        timeMs <= hitTime + slideDur * obj.slides ? alpha = 1 : alpha = 1 - (timeMs - (hitTime + slideDur * obj.slides)) / SLIDER_FADE;
      else if (timeMs < hitTime) {
        let elapsed = timeMs - appearTime;
        alpha = Math.min(1, elapsed / Math.min(fadeIn, preempt));
      } else if (obj.type === "slider" && timeMs <= hitTime + slideDur * obj.slides)
        alpha = 1;
      else if (obj.type === "spinner" && timeMs <= obj.endTime)
        alpha = 1;
      else if (wasHit && obj.type === "circle")
        alpha = 1;
      else if (obj.type === "circle")
        if (timeMs < hitTime + w100)
          alpha = 1;
        else {
          let fadeSpan = Math.max(1, w50 - w100);
          alpha = 1 - (timeMs - hitTime - w100) / fadeSpan;
        }
      else {
        let activeEndMs = obj.type === "slider" ? hitTime + slideDur * obj.slides : obj.endTime, fadeDur = obj.type === "slider" ? SLIDER_FADE : CIRCLE_FADE;
        alpha = 1 - (timeMs - activeEndMs) / fadeDur;
      }
      let bodyDepth = obj.type === "slider" ? hitTime + slideDur * obj.slides + 10 : 0, frontDepth = obj.type === "spinner" ? Number.POSITIVE_INFINITY : hitTime;
      visible.push({
        index: i2,
        color,
        alpha: Math.max(0, Math.min(1, alpha)),
        slideDur,
        comboNumber: comboNumbers[i2],
        wasHit,
        bodyDepth,
        frontDepth
      });
    }
    let order = _order;
    order.length = 0;
    for (let v = 0; v < visible.length; v++)
      order.push(v << 1), beatmap.hitObjects[visible[v].index].type === "slider" && order.push(v << 1 | 1);
    order.sort((a, b) => {
      let da = a & 1 ? visible[a >> 1].bodyDepth : visible[a >> 1].frontDepth, db = b & 1 ? visible[b >> 1].bodyDepth : visible[b >> 1].frontDepth;
      return da !== db ? db - da : (b & 1) - (a & 1);
    });
    for (let e of order) {
      let { index, color, alpha, slideDur, comboNumber, wasHit } = visible[e >> 1], obj = beatmap.hitObjects[index];
      if ((e & 1) === 1) {
        if (obj.type !== "slider") continue;
        ctx.save(), ctx.globalAlpha = alpha;
        let stackH2 = obj.stackHeight ?? 0;
        stackH2 !== 0 && ctx.translate(-stackH2 * radius / 10, -stackH2 * radius / 10), isHD && (ctx.globalAlpha = Math.max(0, hdSliderBodyAlpha(timeMs, obj.time - preempt, preempt, obj.time + slideDur * obj.slides)));
        let path = getSliderPathForMod(obj, modDiff.flipX, modDiff.flipY), trackColor = skin.config.sliderTrackOverride ?? color;
        drawSliderBody(ctx, obj, path, radius, skin.config.sliderBorder, trackColor, modDiff.flipX, modDiff.flipY, qualityTotal), (ctx.globalAlpha > 0.08 || isEditorSelected(ctx, index)) && hoverSlider(ctx, path, obj.curvePoints.map((p) => ({ x: fx(p.x), y: fy(p.y) })), radius, toCanvas, index), ctx.restore();
        continue;
      }
      ctx.save(), ctx.globalAlpha = alpha;
      let stackH = obj.type !== "spinner" ? obj.stackHeight ?? 0 : 0;
      if (stackH !== 0 && ctx.translate(-stackH * radius / 10, -stackH * radius / 10), obj.type === "circle") {
        let [cx, cy] = toCanvas(fx(obj.x), fy(obj.y));
        if (isHD)
          alpha > 0 && (drawCircle(ctx, cx, cy, radius, color, skin.images), drawComboNumber(ctx, cx, cy, radius, comboNumber, skin, circleInstafade));
        else if (wasHit && timeMs >= obj.time) {
          let dt = timeMs - obj.time, explosionAlpha2 = Math.max(0, 1 - dt / EXPLOSION_FADE_DUR);
          ctx.globalAlpha = explosionAlpha2, drawCircleHitExplosion(ctx, cx, cy, radius, color, skin.images, dt);
        } else
          drawCircle(ctx, cx, cy, radius, color, skin.images), timeMs < obj.time && drawComboNumber(ctx, cx, cy, radius, comboNumber, skin, circleInstafade);
        (ctx.globalAlpha > 0.08 || isEditorSelected(ctx, index)) && hoverCircle(ctx, cx, cy, radius, index);
      } else if (obj.type === "slider") {
        let path = getSliderPathForMod(obj, modDiff.flipX, modDiff.flipY), [hx, hy] = toCanvas(fx(obj.x), fy(obj.y)), activeStart = obj.time, activeEnd = obj.time + slideDur * obj.slides, ticks = sliderTicks.get(obj);
        ticks || (ticks = { stable: sliderTickTimes(beatmap, obj, slideDur), lazer: sliderTickTimesLazer(beatmap, obj, slideDur) }, sliderTicks.set(obj, ticks));
        let spanIndex = Math.max(0, Math.min(obj.slides - 1, Math.floor((timeMs - activeStart) / slideDur)));
        for (let tick of modDiff.isLazer ? ticks.lazer : ticks.stable) {
          if (tick < Math.max(timeMs, activeStart + spanIndex * slideDur) || tick >= activeStart + (spanIndex + 1) * slideDur) continue;
          let fraction = (tick - activeStart) / slideDur - spanIndex;
          spanIndex % 2 && (fraction = 1 - fraction);
          let p = pointAtFraction3(path, fraction), [tx, ty] = toCanvas(p.x, p.y), sprite = skinImgScaled(skin.images, "sliderscorepoint");
          if (sprite) {
            if (sprite.bmp.width > 1) {
              let d = canonicalDiameter(sprite, radius);
              ctx.drawImage(sprite.bmp, tx - d / 2, ty - d / 2, d, d);
            }
          } else
            ctx.beginPath(), ctx.arc(tx, ty, Math.max(2, radius * 0.12), 0, Math.PI * 2), ctx.fillStyle = "#fff", ctx.fill();
        }
        if (obj.slides > 1 && path.length >= 2) {
          ctx.save(), isHD && (ctx.globalAlpha = Math.max(0, hdSliderBodyAlpha(timeMs, activeStart - preempt, preempt, activeEnd)));
          let lookback = Math.min(4, path.length - 2), tail = path[path.length - 1], tailRef = path[path.length - 1 - lookback], [tx, ty] = toCanvas(tail.x, tail.y);
          if (shouldShowTailArrow(obj.slides, timeMs, activeStart, slideDur)) {
            let angle = Math.atan2(tailRef.y - tail.y, tailRef.x - tail.x);
            drawRepeatArrow(ctx, tx, ty, angle, radius, color, skin.images, timeMs, curTpTime, curBeatLen);
          }
          if (timeMs >= activeStart && shouldShowHeadArrow(obj.slides, timeMs, activeStart, slideDur)) {
            let headRef = path[lookback], head = path[0], [hax, hay] = toCanvas(head.x, head.y), angle = Math.atan2(headRef.y - head.y, headRef.x - head.x);
            drawRepeatArrow(ctx, hax, hay, angle, radius, color, skin.images, timeMs, curTpTime, curBeatLen);
          }
          ctx.restore();
        }
        if (timeMs < obj.time)
          if (isHD) {
            let headAlpha = hdCircleAlpha(timeMs, obj.time - preempt, preempt);
            headAlpha > 0 && (ctx.save(), ctx.globalAlpha = headAlpha, drawSliderHeadCircle(ctx, hx, hy, radius, color, skin.images), drawComboNumber(ctx, hx, hy, radius, comboNumber, skin, sliderHeadInstafade), ctx.restore());
          } else
            drawSliderHeadCircle(ctx, hx, hy, radius, color, skin.images), drawComboNumber(ctx, hx, hy, radius, comboNumber, skin, sliderHeadInstafade);
        if (!isHD && wasHit && timeMs >= obj.time && timeMs < obj.time + EXPLOSION_TOTAL_DUR) {
          let dt = timeMs - obj.time, explosionAlpha2 = Math.max(0, 1 - dt / EXPLOSION_FADE_DUR);
          ctx.save(), ctx.globalAlpha = explosionAlpha2, drawCircleHitExplosion(ctx, hx, hy, radius, color, skin.images, dt, !0), ctx.restore();
        }
        if (timeMs >= activeStart && timeMs < activeEnd) {
          let slideProgress = (timeMs - activeStart) / slideDur, slideIndex = Math.min(obj.slides - 1, Math.floor(slideProgress)), t = slideProgress - Math.floor(slideProgress);
          slideIndex % 2 === 1 && (t = 1 - t), t = Math.max(0, Math.min(1, t));
          let ballPos = pointAtFraction3(path, t), [bx, by] = toCanvas(ballPos.x, ballPos.y);
          drawSliderBall(ctx, bx, by, radius, color, skin.images, skin.config.allowSliderBallTint, timeMs - activeStart, skin.config.animationFramerate ?? 60);
        }
      } else if (obj.type === "spinner") {
        let angleData = spinnerAngles.get(index), { cumAngle, absAngle } = angleData ? getSpinnerStateAt(angleData, timeMs) : { cumAngle: 0, absAngle: 0 }, duration = obj.endTime - obj.time, progress2 = spinnerProgress(modDiff.od, duration, absAngle, modDiff.isLazer);
        drawSpinner(ctx, skin.spinnerImages, timeMs, obj, cumAngle, progress2, progress2 >= 1, skin, angleData?.bonusTimes ?? []);
        let [sx, sy] = toCanvas(SPINNER_CENTER_X2, SPINNER_CENTER_Y2);
        hoverCircle(ctx, sx, sy, 100, index);
      }
      ctx.restore();
    }
    for (let e of order) {
      if ((e & 1) === 1) continue;
      let { index, color, alpha } = visible[e >> 1], obj = beatmap.hitObjects[index];
      if (obj.type === "spinner" || timeMs >= obj.time || isHD && index !== firstObjIdx) continue;
      let acAlpha = isHD && obj.type === "slider" ? hdCircleAlpha(timeMs, obj.time - preempt, preempt) : alpha;
      if (acAlpha <= 0) continue;
      ctx.save(), ctx.globalAlpha = acAlpha;
      let stackH = obj.stackHeight ?? 0;
      stackH !== 0 && ctx.translate(-stackH * radius / 10, -stackH * radius / 10);
      let [cx, cy] = toCanvas(fx(obj.x), fy(obj.y)), t = (obj.time - timeMs) / preempt;
      drawApproachCircle(ctx, cx, cy, radius * (1 + 2 * t), color, skin.images), ctx.restore();
    }
  }
  function drawCircle(ctx, cx, cy, radius, color, images) {
    let hitcircle = skinImgScaled(images, "hitcircle"), overlay = skinImgScaled(images, "hitcircleoverlay");
    if (hitcircle) {
      if (isBlankImage(hitcircle.bmp)) return;
      let d = canonicalDiameter(hitcircle, radius);
      if (ctx.drawImage(tintBitmap(hitcircle.bmp, color), cx - d / 2, cy - d / 2, d, d), overlay && !isBlankImage(overlay.bmp)) {
        let od = canonicalDiameter(overlay, radius);
        ctx.drawImage(overlay.bmp, cx - od / 2, cy - od / 2, od, od);
      }
      return;
    }
    ctx.beginPath(), ctx.arc(cx, cy, radius, 0, Math.PI * 2), ctx.strokeStyle = color, ctx.lineWidth = 3, ctx.stroke(), ctx.beginPath(), ctx.arc(cx, cy, radius - 2, 0, Math.PI * 2), ctx.fillStyle = hexToRgba(color, 0.25), ctx.fill(), ctx.beginPath(), ctx.arc(cx, cy, radius * 0.15, 0, Math.PI * 2), ctx.fillStyle = hexToRgba("#ffffff", 0.6), ctx.fill();
  }
  function drawSliderHeadCircle(ctx, cx, cy, radius, color, images) {
    let startCircle = skinImgScaled(images, "sliderstartcircle"), startOverlay = skinImgScaled(images, "sliderstartcircleoverlay"), hitcircle = skinImgScaled(images, "hitcircle"), hitOverlay = skinImgScaled(images, "hitcircleoverlay"), base = startCircle ?? hitcircle, overlay = startCircle ? startOverlay : hitOverlay;
    if (base) {
      if (isBlankImage(base.bmp)) return;
      let d = canonicalDiameter(base, radius);
      if (ctx.drawImage(tintBitmap(base.bmp, color), cx - d / 2, cy - d / 2, d, d), overlay && !isBlankImage(overlay.bmp)) {
        let od = canonicalDiameter(overlay, radius);
        ctx.drawImage(overlay.bmp, cx - od / 2, cy - od / 2, od, od);
      }
      return;
    }
    ctx.beginPath(), ctx.arc(cx, cy, radius, 0, Math.PI * 2), ctx.strokeStyle = color, ctx.lineWidth = 3, ctx.stroke(), ctx.beginPath(), ctx.arc(cx, cy, radius - 2, 0, Math.PI * 2), ctx.fillStyle = hexToRgba(color, 0.25), ctx.fill(), ctx.beginPath(), ctx.arc(cx, cy, radius * 0.15, 0, Math.PI * 2), ctx.fillStyle = hexToRgba("#ffffff", 0.6), ctx.fill();
  }
  function drawCircleHitExplosion(ctx, cx, cy, radius, color, images, dt, isSliderHead = !1) {
    let st = Math.min(1, dt / EXPLOSION_SCALE_DUR), scale = 1 + 0.4 * st * (2 - st);
    ctx.save(), ctx.translate(cx, cy), ctx.scale(scale, scale), ctx.translate(-cx, -cy), isSliderHead ? drawSliderHeadCircle(ctx, cx, cy, radius, color, images) : drawCircle(ctx, cx, cy, radius, color, images), ctx.restore();
  }
  function drawApproachCircle(ctx, cx, cy, radius, color, images) {
    let approach = skinImgScaled(images, "approachcircle");
    if (approach) {
      let d = canonicalDiameter(approach, radius);
      ctx.drawImage(tintBitmap(approach.bmp, color), cx - d / 2, cy - d / 2, d, d);
      return;
    }
    ctx.beginPath(), ctx.arc(cx, cy, radius, 0, Math.PI * 2), ctx.strokeStyle = color, ctx.lineWidth = 2, ctx.stroke();
  }
  var _sliderBodyCache = /* @__PURE__ */ new WeakMap(), SLIDER_SHADOW_PORTION = 5 / 64, SLIDER_BORDER_PORTION = 0.1875;
  function hexToRgb(hex) {
    let h = hex.charCodeAt(0) === 35 ? hex.slice(1) : hex;
    return [
      parseInt(h.slice(0, 2), 16) || 0,
      parseInt(h.slice(2, 4), 16) || 0,
      parseInt(h.slice(4, 6), 16) || 0
    ];
  }
  function buildSliderBody(path, radius, borderColor, trackColor, quality) {
    if (path.length < 2) return null;
    let n = path.length, xs = new Float32Array(n), ys = new Float32Array(n), minX = 1 / 0, minY = 1 / 0, maxX = -1 / 0, maxY = -1 / 0;
    for (let i2 = 0; i2 < n; i2++) {
      let [cx, cy] = toCanvas(path[i2].x, path[i2].y);
      xs[i2] = cx, ys[i2] = cy, cx < minX && (minX = cx), cy < minY && (minY = cy), cx > maxX && (maxX = cx), cy > maxY && (maxY = cy);
    }
    let pad = radius + 2, ox = Math.floor(minX - pad), oy = Math.floor(minY - pad), w = Math.ceil(maxX + pad) - ox, h = Math.ceil(maxY + pad) - oy;
    if (w <= 0 || h <= 0) return null;
    let osc = new OffscreenCanvas(Math.ceil(w * quality), Math.ceil(h * quality)), oc = osc.getContext("2d");
    oc.scale(quality, quality);
    let strokePts = () => {
      oc.beginPath(), oc.moveTo(xs[0] - ox, ys[0] - oy);
      for (let i2 = 1; i2 < n; i2++) oc.lineTo(xs[i2] - ox, ys[i2] - oy);
      oc.lineCap = "round", oc.lineJoin = "round";
    }, [tr, tg, tb] = hexToRgb(trackColor), or = tr / 1.1, og = tg / 1.1, ob = tb / 1.1, ir = Math.min(255, tr * 1.125 + 63.75), ig = Math.min(255, tg * 1.125 + 63.75), ib = Math.min(255, tb * 1.125 + 63.75), colourAt = (p) => {
      if (p <= SLIDER_SHADOW_PORTION) return `rgba(0,0,0,${0.25 * (p / SLIDER_SHADOW_PORTION)})`;
      if (p <= SLIDER_BORDER_PORTION) return borderColor;
      let t = (p - SLIDER_BORDER_PORTION) / (1 - SLIDER_BORDER_PORTION), r = Math.round(or + t * (ir - or)), g = Math.round(og + t * (ig - og)), b = Math.round(ob + t * (ib - ob));
      return `rgba(${r},${g},${b},0.7)`;
    }, steps = Math.max(24, Math.min(64, Math.ceil(radius * quality / 2)));
    for (let s = steps - 1; s >= 0; s--) {
      let lw = 2 * radius * (s + 1) / steps;
      oc.globalCompositeOperation = "destination-out", strokePts(), oc.lineWidth = lw, oc.strokeStyle = "#000", oc.stroke(), oc.globalCompositeOperation = "source-over", strokePts(), oc.lineWidth = lw, oc.strokeStyle = colourAt(1 - (s + 0.5) / steps), oc.stroke();
    }
    return { bmp: osc, ox, oy, w, h };
  }
  function drawSliderBody(ctx, slider, path, radius, borderColor, trackColor, flipX, flipY, quality) {
    let cached = _sliderBodyCache.get(slider);
    if (cached === void 0 || cached.radius !== radius || cached.borderColor !== borderColor || cached.trackColor !== trackColor || cached.flipX !== flipX || cached.flipY !== flipY || cached.quality !== quality) {
      let built = buildSliderBody(path, radius, borderColor, trackColor, quality);
      if (built === null) return;
      cached = { ...built, radius, borderColor, trackColor, flipX, flipY, quality }, _sliderBodyCache.set(slider, cached);
    }
    ctx.drawImage(cached.bmp, cached.ox, cached.oy, cached.w, cached.h);
  }
  function pointAtFraction3(path, t) {
    if (path.length === 0) return { x: 0, y: 0 };
    if (t <= 0 || path.length === 1) return { ...path[0] };
    if (t >= 1) return { ...path[path.length - 1] };
    let idx = t * (path.length - 1), lo = Math.floor(idx), hi = Math.min(lo + 1, path.length - 1), frac = idx - lo;
    return {
      x: path[lo].x + (path[hi].x - path[lo].x) * frac,
      y: path[lo].y + (path[hi].y - path[lo].y) * frac
    };
  }
  function shouldShowTailArrow(slides, timeMs, sliderStart, slideDur) {
    for (let k = 0; k < slides - 1; k++)
      if (k % 2 === 0 && timeMs < sliderStart + slideDur * (k + 1))
        return !0;
    return !1;
  }
  function shouldShowHeadArrow(slides, timeMs, sliderStart, slideDur) {
    for (let k = 1; k < slides - 1; k++)
      if (k % 2 === 1 && timeMs < sliderStart + slideDur * (k + 1))
        return !0;
    return !1;
  }
  function drawSliderBall(ctx, cx, cy, radius, color, images, allowTint, age = 0, fps = 60) {
    let follow = skinImgScaled(images, "sliderfollowcircle");
    if (follow) {
      if (follow.bmp.width > 1) {
        let fd2 = canonicalDiameter(follow, radius);
        ctx.drawImage(follow.bmp, cx - fd2 / 2, cy - fd2 / 2, fd2, fd2);
      }
    } else
      ctx.beginPath(), ctx.arc(cx, cy, radius * 2.2, 0, Math.PI * 2), ctx.strokeStyle = "rgba(255,255,255,0.35)", ctx.lineWidth = 2, ctx.stroke();
    let frames = sliderAnimations.get(images);
    if (!frames) {
      frames = [];
      for (let i2 = 0; i2 < 4096; i2++) {
        let frame = skinImgScaled(images, "sliderb" + i2);
        if (!frame) break;
        frames.push(frame);
      }
      sliderAnimations.set(images, frames);
    }
    let ball = frames.length ? frames[Math.floor(Math.max(0, age) * fps / 1e3) % frames.length] : skinImgScaled(images, "sliderb"), layered = frames.length > 0 && !skinImgScaled(images, "sliderb"), backing = layered ? skinImgScaled(images, "sliderb-nd") : void 0;
    if (backing && backing.bmp.width > 1) {
      let d = canonicalDiameter(backing, radius);
      ctx.drawImage(tintBitmap(backing.bmp, "#000"), cx - d / 2, cy - d / 2, d, d);
    }
    if (ball) {
      let d = canonicalDiameter(ball, radius), sprite = allowTint ? tintBitmap(ball.bmp, color) : ball.bmp;
      ctx.drawImage(sprite, cx - d / 2, cy - d / 2, d, d);
    } else
      ctx.beginPath(), ctx.arc(cx, cy, radius, 0, Math.PI * 2), ctx.fillStyle = "rgba(255,255,255,0.9)", ctx.fill(), ctx.strokeStyle = color, ctx.lineWidth = 3, ctx.stroke();
    let highlight = layered ? skinImgScaled(images, "sliderb-spec") : void 0;
    if (highlight && highlight.bmp.width > 1) {
      let d = canonicalDiameter(highlight, radius);
      ctx.save(), ctx.globalCompositeOperation = "lighter", ctx.drawImage(highlight.bmp, cx - d / 2, cy - d / 2, d, d), ctx.restore();
    }
  }
  var _uninheritedCache = /* @__PURE__ */ new WeakMap();
  function getUninheritedTimingPoints(timingPoints) {
    let arr = _uninheritedCache.get(timingPoints);
    return arr === void 0 && (arr = timingPoints.filter((tp) => !tp.inherited), _uninheritedCache.set(timingPoints, arr)), arr;
  }
  function getActiveTiming(timingPoints, timeMs) {
    let arr = getUninheritedTimingPoints(timingPoints);
    if (arr.length === 0 || arr[0].time > timeMs)
      return { beatLength: 500, tpTime: 0 };
    let lo = 0, hi = arr.length - 1;
    for (; lo < hi; ) {
      let mid = lo + hi + 1 >>> 1;
      arr[mid].time <= timeMs ? lo = mid : hi = mid - 1;
    }
    return { beatLength: arr[lo].beatLength, tpTime: arr[lo].time };
  }
  function drawRepeatArrow(ctx, cx, cy, angle, radius, color, images, timeMs, tpTime, beatLength) {
    let pulseScale = 1 + 0.3 * (1 - ((timeMs - tpTime) % beatLength + beatLength) % beatLength / beatLength);
    ctx.save(), ctx.translate(cx, cy), ctx.rotate(angle), ctx.scale(pulseScale, pulseScale);
    let arrow = skinImgScaled(images, "reversearrow");
    if (arrow) {
      let size = canonicalDiameter(arrow, radius) / 2;
      ctx.drawImage(arrow.bmp, -size, -size, size * 2, size * 2);
    } else {
      let size = radius * 0.68;
      ctx.beginPath(), ctx.moveTo(size, 0), ctx.lineTo(-size * 0.45, size * 0.6), ctx.lineTo(-size * 0.15, 0), ctx.lineTo(-size * 0.45, -size * 0.6), ctx.closePath(), ctx.fillStyle = "#ffffff", ctx.fill(), ctx.strokeStyle = color, ctx.lineWidth = 2, ctx.stroke();
    }
    ctx.restore();
  }
  function drawComboNumber(ctx, cx, cy, radius, number, skin, instafade) {
    if (number <= 0) return;
    let digits = String(number).split(""), { images } = skin, prefix = skin.config.hitCirclePrefix, hitCircleOverlap = skin.config.hitCircleOverlap, firstDigit = digits[0], digitBitmaps = digits.map(
      (d) => images.get(`${prefix}-${d}@2x.png`) ?? images.get(`${prefix}-${d}.png`)
    );
    if (digitBitmaps.every((b) => b !== void 0)) {
      let hc = skinImgScaled(images, "hitcircle"), scale;
      if (hc !== void 0 && !isBlankImage(hc.bmp)) {
        let hcNativeW = hc.bmp.width / hc.scale;
        scale = canonicalDiameter(hc, radius) / hcNativeW;
      } else
        scale = 2 * radius / 128;
      let sdImg = images.get(`${prefix}-${firstDigit}.png`), hdImg = images.get(`${prefix}-${firstDigit}@2x.png`), nativeH = sdImg?.height ?? (hdImg !== void 0 ? hdImg.height / 2 : digitBitmaps[0].height), fontScale = 0.8 * scale, targetH = instafade ? radius * 2 / hitCircleRatio(digitBitmaps[0]) : nativeH * fontScale, widths = digitBitmaps.map((b) => b.width * (targetH / b.height)), scaledOverlap = instafade ? hitCircleOverlap * (targetH / nativeH) : hitCircleOverlap * fontScale, advances = widths.map((w) => w - scaledOverlap), totalW = advances.slice(0, -1).reduce((s, a) => s + a, 0) + widths[widths.length - 1], x2 = cx - totalW / 2;
      for (let i2 = 0; i2 < digitBitmaps.length; i2++)
        ctx.drawImage(digitBitmaps[i2], x2, cy - targetH / 2, widths[i2], targetH), x2 += advances[i2];
    } else {
      let fontSize = Math.max(8, Math.round(radius * 0.9));
      ctx.font = `bold ${fontSize}px sans-serif`, ctx.textAlign = "center", ctx.textBaseline = "middle", ctx.lineWidth = Math.max(2, fontSize * 0.15), ctx.strokeStyle = "rgba(0,0,0,0.75)", ctx.strokeText(String(number), cx, cy), ctx.fillStyle = "#ffffff", ctx.fillText(String(number), cx, cy);
    }
  }
  function drawSpinner(ctx, images, timeMs, spinner, cumAngle, progress2, isCompleted, skin, bonusTimes) {
    let [cx, cy] = toCanvas(SPINNER_CENTER_X2, SPINNER_CENTER_Y2), SPINNER_SCALE = 0.624 * (720 / 480), topImage = images.get("spinner-top@2x.png") ?? images.get("spinner-top.png"), modern = !!topImage && topImage.width > 1;
    function resolve(stem) {
      if (modern && ["spinner-circle", "spinner-background", "spinner-metre"].includes(stem) || !modern && ["spinner-bottom", "spinner-top", "spinner-middle", "spinner-middle2", "spinner-glow"].includes(stem)) return;
      let hd = images.get(`${stem}@2x.png`);
      if (hd && hd.width > 1) return { bmp: hd, scale: SPINNER_SCALE / 2 };
      let sd = images.get(`${stem}.png`);
      if (sd && sd.width > 1) return { bmp: sd, scale: SPINNER_SCALE };
    }
    function drawAt(r, ax, ay, rotation = 0, extraScale = 1) {
      let w = r.bmp.width * r.scale * extraScale, h = r.bmp.height * r.scale * extraScale;
      rotation !== 0 ? (ctx.save(), ctx.translate(ax, ay), ctx.rotate(rotation), ctx.drawImage(r.bmp, -w / 2, -h / 2, w, h), ctx.restore()) : ctx.drawImage(r.bmp, ax - w / 2, ay - h / 2, w, h);
    }
    let completionScale = 0.8 + Math.min(1, progress2) * 0.2, bg = resolve("spinner-background");
    bg && drawAt(bg, 1280 / 2, 720 * (396.9 / 480));
    let glow = resolve("spinner-glow");
    glow && (ctx.save(), ctx.globalCompositeOperation = "lighter", drawAt(glow, cx, cy, 0, completionScale), ctx.restore());
    let bottom = resolve("spinner-bottom");
    bottom && drawAt(bottom, cx, cy, cumAngle / 3, completionScale);
    let top = resolve("spinner-top");
    top && drawAt(top, cx, cy, cumAngle * 0.5, completionScale);
    let middle2 = resolve("spinner-middle2");
    middle2 && drawAt(middle2, cx, cy, cumAngle, completionScale);
    let middle = resolve("spinner-middle");
    if (middle) {
      let t = Math.min(1, Math.max(0, (timeMs - spinner.time) / Math.max(1, spinner.endTime - spinner.time))), step = Math.round(t * 31);
      if (step > 0) {
        let chan = Math.round(255 * (1 - step / 31)), off = tintBitmap(middle.bmp, `rgb(255, ${chan}, ${chan})`), w = middle.bmp.width * middle.scale * completionScale, h = middle.bmp.height * middle.scale * completionScale;
        ctx.drawImage(off, cx - w / 2, cy - h / 2, w, h);
      } else
        drawAt(middle, cx, cy, 0, completionScale);
    }
    let circle = resolve("spinner-circle");
    circle && drawAt(circle, cx, cy, cumAngle, completionScale);
    let metre = resolve("spinner-metre");
    if (metre && progress2 > 0) {
      let w = metre.bmp.width * metre.scale, h = metre.bmp.height * metre.scale, x2 = cx - w / 2, y = cy - h / 2, clipH = h * Math.min(1, progress2);
      ctx.save(), ctx.beginPath(), ctx.rect(x2, y + h - clipH, w, clipH), ctx.clip(), ctx.drawImage(metre.bmp, x2, y, w, h), ctx.restore();
    }
    if (timeMs < spinner.endTime) {
      let dur = Math.max(1, spinner.endTime - spinner.time), elapsed = Math.max(0, timeMs - spinner.time), acScale = 1.9 - 1.8 * Math.min(1, elapsed / dur), ac = resolve("spinner-approachcircle");
      ac && drawAt(ac, cx, cy, 0, acScale);
    }
    if (isCompleted) {
      let clear = resolve("spinner-clear");
      clear && drawAt(clear, 1280 / 2, 720 * (230 / 768));
    } else if (timeMs >= spinner.time) {
      let spin = resolve("spinner-spin");
      spin && drawAt(spin, 1280 / 2, 720 * (582 / 768));
    }
    if (bonusTimes.length > 0) {
      let count = 0;
      for (let i2 = 0; i2 < bonusTimes.length && bonusTimes[i2] <= timeMs; i2++)
        count++;
      let age = count > 0 ? timeMs - bonusTimes[count - 1] : 1 / 0, BONUS_FADE_MS = 800, BONUS_SCALE_MS = 1e3;
      if (count > 0 && age < BONUS_FADE_MS) {
        let alpha = 1 - age / BONUS_FADE_MS, scale = 1 + 0.5 * Math.pow(1 - Math.min(1, age / BONUS_SCALE_MS), 5), bonusY = cy + 80 * (720 / 480);
        drawSpinnerBonusNumber(ctx, skin, cx, bonusY, count * 1e3, alpha, scale);
      }
    }
  }
  function drawSpinnerBonusNumber(ctx, skin, cx, cy, value, alpha, scale) {
    let prefix = skin.config.scorePrefix || "score", text = String(value), digitH = 720 * 0.05 * scale, glyph = (ch) => skin.images.get(`${prefix}-${ch}@2x.png`) ?? skin.images.get(`${prefix}-${ch}.png`), widths = [], totalW = 0;
    for (let ch of text) {
      let bmp = glyph(ch), w = bmp ? bmp.width / bmp.height * digitH : digitH * 0.55;
      widths.push(w), totalW += w;
    }
    ctx.save(), ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
    let x2 = cx - totalW / 2, y = cy - digitH / 2;
    for (let i2 = 0; i2 < text.length; i2++) {
      let ch = text.charAt(i2), bmp = glyph(ch), w = widths[i2];
      bmp ? ctx.drawImage(bmp, x2, y, w, digitH) : (ctx.font = `bold ${Math.round(digitH * 0.9)}px sans-serif`, ctx.textAlign = "left", ctx.textBaseline = "top", ctx.fillStyle = "#ffffff", ctx.fillText(ch, x2, y)), x2 += w;
    }
    ctx.restore();
  }
  function hexToRgba(hex, alpha) {
    let h = hex.replace("#", ""), r = parseInt(h.substring(0, 2), 16), g = parseInt(h.substring(2, 4), 16), b = parseInt(h.substring(4, 6), 16);
    return `rgba(${r},${g},${b},${alpha})`;
  }

  // replayviewer-reference/src/renderer/FollowpointRenderer.ts
  function toCanvas2(x2, y) {
    return [256 + x2 * 1.5, 84 + y * 1.5];
  }
  var PRE_EMPT = 800, LINE_DIST = 32, TRAIL_CAP = 5e3, HIT_FADE_IN = 400, HIT_FADE_OUT = 240, _artCache = /* @__PURE__ */ new WeakMap();
  function resolveFollowpointArt(images) {
    let cached = _artCache.get(images);
    if (cached !== void 0) return cached;
    let pickReal = (stem) => {
      let hd = images.get(`${stem}@2x.png`);
      if (hd && hd.width > 1) return { bitmap: hd, is2x: !0 };
      let sd = images.get(`${stem}.png`);
      return sd && sd.width > 1 ? { bitmap: sd, is2x: !1 } : null;
    }, frames = [];
    for (let i2 = 0; images.has(`followpoint-${i2}.png`) || images.has(`followpoint-${i2}@2x.png`); i2++) {
      let f = pickReal(`followpoint-${i2}`);
      f !== null && frames.push(f);
    }
    let result = null;
    if (frames.length > 0)
      result = { frames, frameDurMs: 1e3 / frames.length };
    else {
      let single = pickReal("followpoint");
      single !== null && (result = { frames: [single], frameDurMs: 1e3 });
    }
    return _artCache.set(images, result), result;
  }
  function startPosStacked(obj, radiusOsu, flipX, flipY) {
    if (obj.type === "spinner") return null;
    let shift = -obj.stackHeight * radiusOsu / 10;
    return { x: flipX(obj.x) + shift, y: flipY(obj.y) + shift };
  }
  function endPosStacked(obj, radiusOsu, flipX, flipY) {
    if (obj.type === "spinner") return null;
    if (obj.type === "circle") {
      let shift2 = -obj.stackHeight * radiusOsu / 10;
      return { x: flipX(obj.x) + shift2, y: flipY(obj.y) + shift2 };
    }
    let path = sampleSlider(obj), endPoint = obj.slides % 2 === 1 ? path[path.length - 1] : path[0], shift = -obj.stackHeight * radiusOsu / 10;
    return { x: flipX(endPoint.x) + shift, y: flipY(endPoint.y) + shift };
  }
  function objectEndTime(obj, beatmap) {
    return obj.type === "slider" ? obj.time + slideDurationMs(beatmap, obj) * obj.slides : obj.type === "spinner" ? obj.endTime : obj.time;
  }
  function drawFollowpoints(ctx, beatmap, skin, timeMs, modDiff) {
    let art = resolveFollowpointArt(skin.images);
    if (art === null) return;
    let radiusOsu = modDiff.circleRadiusPx, preempt = modDiff.preemptMs, fx = modDiff.flipX ? (x2) => 512 - x2 : (x2) => x2, fy = modDiff.flipY ? (y) => 384 - y : (y) => y, arScale = Math.min(1, preempt / 450), timeFadeIn = HIT_FADE_IN * arScale, timeFadeOut = HIT_FADE_OUT * arScale, objects2 = beatmap.hitObjects, firstIdx = 1, lastIdx = objects2.length - 1;
    if (objects2.length > 1) {
      let minTime = timeMs - timeFadeOut, maxTime = timeMs + preempt, lo = 1, hi = objects2.length;
      for (; lo < hi; ) {
        let mid = lo + hi >>> 1;
        objects2[mid].time < minTime ? lo = mid + 1 : hi = mid;
      }
      if (firstIdx = lo, firstIdx >= objects2.length || objects2[firstIdx].time > maxTime)
        lastIdx = firstIdx - 1;
      else {
        for (lo = firstIdx, hi = objects2.length - 1; lo < hi; ) {
          let mid = lo + hi + 1 >>> 1;
          objects2[mid].time <= maxTime ? lo = mid : hi = mid - 1;
        }
        lastIdx = lo;
      }
    }
    for (let i2 = firstIdx; i2 <= lastIdx; i2++) {
      let prev = objects2[i2 - 1], next = objects2[i2];
      if (prev.type === "spinner" || next.type === "spinner" || next.newCombo) continue;
      let prevTime = objectEndTime(prev, beatmap), nextTime = next.time, duration = nextTime - prevTime;
      if (duration <= 0) continue;
      let nextAppear = nextTime - preempt;
      if (timeMs < Math.max(prevTime - PRE_EMPT, nextAppear) || timeMs > nextTime + timeFadeOut) continue;
      let prevPos = endPosStacked(prev, radiusOsu, fx, fy), nextPos = startPosStacked(next, radiusOsu, fx, fy);
      if (prevPos === null || nextPos === null) continue;
      let dx = nextPos.x - prevPos.x, dy = nextPos.y - prevPos.y, distance = Math.hypot(dx, dy);
      if (distance < LINE_DIST * 1.5) continue;
      let rotation = Math.atan2(dy, dx), sizeFactor = radiusOsu / 64 * 1.5, startProgress = Math.max(LINE_DIST * 1.5, distance - TRAIL_CAP), endProgress = distance - LINE_DIST;
      for (let progress2 = startProgress; progress2 < endProgress; progress2 += LINE_DIST) {
        let t = progress2 / distance, tStart = Math.max(prevTime + t * duration - PRE_EMPT, nextAppear), tEnd = prevTime + t * duration;
        if (timeMs < tStart || timeMs > tEnd + timeFadeOut) continue;
        let alpha;
        if (timeMs < tStart + timeFadeIn ? alpha = (timeMs - tStart) / timeFadeIn : timeMs <= tEnd ? alpha = 1 : alpha = 1 - (timeMs - tEnd) / timeFadeOut, alpha <= 0) continue;
        let osuX = prevPos.x + dx * t, osuY = prevPos.y + dy * t, [cx, cy] = toCanvas2(osuX, osuY), n = art.frames.length, frameIdx = n === 1 ? 0 : (Math.floor(timeMs / art.frameDurMs) % n + n) % n, frame = art.frames[frameIdx], bmpDiv = frame.is2x ? 2 : 1, drawW = frame.bitmap.width / bmpDiv * sizeFactor, drawH = frame.bitmap.height / bmpDiv * sizeFactor;
        ctx.save(), ctx.globalAlpha = alpha, ctx.translate(cx, cy), ctx.rotate(rotation), ctx.drawImage(frame.bitmap, -drawW / 2, -drawH / 2, drawW, drawH), ctx.restore();
      }
    }
  }

  // replayviewer-reference/src/renderer/CursorRenderer.ts
  var _cumTimes = /* @__PURE__ */ new WeakMap();
  function getCumulativeTimes(frames) {
    let times = _cumTimes.get(frames);
    if (times === void 0) {
      times = new Array(frames.length);
      let acc = 0;
      for (let i2 = 0; i2 < frames.length; i2++)
        acc += frames[i2].timeDelta, times[i2] = acc;
      _cumTimes.set(frames, times);
    }
    return times;
  }
  var TRAIL_LENGTH = 10, CURSOR_RADIUS = 6, CURSOR_PX_PER_NATIVE = 1.5 / 1.6;
  function toCanvas3(x2, y) {
    return [256 + x2 * 1.5, 84 + y * 1.5];
  }
  function resolveCursorSprite(images, stem) {
    let hd = images.get(`${stem}@2x.png`);
    if (hd) return hd.width <= 1 && hd.height <= 1 ? void 0 : { bmp: hd, scale: 2 };
    let sd = images.get(`${stem}.png`);
    if (sd) return sd.width <= 1 && sd.height <= 1 ? void 0 : { bmp: sd, scale: 1 };
  }
  function drawSprite(ctx, s, cx, cy) {
    let w = s.bmp.width / s.scale * CURSOR_PX_PER_NATIVE, h = s.bmp.height / s.scale * CURSOR_PX_PER_NATIVE;
    ctx.drawImage(s.bmp, cx - w / 2, cy - h / 2, w, h);
  }
  function findFrameIndex(times, timeMs) {
    if (times.length === 0 || timeMs < times[0]) return -1;
    if (timeMs >= times[times.length - 1]) return times.length - 1;
    let lo = 0, hi = times.length - 2;
    for (; lo < hi; ) {
      let mid = lo + hi + 1 >> 1;
      times[mid] <= timeMs ? lo = mid : hi = mid - 1;
    }
    return lo;
  }
  function interpolateCursor(frames, times, timeMs) {
    let idx = findFrameIndex(times, timeMs);
    if (idx < 0) {
      let f = frames[0];
      return toCanvas3(f.x, f.y);
    }
    if (idx >= frames.length - 1) {
      let f = frames[frames.length - 1];
      return toCanvas3(f.x, f.y);
    }
    let t0 = times[idx], dt = times[idx + 1] - t0, frac = dt < 1e-6 ? 0 : (timeMs - t0) / dt, f0 = frames[idx], f1 = frames[idx + 1], x2 = f0.x + (f1.x - f0.x) * frac, y = f0.y + (f1.y - f0.y) * frac;
    return toCanvas3(x2, y);
  }
  function drawCursor(ctx, replay, timeMs, skin) {
    let { frames } = replay;
    if (frames.length === 0) return;
    let times = getCumulativeTimes(frames), idx = findFrameIndex(times, timeMs);
    if (idx < 0) return;
    let trailStart = Math.max(0, idx - TRAIL_LENGTH + 1), trail = skin ? resolveCursorSprite(skin.images, "cursortrail") : void 0;
    if (trail || !skin)
      for (let i2 = idx; i2 >= trailStart; i2--) {
        let age = idx - i2, alpha = (1 - age / TRAIL_LENGTH) * Math.max(0, 1 - (timeMs - times[i2]) / 180);
        if (alpha <= 0) continue;
        let [tx, ty] = toCanvas3(frames[i2].x, frames[i2].y);
        ctx.save(), trail ? (ctx.globalAlpha = alpha * 0.7, drawSprite(ctx, trail, tx, ty)) : (ctx.globalAlpha = alpha * 0.55, ctx.beginPath(), ctx.arc(tx, ty, CURSOR_RADIUS * (1 - age / (TRAIL_LENGTH * 1.5)), 0, Math.PI * 2), ctx.fillStyle = "#e879a0", ctx.fill()), ctx.restore();
      }
    let [cx, cy] = interpolateCursor(frames, times, timeMs), cursor = skin ? resolveCursorSprite(skin.images, "cursor") : void 0, cursorMiddle = skin ? resolveCursorSprite(skin.images, "cursormiddle") : void 0;
    if (cursor || cursorMiddle) {
      cursor && drawSprite(ctx, cursor, cx, cy), cursorMiddle && drawSprite(ctx, cursorMiddle, cx, cy);
      return;
    }
    ctx.save(), ctx.beginPath(), ctx.arc(cx, cy, CURSOR_RADIUS + 4, 0, Math.PI * 2), ctx.strokeStyle = "rgba(232, 121, 160, 0.4)", ctx.lineWidth = 3, ctx.stroke(), ctx.restore(), ctx.save(), ctx.beginPath(), ctx.arc(cx, cy, CURSOR_RADIUS, 0, Math.PI * 2), ctx.fillStyle = "#e879a0", ctx.fill(), ctx.beginPath(), ctx.arc(cx, cy, CURSOR_RADIUS * 0.4, 0, Math.PI * 2), ctx.fillStyle = "#ffffff", ctx.fill(), ctx.restore();
  }

  // replayviewer-reference/src/renderer/JudgementRenderer.ts
  function toCanvas4(x2, y) {
    return [256 + x2 * 1.5, 84 + y * 1.5];
  }
  var RESULT_FADE_IN = 120, POST_EMPT = 500, RESULT_FADE_OUT = 600, TOTAL_MS = POST_EMPT + RESULT_FADE_OUT, MISS_Y_START = -5, MISS_Y_END = 40, MISS_ROT_RANGE = 0.3, MISS_ROT_CENTER = 0.15, LEGACY_TAIKO_FADE_IN_MS = 120, LEGACY_TAIKO_FADE_OUT_DELAY_MS = 500, LEGACY_TAIKO_FADE_OUT_MS = 600, LEGACY_TAIKO_TOTAL_MS = LEGACY_TAIKO_FADE_OUT_DELAY_MS + LEGACY_TAIKO_FADE_OUT_MS, LEGACY_TAIKO_ANIM_TOTAL_MS = 1e3, LEGACY_TAIKO_MISS_SCALE_MS = 100, LEGACY_TAIKO_MISS_SCALE_START = 1.6, LEGACY_TAIKO_MISS_SCALE_END = 1, LEGACY_TAIKO_MISS_Y_START_PX = -5, LEGACY_TAIKO_MISS_Y_END_PX = 75, LEGACY_TAIKO_MISS_ROT_MAX_RAD = 8.6 * Math.PI / 180;
  function clamp01(t) {
    return t <= 0 ? 0 : t >= 1 ? 1 : t;
  }
  function inQuad(t) {
    let x2 = clamp01(t);
    return x2 * x2;
  }
  function legacyTaikoFade(age) {
    return age < LEGACY_TAIKO_FADE_IN_MS ? age / LEGACY_TAIKO_FADE_IN_MS : age < LEGACY_TAIKO_FADE_OUT_DELAY_MS ? 1 : 1 - (age - LEGACY_TAIKO_FADE_OUT_DELAY_MS) / LEGACY_TAIKO_FADE_OUT_MS;
  }
  function legacyTaikoHitScale(age) {
    return age < 96 ? 0.6 + (1.1 - 0.6) * (age / 96) : age < 120 ? 1.1 : age < 144 ? 1.1 + (0.9 - 1.1) * ((age - 120) / 24) : age < 168 ? 0.95 + (1 - 0.95) * ((age - 144) / 24) : 1;
  }
  var SKIN_STEMS = {
    300: ["hit300", "hit300-0"],
    100: ["hit100", "hit100-0"],
    50: ["hit50", "hit50-0"],
    0: ["hit0", "hit0-0"]
  }, TAIKO_SKIN_STEMS = {
    300: ["taiko-hit300"],
    100: ["taiko-hit100"],
    0: ["taiko-hit0"]
  }, TAIKO_STRONG_STEMS = {
    300: ["taiko-hit300k", "taiko-hit300"],
    100: ["taiko-hit100k", "taiko-hit100"],
    0: ["taiko-hit0"]
  }, TAIKO_STD_FALLBACK = {
    300: ["hit300", "hit300-0"],
    100: ["hit100", "hit100-0"],
    0: ["hit0", "hit0-0"]
  };
  function lookupStem(images, stem) {
    return images.get(`${stem}@2x.png`) ?? images.get(`${stem}.png`);
  }
  function lookupStemNatural(images, stem) {
    let at2x = images.get(`${stem}@2x.png`);
    if (at2x !== void 0 && at2x.width > 1) return { bitmap: at2x, pixelScale: 0.5 };
    let at1x = images.get(`${stem}.png`);
    if (at1x !== void 0 && at1x.width > 1) return { bitmap: at1x, pixelScale: 1 };
  }
  function isStemSuppressed(images, stem) {
    let at2x = images.get(`${stem}@2x.png`);
    if (at2x !== void 0 && at2x.width === 1) return !0;
    let at1x = images.get(`${stem}.png`);
    return at1x !== void 0 && at1x.width === 1;
  }
  function resolveStemFrames(images, stem) {
    let frames = [];
    for (let i2 = 0; ; i2++) {
      let f = lookupStemNatural(images, `${stem}-${i2}`);
      if (f === void 0) {
        if (isStemSuppressed(images, `${stem}-${i2}`)) return [];
        break;
      }
      frames.push(f);
    }
    if (frames.length > 0) return frames;
    let single = lookupStemNatural(images, stem);
    return single !== void 0 ? [single] : [];
  }
  function resolveStdJudgementSprite(images, judgement) {
    let stems = SKIN_STEMS[judgement];
    if (stems)
      for (let stem of stems) {
        let sp = lookupStemNatural(images, stem);
        if (sp !== void 0) return sp;
      }
  }
  function resolveJudgementImage(images, judgement, taiko, strong) {
    if (taiko) {
      let taikoStems = (strong ? TAIKO_STRONG_STEMS : TAIKO_SKIN_STEMS)[judgement] ?? [], suppressed = !1;
      for (let stem of taikoStems) {
        let bm = lookupStem(images, stem);
        if (bm !== void 0) {
          if (bm.width > 1) return bm;
          suppressed = !0;
        }
      }
      if (suppressed) return;
      for (let stem of TAIKO_STD_FALLBACK[judgement] ?? []) {
        let bm = lookupStem(images, stem);
        if (bm !== void 0 && bm.width > 1) return bm;
      }
      return;
    }
    let stems = SKIN_STEMS[judgement];
    if (stems)
      for (let stem of stems) {
        let bm = lookupStem(images, stem);
        if (bm !== void 0 && bm.width > 1) return bm;
      }
  }
  function resolveTaikoPopupFrames(images, judgement, strong) {
    let taikoStems = (strong ? TAIKO_STRONG_STEMS : TAIKO_SKIN_STEMS)[judgement] ?? [], suppressed = !1;
    for (let stem of taikoStems) {
      let frames = resolveStemFrames(images, stem);
      if (frames.length > 0) return frames;
      isStemSuppressed(images, stem) && (suppressed = !0);
    }
    return suppressed ? null : [];
  }
  var LABEL = {
    300: "300",
    100: "100",
    50: "50",
    0: "\u2717"
  }, COLOR = {
    300: "#ffff44",
    100: "#44ccff",
    50: "#88ff88",
    0: "#ff5555"
  }, FONT_SIZE = {
    300: 22,
    100: 20,
    50: 18,
    0: 26
  }, IMAGE_SIZE = 128, OBJECT_DIAMETER_PX2 = 128;
  function bounceScale(age) {
    let a = RESULT_FADE_IN * 0.8, b = RESULT_FADE_IN, c = RESULT_FADE_IN * 1.2, d = RESULT_FADE_IN * 1.4;
    return age < a ? 0.6 + (1.1 - 0.6) * (age / a) : age < b ? 1.1 : age < c ? 1.1 + (0.9 - 1.1) * ((age - b) / (c - b)) : age < d ? 0.9 + (1 - 0.9) * ((age - c) / (d - c)) : 1;
  }
  function missRotationSeed(time) {
    let x2 = Math.sin(time * 0.1234567) * 43758.5453;
    return (x2 - Math.floor(x2)) * MISS_ROT_RANGE - MISS_ROT_CENTER;
  }
  function drawJudgements(ctx, results, timeMs, skin, mode = "std", circleRadiusOsuPx) {
    let isTaiko = mode === "taiko";
    for (let result of results) {
      if (isTaiko) {
        if (result.comboIgnore === !0) continue;
      } else if (result.isSliderSub === !0 || result.judgement === 300) continue;
      let displayJudgement = result.judgement, popupTime = result.displayTime ?? result.time, age = timeMs - popupTime, lifetime = isTaiko ? LEGACY_TAIKO_TOTAL_MS : TOTAL_MS;
      if (age < 0 || age > lifetime) continue;
      let isMissDisplay = displayJudgement === 0, [cx, cy] = isTaiko ? [result.x, result.y] : toCanvas4(result.x, result.y), alpha, scale, x2 = cx, y = cy, rotation = 0, taikoFrames2;
      isTaiko && skin && (taikoFrames2 = resolveTaikoPopupFrames(skin.images, displayJudgement, result.strong === !0));
      let isTaikoAnim = isTaiko && taikoFrames2 !== void 0 && taikoFrames2 !== null && taikoFrames2.length > 1;
      if (isTaiko)
        if (alpha = legacyTaikoFade(age), isTaikoAnim)
          scale = 1;
        else if (isMissDisplay) {
          scale = age >= LEGACY_TAIKO_MISS_SCALE_MS ? LEGACY_TAIKO_MISS_SCALE_END : LEGACY_TAIKO_MISS_SCALE_START + (LEGACY_TAIKO_MISS_SCALE_END - LEGACY_TAIKO_MISS_SCALE_START) * inQuad(age / LEGACY_TAIKO_MISS_SCALE_MS);
          let yu = clamp01(age / LEGACY_TAIKO_TOTAL_MS);
          y += LEGACY_TAIKO_MISS_Y_START_PX + (LEGACY_TAIKO_MISS_Y_END_PX - LEGACY_TAIKO_MISS_Y_START_PX) * (yu * yu);
          let r = missRotationSeed(result.time) * (LEGACY_TAIKO_MISS_ROT_MAX_RAD / MISS_ROT_CENTER);
          if (age < LEGACY_TAIKO_FADE_IN_MS)
            rotation = r * (age / LEGACY_TAIKO_FADE_IN_MS);
          else {
            let ru = clamp01(
              (age - LEGACY_TAIKO_FADE_IN_MS) / (LEGACY_TAIKO_TOTAL_MS - LEGACY_TAIKO_FADE_IN_MS)
            );
            rotation = r + r * (ru * ru);
          }
        } else
          scale = legacyTaikoHitScale(age);
      else if (age < RESULT_FADE_IN ? alpha = age / RESULT_FADE_IN : age < POST_EMPT ? alpha = 1 : alpha = 1 - (age - POST_EMPT) / RESULT_FADE_OUT, scale = bounceScale(age), isMissDisplay) {
        y = cy + MISS_Y_START + (MISS_Y_END - MISS_Y_START) * (age / TOTAL_MS);
        let r = missRotationSeed(result.time);
        age < RESULT_FADE_IN ? rotation = r * (age / RESULT_FADE_IN) : rotation = r + r * ((age - RESULT_FADE_IN) / (TOTAL_MS - RESULT_FADE_IN));
      }
      ctx.save(), ctx.globalAlpha = Math.max(0, Math.min(1, alpha)), ctx.translate(x2, y), rotation !== 0 && ctx.rotate(rotation), ctx.scale(scale, scale);
      let strong = isTaiko && result.strong === !0;
      if (isTaiko && taikoFrames2 !== void 0 && taikoFrames2 !== null && taikoFrames2.length > 0) {
        let frameIdx = 0;
        if (taikoFrames2.length > 1) {
          let frameLen = LEGACY_TAIKO_ANIM_TOTAL_MS / taikoFrames2.length;
          frameIdx = Math.min(taikoFrames2.length - 1, Math.max(0, Math.floor(age / frameLen)));
        }
        let sp = taikoFrames2[frameIdx], drawW = sp.bitmap.width * sp.pixelScale, drawH = sp.bitmap.height * sp.pixelScale;
        ctx.drawImage(sp.bitmap, -drawW / 2, -drawH / 2, drawW, drawH);
      } else if (!(isTaiko && taikoFrames2 === null)) {
        let burst;
        if (isTaiko) {
          let bitmap = skin ? resolveJudgementImage(skin.images, displayJudgement, !0, strong) : void 0;
          if (bitmap !== void 0) {
            let aspect = bitmap.width / bitmap.height;
            burst = {
              bitmap,
              drawW: aspect >= 1 ? IMAGE_SIZE : IMAGE_SIZE * aspect,
              drawH: aspect >= 1 ? IMAGE_SIZE / aspect : IMAGE_SIZE
            };
          }
        } else {
          let sp = skin ? resolveStdJudgementSprite(skin.images, displayJudgement) : void 0;
          if (sp !== void 0 && circleRadiusOsuPx !== void 0) {
            let k = 2 * circleRadiusOsuPx * 1.5 / OBJECT_DIAMETER_PX2;
            burst = {
              bitmap: sp.bitmap,
              drawW: sp.bitmap.width * sp.pixelScale * k,
              drawH: sp.bitmap.height * sp.pixelScale * k
            };
          }
        }
        if (burst !== void 0)
          ctx.drawImage(burst.bitmap, -burst.drawW / 2, -burst.drawH / 2, burst.drawW, burst.drawH);
        else {
          let label = LABEL[displayJudgement] ?? "?", color = COLOR[displayJudgement] ?? "#ffffff", fontSize = FONT_SIZE[displayJudgement] ?? 20;
          ctx.font = `bold ${fontSize}px sans-serif`, ctx.textAlign = "center", ctx.textBaseline = "middle", ctx.strokeStyle = "rgba(0,0,0,0.7)", ctx.lineWidth = 3, ctx.strokeText(label, 0, 0), ctx.fillStyle = color, ctx.fillText(label, 0, 0);
        }
      }
      ctx.restore();
    }
  }

  // replayviewer-reference/src/renderer/KeyOverlayRenderer.ts
  var KEY_DEFS = [
    { bit: 4, exclude: 0, pressedColor: "#ffde00" },
    { bit: 8, exclude: 0, pressedColor: "#ffde00" },
    { bit: 1, exclude: 4, pressedColor: "#f8009e" },
    { bit: 2, exclude: 8, pressedColor: "#f8009e" }
  ], _cumTimes2 = /* @__PURE__ */ new WeakMap();
  function getCumulativeTimes2(frames) {
    let times = _cumTimes2.get(frames);
    if (times === void 0) {
      times = new Array(frames.length);
      let acc = 0;
      for (let i2 = 0; i2 < frames.length; i2++)
        acc += frames[i2].timeDelta, times[i2] = acc;
      _cumTimes2.set(frames, times);
    }
    return times;
  }
  function findFrameIndex2(times, timeMs) {
    if (times.length === 0 || timeMs < times[0]) return -1;
    if (timeMs >= times[times.length - 1]) return times.length - 1;
    let lo = 0, hi = times.length - 2;
    for (; lo < hi; ) {
      let mid = lo + hi + 1 >> 1;
      times[mid] <= timeMs ? lo = mid : hi = mid - 1;
    }
    return lo;
  }
  var _timelines = /* @__PURE__ */ new WeakMap(), _pressCounts = /* @__PURE__ */ new WeakMap(), PRESS_ANIM_MS = 100;
  function outQuad(t) {
    let u = 1 - t;
    return 1 - u * u;
  }
  function buildKeyTimelines(times, keyCount, activeAt) {
    let n = times.length, timelines = [], counts = [];
    for (let k = 0; k < keyCount; k++)
      timelines.push([]), counts.push(new Array(n));
    let running = new Array(keyCount).fill(0), prev = new Array(keyCount).fill(!1);
    for (let i2 = 0; i2 < n; i2++) {
      let t = times[i2];
      for (let k = 0; k < keyCount; k++) {
        let wasActive = prev[k], isActive = activeAt(i2, k);
        if (wasActive !== isActive) {
          let tl = timelines[k], p = tl.length > 0 ? tl[tl.length - 1] : null, scaleAt = 1, tintAt = 0;
          if (p !== null) {
            let u = Math.min(1, (t - p.time) / PRESS_ANIM_MS), e = outQuad(u), targetScale = p.isPress ? 0.8 : 1, targetTint = p.isPress ? 1 : 0;
            scaleAt = p.scaleAt + (targetScale - p.scaleAt) * e, tintAt = p.tintAt + (targetTint - p.tintAt) * e;
          }
          tl.push({ time: t, isPress: isActive, scaleAt, tintAt });
        }
        !wasActive && isActive && (running[k] = running[k] + 1), counts[k][i2] = running[k], prev[k] = isActive;
      }
    }
    return { timelines, counts };
  }
  function buildTimelines(frames) {
    let times = getCumulativeTimes2(frames), { timelines, counts } = buildKeyTimelines(times, KEY_DEFS.length, (i2, k) => {
      let def = KEY_DEFS[k], keys2 = frames[i2].keys;
      return (keys2 & def.bit) !== 0 && (keys2 & def.exclude) === 0;
    });
    return {
      timelines,
      counts
    };
  }
  function getTimelines(frames) {
    let tl = _timelines.get(frames);
    if (tl === void 0) {
      let built = buildTimelines(frames);
      _timelines.set(frames, built.timelines), _pressCounts.set(frames, built.counts), tl = built.timelines;
    }
    return tl;
  }
  function getPressCounts(frames) {
    let c = _pressCounts.get(frames);
    if (c === void 0) {
      let built = buildTimelines(frames);
      _timelines.set(frames, built.timelines), _pressCounts.set(frames, built.counts), c = built.counts;
    }
    return c;
  }
  function findEventBefore(events, timeMs) {
    if (events.length === 0 || timeMs < events[0].time) return -1;
    if (timeMs >= events[events.length - 1].time) return events.length - 1;
    let lo = 0, hi = events.length - 2;
    for (; lo < hi; ) {
      let mid = lo + hi + 1 >> 1;
      events[mid].time <= timeMs ? lo = mid : hi = mid - 1;
    }
    return lo;
  }
  function computeKeyState(events, timeMs) {
    let idx = findEventBefore(events, timeMs);
    if (idx < 0) return { pressed: !1, scale: 1, tint: 0 };
    let ev = events[idx], u = Math.min(1, (timeMs - ev.time) / PRESS_ANIM_MS), e = outQuad(u), targetScale = ev.isPress ? 0.8 : 1, targetTint = ev.isPress ? 1 : 0;
    return {
      pressed: ev.isPress,
      scale: ev.scaleAt + (targetScale - ev.scaleAt) * e,
      tint: ev.tintAt + (targetTint - ev.tintAt) * e
    };
  }
  function skinAsset(images, stem) {
    if (images === void 0) return null;
    let hd = images.get(`${stem}@2x.png`);
    if (hd !== void 0) return { bmp: hd, div: 2 };
    let sd = images.get(`${stem}.png`);
    return sd !== void 0 ? { bmp: sd, div: 1 } : null;
  }
  var _tintCache2 = /* @__PURE__ */ new WeakMap();
  function tintBitmap2(bitmap, color) {
    let m = _tintCache2.get(bitmap);
    m === void 0 && (m = /* @__PURE__ */ new Map(), _tintCache2.set(bitmap, m));
    let cached = m.get(color);
    if (cached !== void 0) return cached;
    let { width: w, height: h } = bitmap, osc = new OffscreenCanvas(w, h), oc = osc.getContext("2d");
    return oc.drawImage(bitmap, 0, 0), oc.globalCompositeOperation = "multiply", oc.fillStyle = color, oc.fillRect(0, 0, w, h), oc.globalCompositeOperation = "destination-in", oc.drawImage(bitmap, 0, 0), m.set(color, osc), osc;
  }
  var CANVAS_W3 = 1280, CANVAS_H3 = 720, VIRTUAL_H = 768, S2 = CANVAS_H3 / VIRTUAL_H, PANEL_TOP_V = VIRTUAL_H / 2 - 64, PANEL_TOP = PANEL_TOP_V * S2, KEY_FIRST_OFF_V = 30.4, KEY_SPACING_V = 47.2, KEY_INSET_V = 24, BG_LENGTH_SCALE = 1.05, COUNT_TEXT_HEIGHT_V = 16, COUNT_OVERLAP_V = 1.6;
  function drawBackgroundFallback(ctx) {
    let w = 90 * S2, h = 193 * BG_LENGTH_SCALE * S2, x2 = CANVAS_W3 - w, y = PANEL_TOP;
    ctx.fillStyle = "rgba(0, 0, 0, 0.55)", ctx.fillRect(x2, y, w, h);
  }
  function drawKeyFallback(ctx, cx, cy, size, tint, pressedColor) {
    let r = size / 2;
    ctx.save(), ctx.beginPath();
    let cr = size * 0.18;
    ctx.moveTo(cx - r + cr, cy - r), ctx.lineTo(cx + r - cr, cy - r), ctx.quadraticCurveTo(cx + r, cy - r, cx + r, cy - r + cr), ctx.lineTo(cx + r, cy + r - cr), ctx.quadraticCurveTo(cx + r, cy + r, cx + r - cr, cy + r), ctx.lineTo(cx - r + cr, cy + r), ctx.quadraticCurveTo(cx - r, cy + r, cx - r, cy + r - cr), ctx.lineTo(cx - r, cy - r + cr), ctx.quadraticCurveTo(cx - r, cy - r, cx - r + cr, cy - r), ctx.closePath(), ctx.fillStyle = "#ffffff", ctx.fill(), tint > 0 && (ctx.fillStyle = pressedColor, ctx.globalAlpha = tint, ctx.fill()), ctx.restore();
  }
  function drawCount(ctx, images, scorePrefix, count, cx, cy, heightCanvas, overlapCanvas) {
    let text = String(count), digits = Array.from(text), bmps = [], allBitmap = !0;
    for (let d of digits) {
      let asset = skinAsset(images, `scoreentry-${d}`) ?? skinAsset(images, `${scorePrefix}-${d}`);
      if (asset === null) {
        allBitmap = !1;
        break;
      }
      bmps.push(asset.bmp);
    }
    if (allBitmap) {
      let widths = bmps.map((b) => b.width / b.height * heightCanvas), totalW = widths.reduce((s, w) => s + w, 0) - overlapCanvas * (digits.length - 1), x2 = cx - totalW / 2, y = cy - heightCanvas / 2;
      for (let i2 = 0; i2 < digits.length; i2++)
        ctx.drawImage(bmps[i2], x2, y, widths[i2], heightCanvas), x2 += widths[i2] - overlapCanvas;
      return;
    }
    ctx.save(), ctx.font = `bold ${Math.round(heightCanvas * 0.85)}px sans-serif`, ctx.textAlign = "center", ctx.textBaseline = "middle", ctx.fillStyle = "#000000", ctx.fillText(text, cx, cy), ctx.restore();
  }
  function drawKeyPanel(ctx, states, skin) {
    let images = skin?.images, bgAsset = skinAsset(images, "inputoverlay-background");
    if (bgAsset !== null) {
      let nw = bgAsset.bmp.width / bgAsset.div, nh = bgAsset.bmp.height / bgAsset.div, w = nw * S2, h = nh * S2;
      ctx.save(), ctx.translate(CANVAS_W3, PANEL_TOP), ctx.rotate(Math.PI / 2), ctx.scale(BG_LENGTH_SCALE, 1), ctx.drawImage(bgAsset.bmp, 0, 0, w, h), ctx.restore();
    } else
      drawBackgroundFallback(ctx);
    let keyAsset = skinAsset(images, "inputoverlay-key"), keyNativeW = keyAsset !== null ? keyAsset.bmp.width / keyAsset.div : 46, keyNativeH = keyAsset !== null ? keyAsset.bmp.height / keyAsset.div : 46, keyCanvasW = keyNativeW * S2, keyCanvasH = keyNativeH * S2, cx = CANVAS_W3 - KEY_INSET_V * S2, scorePrefix = skin?.config.scorePrefix ?? "score";
    for (let k = 0; k < states.length; k++) {
      let st = states[k], cy = PANEL_TOP + (KEY_FIRST_OFF_V + k * KEY_SPACING_V) * S2;
      if (ctx.save(), ctx.translate(cx, cy), ctx.scale(st.scale, st.scale), keyAsset !== null) {
        let x2 = -keyCanvasW / 2, y = -keyCanvasH / 2;
        ctx.drawImage(keyAsset.bmp, x2, y, keyCanvasW, keyCanvasH), st.tint > 0 && (ctx.save(), ctx.globalAlpha = st.tint, ctx.drawImage(tintBitmap2(keyAsset.bmp, st.pressedColor), x2, y, keyCanvasW, keyCanvasH), ctx.restore());
      } else
        drawKeyFallback(ctx, 0, 0, keyCanvasW, st.tint, st.pressedColor);
      drawCount(ctx, images, scorePrefix, st.count, 0, 0, COUNT_TEXT_HEIGHT_V * S2, COUNT_OVERLAP_V * S2), ctx.restore();
    }
  }
  function drawKeyOverlay(ctx, replay, timeMs, skin) {
    let { frames } = replay;
    if (frames.length === 0) return;
    let times = getCumulativeTimes2(frames), idx = findFrameIndex2(times, timeMs), timelines = getTimelines(frames), counts = getPressCounts(frames), states = [];
    for (let k = 0; k < KEY_DEFS.length; k++) {
      let { scale, tint } = computeKeyState(timelines[k], timeMs), count = idx >= 0 ? counts[k][idx] ?? 0 : 0;
      states.push({ scale, tint, count, pressedColor: KEY_DEFS[k].pressedColor });
    }
    drawKeyPanel(ctx, states, skin);
  }
  var CATCH_KEY_COLORS = ["#ffde00", "#ffde00", "#f8009e"], _catchTimelines = /* @__PURE__ */ new WeakMap(), _catchCounts = /* @__PURE__ */ new WeakMap(), _catchTimes = /* @__PURE__ */ new WeakMap();
  function buildCatchData(path) {
    let times = new Array(path.length);
    for (let i2 = 0; i2 < path.length; i2++) times[i2] = path[i2].time;
    let { timelines, counts } = buildKeyTimelines(times, 3, (i2, k) => {
      if (k === 2) return path[i2].dash;
      if (i2 >= path.length - 1) return !1;
      let dx = path[i2 + 1].x - path[i2].x;
      return k === 0 ? dx < 0 : dx > 0;
    });
    return {
      timelines,
      counts,
      times
    };
  }
  function getCatchData(path) {
    let cached = _catchTimelines.get(path);
    if (cached === void 0) {
      let built = buildCatchData(path);
      return _catchTimelines.set(path, built.timelines), _catchCounts.set(path, built.counts), _catchTimes.set(path, built.times), built;
    }
    return { timelines: cached, counts: _catchCounts.get(path), times: _catchTimes.get(path) };
  }
  function drawCatchKeyOverlay(ctx, path, timeMs, skin) {
    if (path.length === 0) return;
    let { timelines, counts, times } = getCatchData(path), idx = findFrameIndex2(times, timeMs), states = [];
    for (let k = 0; k < 3; k++) {
      let { scale, tint } = computeKeyState(timelines[k], timeMs), count = idx >= 0 ? counts[k][idx] ?? 0 : 0;
      states.push({ scale, tint, count, pressedColor: CATCH_KEY_COLORS[k] });
    }
    drawKeyPanel(ctx, states, skin);
  }

  // replayviewer-reference/src/utils/scoreProcessor.ts
  function roundToEven(x2) {
    let floor = Math.floor(x2), diff = x2 - floor;
    return diff < 0.5 ? floor : diff > 0.5 ? floor + 1 : floor % 2 === 0 ? floor : floor + 1;
  }
  function computeDifficultyMultiplier(beatmap) {
    let hos = beatmap.hitObjects;
    if (hos.length === 0) return 2;
    let first = hos[0].time, lastEnd = first;
    for (let o of hos) {
      let end = o.time;
      o.type === "spinner" ? end = o.endTime : o.type === "slider" && (end = o.time + slideDurationMs(beatmap, o) * o.slides), end > lastEnd && (lastEnd = end);
    }
    let breakMs = beatmap.breaks.reduce((sum2, b) => sum2 + Math.max(
      0,
      Math.min(lastEnd, b.endTime) - Math.max(first, b.startTime)
    ), 0), drainSec = Math.max(1, Math.trunc((lastEnd - first - breakMs) / 1e3)), density = Math.min(16, Math.max(0, hos.length / drainSec * 8)), fr = Math.fround, sum = fr(beatmap.hpDrainRate) + fr(beatmap.overallDifficulty) + fr(beatmap.circleSize) + fr(density);
    return Math.max(2, Math.min(7, roundToEven(sum / 38 * 5)));
  }
  var MOD_MULTIPLIERS = [
    [1, 0.5],
    // NoFail
    [2, 0.5],
    // Easy
    [256, 0.3],
    // HalfTime
    [8, 1.06],
    // Hidden
    [16, 1.06],
    // HardRock
    [64, 1.12],
    // DoubleTime (NC shares DT's bit)
    [1024, 1.12],
    // Flashlight
    [4096, 0.9],
    // SpunOut
    [128, 0],
    // Relax
    [8192, 0]
    // Autopilot
  ];
  function computeModMultiplier(mods) {
    let m = 1;
    for (let [bit, val] of MOD_MULTIPLIERS)
      (mods & bit) !== 0 && (m *= val);
    return m;
  }
  function rateAdjustScoreMultiplier(speed) {
    let offset = Math.trunc(speed * 10) / 10 - 1;
    return speed >= 1 ? 1 + offset / 5 : 0.6 + offset;
  }
  function hasDefaultConfig(mod) {
    return mod.settings === void 0 || Object.keys(mod.settings).length === 0;
  }
  function computeTaikoModMultiplierV2(lazerMods) {
    let m = 1;
    for (let mod of lazerMods)
      switch (mod.acronym) {
        case "NF":
          m *= 0.5;
          break;
        case "EZ":
          m *= 0.5;
          break;
        case "HD":
          m *= hasDefaultConfig(mod) ? 1.06 : 1;
          break;
        case "HR":
          m *= hasDefaultConfig(mod) ? 1.06 : 1;
          break;
        case "FL":
          m *= hasDefaultConfig(mod) ? 1.12 : 1;
          break;
        case "DT":
        case "NC": {
          let sc = mod.settings?.speed_change;
          m *= rateAdjustScoreMultiplier(typeof sc == "number" ? sc : 1.5);
          break;
        }
        case "HT":
        case "DC": {
          let sc = mod.settings?.speed_change;
          m *= rateAdjustScoreMultiplier(typeof sc == "number" ? sc : 0.75);
          break;
        }
      }
    return m;
  }
  function computeGrade(c300, c100, c50, miss, mods) {
    let total = c300 + c100 + c50 + miss;
    if (total === 0) return "D";
    let r300 = c300 / total, r50 = c50 / total, g;
    if (c300 === total ? g = "SS" : r300 > 0.9 && r50 < 0.01 && miss === 0 ? g = "S" : r300 > 0.8 && miss === 0 || r300 > 0.9 ? g = "A" : r300 > 0.7 && miss === 0 || r300 > 0.8 ? g = "B" : r300 > 0.6 ? g = "C" : g = "D", (mods & 1032) !== 0) {
      if (g === "S") return "SH";
      if (g === "SS") return "SSH";
    }
    return g;
  }
  function buildSliderSubKinds(beatmap, isLazer) {
    let m = /* @__PURE__ */ new Map();
    for (let i2 = 0; i2 < beatmap.hitObjects.length; i2++) {
      let obj = beatmap.hitObjects[i2];
      if (obj.type !== "slider") continue;
      let slideDur = slideDurationMs(beatmap, obj), ticks = isLazer ? sliderTickTimesLazer(beatmap, obj, slideDur) : sliderTickTimes(beatmap, obj, slideDur), events = [];
      for (let t of ticks) events.push({ t, kind: "tick" });
      for (let edge = 1; edge < obj.slides; edge++)
        events.push({ t: obj.time + slideDur * edge, kind: "repeat" });
      events.sort((a, b) => a.t - b.t);
      let kinds = events.map((e) => e.kind);
      kinds.push("tail"), m.set(i2, kinds);
    }
    return m;
  }
  function stableSpinnerSpinScore(od, durationMs, totalRad) {
    let req = stableSpinnerRequirementHalfSpins(od, durationMs), halfSpins = Math.floor(totalRad / Math.PI), score = 0;
    for (let c = 2; c <= halfSpins; c++)
      c > req + 3 && (c - (req + 3)) % 2 === 0 ? score += 1100 : c % 2 === 0 && (score += 100);
    return score;
  }
  function lazerSpinnerBonusPortion(od, durationMs, totalRad) {
    let req = lazerSpinnerRequirementFullSpins(od, durationMs), maxBonus = lazerSpinnerMaxBonusSpins(od, durationMs), spins = Math.floor(totalRad / (2 * Math.PI)), small = Math.min(spins, req + 2), large = Math.max(0, Math.min(spins - req - 2, maxBonus));
    return small * 10 + large * 50;
  }
  function computeScoreTimeline(results, beatmap, modDiff) {
    return modDiff.isLazer || modDiff.mods & 1 << 29 ? computeScoreV3Timeline(results, beatmap, modDiff) : computeScoreV1Timeline(results, beatmap, modDiff);
  }
  function computeScoreV1Timeline(results, beatmap, modDiff) {
    let diffMult = computeDifficultyMultiplier(beatmap), modMult = computeModMultiplier(modDiff.mods), subKinds = buildSliderSubKinds(beatmap, !1), events = [], subCursor = /* @__PURE__ */ new Map();
    for (let r of results) {
      let objIdx = r.objectIndex, obj = beatmap.hitObjects[objIdx];
      if (r.isSliderSub === !0) {
        let idx = subCursor.get(objIdx) ?? 0;
        subCursor.set(objIdx, idx + 1);
        let kind = subKinds.get(objIdx)?.[idx] ?? "tick";
        r.judgement !== 0 ? events.push({
          time: r.time,
          kind: "raw",
          value: kind === "tick" ? 10 : 30,
          combo: "increment",
          counts: null
        }) : events.push({
          time: r.time,
          kind: "raw",
          value: 0,
          combo: kind === "tail" ? "hold" : "reset",
          counts: null
        });
        continue;
      }
      if (obj.type === "slider") {
        let headHit = !r.comboBreak, tailTime = r.displayTime ?? r.time;
        if (events.push({
          time: r.time,
          kind: "raw",
          value: headHit ? 30 : 0,
          combo: headHit ? "increment" : "reset",
          counts: null
        }), r.judgement === 0)
          events.push({ time: tailTime, kind: "scaled", value: 0, combo: "hold", counts: 0 });
        else {
          let stdJ = r.judgement;
          events.push({
            time: tailTime,
            kind: "scaled",
            value: stdJ,
            combo: "hold",
            counts: stdJ
          });
        }
        continue;
      }
      if (r.judgement !== 0) {
        let stdJ = r.judgement;
        events.push({
          time: r.time,
          kind: "scaled",
          value: stdJ,
          combo: "increment",
          counts: stdJ
        });
      } else
        events.push({
          time: r.time,
          kind: "scaled",
          value: 0,
          combo: "reset",
          counts: 0
        });
      if (obj.type === "spinner" && r.spinnerTotalRad !== void 0) {
        let spin = stableSpinnerSpinScore(modDiff.od, obj.endTime - obj.time, r.spinnerTotalRad);
        spin > 0 && events.push({ time: r.time, kind: "raw", value: spin, combo: "hold", counts: null });
      }
    }
    events.sort((a, b) => {
      if (a.time !== b.time) return a.time - b.time;
      let pa = a.kind === "raw" ? 0 : 1, pb = b.kind === "raw" ? 0 : 1;
      return pa - pb;
    });
    let frames = [], score = 0, combo = 0, maxCombo = 0, c300 = 0, c100 = 0, c50 = 0, miss = 0;
    for (let e of events) {
      let comboBefore = Math.max(combo - 1, 0);
      if (e.combo === "reset" ? combo = 0 : e.combo === "increment" && (combo += 1), combo > maxCombo && (maxCombo = combo), e.kind === "raw")
        score += e.value;
      else if (e.value > 0) {
        let v = e.value;
        score += v + Math.trunc(v * comboBefore * diffMult * modMult / 25);
      }
      e.counts === 300 ? c300++ : e.counts === 100 ? c100++ : e.counts === 50 ? c50++ : e.counts === 0 && miss++;
      let grade = computeGrade(c300, c100, c50, miss, modDiff.mods);
      frames.push({ time: e.time, score, combo, maxCombo, grade });
    }
    return frames;
  }
  var SV_BASE = 300, SV_SLIDER_END = 150, SV_SLIDER_START = 30, SV_LEGACY_END = 10;
  function lzMaxValue(k) {
    switch (k) {
      case "base":
        return SV_BASE;
      case "sliderStart":
        return SV_SLIDER_START;
      case "sliderPoint":
        return SV_SLIDER_START;
      case "sliderRepeat":
        return SV_SLIDER_START;
      case "sliderEnd":
        return SV_SLIDER_END;
      case "legacyEnd":
        return SV_LEGACY_END;
    }
  }
  function lzAffectsAcc(k) {
    return k === "base" || k === "sliderEnd";
  }
  function computeLazerGrade(accuracy, miss, mods) {
    let g;
    if (accuracy >= 1 ? g = "SS" : accuracy >= 0.95 && miss === 0 ? g = "S" : accuracy >= 0.9 ? g = "A" : accuracy >= 0.8 ? g = "B" : accuracy >= 0.7 ? g = "C" : g = "D", (mods & 1032) !== 0) {
      if (g === "S") return "SH";
      if (g === "SS") return "SSH";
    }
    return g;
  }
  function computeScoreV3Timeline(results, beatmap, modDiff) {
    let modMult = computeModMultiplier(modDiff.mods), useLazerSliderAcc = !modDiff.lzNoSliderAcc, subKinds = buildSliderSubKinds(beatmap, !0), comboPartMax = 0, accPartMax = 0, maxHits = 0, cMax = 0, pushMax = (k) => {
      let v = lzMaxValue(k);
      cMax += 1, comboPartMax += v * Math.sqrt(cMax), lzAffectsAcc(k) && (accPartMax += v, maxHits += 1);
    };
    for (let i2 = 0; i2 < beatmap.hitObjects.length; i2++) {
      let obj = beatmap.hitObjects[i2];
      if (obj.type === "circle" || obj.type === "spinner") {
        pushMax("base");
        continue;
      }
      pushMax(useLazerSliderAcc ? "base" : "sliderStart");
      let subs = subKinds.get(i2) ?? [];
      for (let s of subs)
        s !== "tail" && pushMax(s === "tick" ? "sliderPoint" : "sliderRepeat");
      pushMax(useLazerSliderAcc ? "sliderEnd" : "legacyEnd");
    }
    let events = [], subCursor = /* @__PURE__ */ new Map();
    for (let r of results) {
      let objIdx = r.objectIndex, obj = beatmap.hitObjects[objIdx];
      if (r.isSliderSub === !0) {
        let idx = subCursor.get(objIdx) ?? 0;
        subCursor.set(objIdx, idx + 1);
        let subKind = subKinds.get(objIdx)?.[idx] ?? "tick", hit2 = r.judgement !== 0, kind;
        subKind === "tail" ? kind = useLazerSliderAcc ? "sliderEnd" : "legacyEnd" : subKind === "repeat" ? kind = "sliderRepeat" : kind = "sliderPoint", events.push({
          time: r.time,
          kind,
          hit: hit2,
          judgement: hit2 ? 300 : 0,
          isMain: !1,
          counts: null
        });
        continue;
      }
      if (obj.type === "slider") {
        let headHit = !r.comboBreak;
        if (useLazerSliderAcc) {
          let stdJ2 = r.judgement;
          events.push({
            time: r.time,
            kind: "base",
            hit: headHit,
            judgement: stdJ2,
            isMain: !0,
            counts: stdJ2
          });
        } else
          events.push({
            time: r.time,
            kind: "sliderStart",
            hit: headHit,
            judgement: headHit ? 300 : 0,
            isMain: !0,
            counts: null
          });
        continue;
      }
      let hit = r.judgement !== 0, stdJ = r.judgement, bonus2 = obj.type === "spinner" && r.spinnerTotalRad !== void 0 ? lazerSpinnerBonusPortion(modDiff.od, obj.endTime - obj.time, r.spinnerTotalRad) : 0;
      events.push({
        time: r.time,
        kind: "base",
        hit,
        judgement: stdJ,
        isMain: !0,
        counts: stdJ,
        bonus: bonus2
      });
    }
    events.sort((a, b) => a.time !== b.time ? a.time - b.time : (a.isMain ? 1 : 0) - (b.isMain ? 1 : 0));
    let frames = [], combo = 0, maxCombo = 0, comboPart = 0, accPart = 0, bonus = 0, hits = 0, c300 = 0, c100 = 0, c50 = 0, miss = 0;
    for (let e of events) {
      if (bonus += e.bonus ?? 0, e.hit ? combo += 1 : e.kind === "sliderEnd" || e.kind === "legacyEnd" || (combo = 0), combo > maxCombo && (maxCombo = combo), !(!e.hit && e.kind === "sliderEnd")) {
        let value = e.hit ? e.kind === "base" ? e.judgement : lzMaxValue(e.kind) : 0;
        comboPart += value * Math.sqrt(combo);
      }
      if (lzAffectsAcc(e.kind)) {
        let value = e.hit ? e.kind === "base" ? e.judgement : lzMaxValue(e.kind) : 0;
        accPart += value, hits += 1;
      }
      e.counts === 300 ? c300++ : e.counts === 100 ? c100++ : e.counts === 50 ? c50++ : e.counts === 0 && miss++;
      let acc = accPartMax > 0 ? accPart / accPartMax : 0, comboProgress = comboPartMax > 0 ? comboPart / comboPartMax : 0, accProgress = maxHits > 0 ? hits / maxHits : 0, inner = 5e5 * acc * comboProgress + 5e5 * Math.pow(acc, 5) * accProgress + bonus, score = Math.round(Math.round(inner) * modMult), grade = computeLazerGrade(acc, miss, modDiff.mods);
      frames.push({ time: e.time, score, combo, maxCombo, grade });
    }
    return frames;
  }

  // replayviewer-reference/src/renderer/FlashlightRenderer.ts
  var DEFAULT_FL_SIZE = 168, INTRO_START_SIZE = DEFAULT_FL_SIZE * 8, BREAK_SIZE = DEFAULT_FL_SIZE * 2.5, FL_DURATION_MS = 800, BREAK_MIN_DURATION = FL_DURATION_MS * 2, FOLLOW_DELAY_MS = 120, SLIDER_DIM = 0.8, DIM_TRANSITION_MS = 50, MAX_DIM = 1, CURSOR_STEP_MS = 16, TIER1_COMBO_MIN = 100, TIER2_COMBO_MIN = 200, TIER1_MULT = 0.8125, TIER2_MULT = 0.625;
  function tierSize(combo) {
    return combo > TIER2_COMBO_MIN ? DEFAULT_FL_SIZE * TIER2_MULT : combo > TIER1_COMBO_MIN ? DEFAULT_FL_SIZE * TIER1_MULT : DEFAULT_FL_SIZE;
  }
  function evaluateSegments(segments, t, initial) {
    if (segments.length === 0) return initial;
    let lo = 0, hi = segments.length - 1, idx = -1;
    for (; lo <= hi; ) {
      let mid = lo + hi >> 1;
      segments[mid].tStart <= t ? (idx = mid, lo = mid + 1) : hi = mid - 1;
    }
    if (idx < 0)
      return segments[0].vStart;
    let seg = segments[idx];
    if (t >= seg.tEnd) return seg.vEnd;
    let u = (t - seg.tStart) / (seg.tEnd - seg.tStart), eu = seg.ease === "outQuad" ? 1 - (1 - u) * (1 - u) : u;
    return seg.vStart + (seg.vEnd - seg.vStart) * eu;
  }
  function addTimelineEvent(segments, initial, t, target, duration, ease) {
    let startVal = evaluateSegments(segments, t, initial);
    if (segments.length > 0) {
      let last = segments[segments.length - 1];
      last.tEnd > t && (last.tEnd = t, last.vEnd = startVal);
    }
    segments.push({ tStart: t, tEnd: t + duration, vStart: startVal, vEnd: target, ease });
  }
  function buildCumTimes2(frames) {
    let out = new Array(frames.length), acc = 0;
    for (let i2 = 0; i2 < frames.length; i2++)
      acc += frames[i2].timeDelta, out[i2] = acc;
    return out;
  }
  function cursorAtTime(frames, cumTimes, t, hintIdx) {
    let idx = hintIdx;
    for (; idx + 1 < frames.length && cumTimes[idx + 1] <= t; ) idx++;
    if (idx >= frames.length - 1) {
      let f = frames[frames.length - 1];
      return { x: f.x, y: f.y, idx };
    }
    let t0 = cumTimes[idx], dt = cumTimes[idx + 1] - t0, frac = dt < 1e-6 ? 0 : (t - t0) / dt, f0 = frames[idx], f1 = frames[idx + 1];
    return {
      x: f0.x + (f1.x - f0.x) * frac,
      y: f0.y + (f1.y - f0.y) * frac,
      idx
    };
  }
  function buildSmoothedCursor(replay) {
    let frames = replay.frames;
    if (frames.length === 0)
      return { startTimeMs: 0, stepMs: CURSOR_STEP_MS, xs: new Float32Array(0), ys: new Float32Array(0) };
    let cumTimes = buildCumTimes2(frames), tFirst = cumTimes[0], tLast = cumTimes[cumTimes.length - 1], span = Math.max(0, tLast - tFirst), numSteps = Math.ceil(span / CURSOR_STEP_MS) + 1, xs = new Float32Array(numSteps), ys = new Float32Array(numSteps), sx = frames[0].x, sy = frames[0].y;
    xs[0] = sx, ys[0] = sy;
    let uStep = Math.min(CURSOR_STEP_MS, FOLLOW_DELAY_MS) / FOLLOW_DELAY_MS, eStep = 1 - (1 - uStep) * (1 - uStep), hintIdx = 0;
    for (let i2 = 1; i2 < numSteps; i2++) {
      let t = tFirst + i2 * CURSOR_STEP_MS, c = cursorAtTime(frames, cumTimes, t, hintIdx);
      hintIdx = c.idx, sx = sx + (c.x - sx) * eStep, sy = sy + (c.y - sy) * eStep, xs[i2] = sx, ys[i2] = sy;
    }
    return { startTimeMs: tFirst, stepMs: CURSOR_STEP_MS, xs, ys };
  }
  function smoothedAt(sc, timeMs) {
    let n = sc.xs.length;
    if (n === 0) return { x: 256, y: 192 };
    let idxF = (timeMs - sc.startTimeMs) / sc.stepMs;
    if (idxF <= 0) return { x: sc.xs[0], y: sc.ys[0] };
    if (idxF >= n - 1) return { x: sc.xs[n - 1], y: sc.ys[n - 1] };
    let i2 = Math.floor(idxF), frac = idxF - i2;
    return {
      x: sc.xs[i2] + (sc.xs[i2 + 1] - sc.xs[i2]) * frac,
      y: sc.ys[i2] + (sc.ys[i2 + 1] - sc.ys[i2]) * frac
    };
  }
  var _falloffBitmap = null;
  function getFalloffBitmap() {
    if (_falloffBitmap !== null) return _falloffBitmap;
    let SIZE = 512, osc = new OffscreenCanvas(SIZE, SIZE), ctx = osc.getContext("2d"), cx = SIZE / 2, grad = ctx.createRadialGradient(cx, cx, 0, cx, cx, cx), N = 40;
    for (let i2 = 0; i2 <= N; i2++) {
      let u = i2 / N, a = 1 - Math.pow(u, 5);
      grad.addColorStop(u, `rgba(0, 0, 0, ${a})`);
    }
    return ctx.fillStyle = grad, ctx.fillRect(0, 0, SIZE, SIZE), _falloffBitmap = osc, osc;
  }
  function buildSizeTimeline(beatmap, modDiff, hitResults) {
    let segments = [], hos = beatmap.hitObjects;
    if (hos.length === 0) return segments;
    let mapStart = hos[0].time, lastObj = hos[hos.length - 1], mapEndAt = ("endTime" in lastObj ? lastObj.endTime : lastObj.time) + modDiff.hitWindow50 + 5;
    addTimelineEvent(
      segments,
      INTRO_START_SIZE,
      mapStart - FL_DURATION_MS,
      DEFAULT_FL_SIZE,
      FL_DURATION_MS,
      "outQuad"
    );
    let events = [], comboFrames = computeComboTimeline(hitResults);
    for (let cf of comboFrames) events.push({ kind: "combo", t: cf.time, combo: cf.combo });
    for (let b of beatmap.breaks)
      b.endTime - b.startTime > BREAK_MIN_DURATION && (events.push({ kind: "breakStart", t: b.startTime }), events.push({ kind: "breakEndPrep", t: b.endTime - FL_DURATION_MS }));
    events.sort((a, b) => {
      if (a.t !== b.t) return a.t - b.t;
      let rank = (k) => k === "combo" ? 0 : k === "breakStart" ? 1 : 2;
      return rank(a.kind) - rank(b.kind);
    });
    let comboTarget = DEFAULT_FL_SIZE;
    for (let e of events)
      if (e.kind === "combo") {
        let target = tierSize(e.combo);
        target !== comboTarget && (comboTarget = target, addTimelineEvent(
          segments,
          INTRO_START_SIZE,
          e.t,
          target,
          FL_DURATION_MS,
          "outQuad"
        ));
      } else e.kind === "breakStart" ? addTimelineEvent(
        segments,
        INTRO_START_SIZE,
        e.t,
        BREAK_SIZE,
        FL_DURATION_MS,
        "outQuad"
      ) : addTimelineEvent(
        segments,
        INTRO_START_SIZE,
        e.t,
        comboTarget,
        FL_DURATION_MS,
        "outQuad"
      );
    return addTimelineEvent(
      segments,
      INTRO_START_SIZE,
      mapEndAt,
      INTRO_START_SIZE,
      FL_DURATION_MS,
      "outQuad"
    ), segments;
  }
  function buildDimTimeline(trackingIntervals) {
    let segments = [];
    for (let iv of trackingIntervals)
      addTimelineEvent(segments, 0, iv.start, SLIDER_DIM, DIM_TRANSITION_MS, "linear"), addTimelineEvent(segments, 0, iv.end, 0, DIM_TRANSITION_MS, "linear");
    return segments;
  }
  var Flashlight = class {
    constructor(beatmap, replay, modDiff, hitResults, trackingIntervals, qualityTotal = 1) {
      this.timelines = {
        sizeSegments: buildSizeTimeline(beatmap, modDiff, hitResults),
        dimSegments: buildDimTimeline(trackingIntervals),
        smoothed: buildSmoothedCursor(replay)
      }, this.falloff = getFalloffBitmap(), this.buffer = new OffscreenCanvas(1280 * qualityTotal, 720 * qualityTotal);
      let bctx = this.buffer.getContext("2d");
      if (bctx === null) throw new Error("Flashlight: failed to get 2D context on buffer canvas");
      bctx.scale(qualityTotal, qualityTotal), this.bctx = bctx;
    }
    /** Composite the darkness-with-beam overlay onto `ctx` (logical 1280×720 coords) for the
     * given beatmap time. Call after gameplay is drawn, before HUD layers. */
    draw(ctx, timeMs) {
      let size = evaluateSegments(this.timelines.sizeSegments, timeMs, INTRO_START_SIZE), dim = evaluateSegments(this.timelines.dimSegments, timeMs, 0), pos = smoothedAt(this.timelines.smoothed, timeMs), cx = 256 + pos.x * 1.5, cy = 84 + pos.y * 1.5, d = size * 1.5 * 2, bctx = this.bctx;
      bctx.globalCompositeOperation = "source-over", bctx.globalAlpha = 1, bctx.clearRect(0, 0, 1280, 720), bctx.fillStyle = `rgba(0, 0, 0, ${MAX_DIM})`, bctx.fillRect(0, 0, 1280, 720), bctx.globalCompositeOperation = "destination-out", bctx.globalAlpha = 1 - dim, bctx.drawImage(this.falloff, cx - d / 2, cy - d / 2, d, d), bctx.globalCompositeOperation = "source-over", bctx.globalAlpha = 1, ctx.save(), ctx.globalCompositeOperation = "source-over", ctx.globalAlpha = 1, ctx.drawImage(this.buffer, 0, 0, 1280, 720), ctx.restore();
    }
  };

  // replayviewer-reference/src/rulesets/std/index.ts
  var _hdFlipCache = /* @__PURE__ */ new WeakMap();
  function effectiveModDiff(s, modHidden) {
    if (modHidden === s.modDiff.isHD) return s.modDiff;
    let md = _hdFlipCache.get(s);
    return md === void 0 && (md = { ...s.modDiff, isHD: !s.modDiff.isHD }, _hdFlipCache.set(s, md)), md;
  }
  var _flCache = /* @__PURE__ */ new WeakMap();
  function stdFlashlight(s) {
    if (s.flashlight !== null) return s.flashlight;
    let fl2 = _flCache.get(s);
    return fl2 === void 0 && (fl2 = new Flashlight(s.beatmap, s.replay, s.modDiff, s.hitResults, s.trackingIntervals, s.qualityTotal), _flCache.set(s, fl2)), fl2;
  }
  var stdRuleset = {
    build(beatmap, replay, modDiff, skin, qualityTotal) {
      let { results, spinnerAngles, trackingIntervals } = computeHitResults(beatmap, replay, modDiff), accFrames = computeAccTimeline(results), scoreFrames = computeScoreTimeline(results, beatmap, modDiff), comboFrames = scoreFrames.map(({ time, combo }) => ({ time, combo })), urTimeline = computeURTimeline(results, beatmap, modDiff), flashlight = modDiff.isFL ? new Flashlight(beatmap, replay, modDiff, results, trackingIntervals, qualityTotal) : null;
      return {
        beatmap,
        replay,
        modDiff,
        skin,
        hitResults: results,
        spinnerAngles,
        trackingIntervals,
        flashlight,
        accFrames,
        comboFrames,
        scoreFrames,
        urTimeline,
        qualityTotal
      };
    },
    draw(ctx, s, timeMs, options) {
      let base = effectiveModDiff(s, options.modHidden), visualSpeed = Number.isFinite(options.scrollSpeed) ? Math.max(0.25, Math.min(4, options.scrollSpeed)) : 1, md = visualSpeed === 1 ? base : { ...base, preemptMs: base.preemptMs / visualSpeed, fadeInMs: base.fadeInMs / visualSpeed };
      options.showFollowpoints && drawFollowpoints(ctx, s.beatmap, s.skin, timeMs, md), drawHitObjects(ctx, s.beatmap, s.skin, timeMs, s.hitResults, s.spinnerAngles, md, s.qualityTotal), drawJudgements(ctx, s.hitResults, timeMs, s.skin, "std", md.circleRadiusPx), options.modFlashlight && stdFlashlight(s).draw(ctx, timeMs);
    },
    drawAboveStoryboard(ctx, s, timeMs, options) {
      drawCursor(ctx, options.previewCursorReplay ?? s.replay, timeMs, s.skin), options.showKeyOverlay && drawKeyOverlay(ctx, s.replay, timeMs, s.skin);
    },
    hitResults: (s) => s.hitResults,
    scoreFrames: (s) => s.scoreFrames,
    accFrames: (s) => s.accFrames,
    comboFrames: (s) => s.comboFrames,
    urTimeline: (s) => s.urTimeline
  };

  // replayviewer-reference/src/rulesets/taiko/converter.ts
  var VELOCITY_MULTIPLIER = Math.fround(1.4), SWELL_HIT_MULTIPLIER = Math.fround(1.65), OSU_BASE_SCORING_DISTANCE = 100, HITSOUND_WHISTLE = 2, HITSOUND_FINISH = 4, HITSOUND_CLAP = 8;
  function classifyTaikoHit(hitSound) {
    return {
      isRim: (hitSound & (HITSOUND_WHISTLE | HITSOUND_CLAP)) !== 0,
      isStrong: (hitSound & HITSOUND_FINISH) !== 0
    };
  }
  function difficultyRange(diff, min, mid, max2) {
    return diff > 5 ? mid + (max2 - mid) * (diff - 5) / 5 : diff < 5 ? mid - (mid - min) * (5 - diff) / 5 : mid;
  }
  function getTimingAt(beatmap, time) {
    let baseBeatLength = 500, svMultiplier = 1;
    for (let tp of beatmap.timingPoints) {
      if (tp.time > time) break;
      tp.inherited ? svMultiplier = Math.max(0.1, Math.min(10, -100 / tp.beatLength)) : (baseBeatLength = tp.beatLength, svMultiplier = 1);
    }
    return { baseBeatLength, svMultiplier };
  }
  function convertCircle(circle, sourceIndex) {
    let { isRim, isStrong } = classifyTaikoHit(circle.hitSound);
    return {
      kind: "hit",
      time: circle.time,
      isRim,
      isStrong,
      hitSound: circle.hitSound,
      sourceIndex,
      noteId: 0
      // assigned post-sort in convertBeatmapToTaiko
    };
  }
  function convertSpinner(spinner, sourceIndex, effOd) {
    let duration = spinner.endTime - spinner.time, hitsPerSecond = difficultyRange(effOd, 3, 5, 7.5) * SWELL_HIT_MULTIPLIER, requiredHits = Math.max(1, Math.trunc(duration / 1e3 * hitsPerSecond));
    return {
      kind: "swell",
      time: spinner.time,
      endTime: spinner.endTime,
      requiredHits,
      hitSound: spinner.hitSound,
      sourceIndex
    };
  }
  function convertSlider(beatmap, slider, sourceIndex, effSM) {
    let spans = slider.slides, distance = slider.length;
    distance *= VELOCITY_MULTIPLIER, distance *= spans;
    let { baseBeatLength, svMultiplier } = getTimingAt(beatmap, slider.time), beatLength = baseBeatLength / svMultiplier, taikoVelocity = OSU_BASE_SCORING_DISTANCE * (effSM * VELOCITY_MULTIPLIER) / beatmap.sliderTickRate * beatmap.sliderTickRate, taikoDuration = Math.trunc(distance / taikoVelocity * beatLength);
    if (beatmap.mode === 1)
      return [makeDrumRoll(beatmap, slider, sourceIndex, taikoDuration)];
    let osuVelocity = taikoVelocity * (1e3 / beatLength);
    beatmap.formatVersion >= 8 && (beatLength = baseBeatLength);
    let tickSpacing = Math.min(beatLength / beatmap.sliderTickRate, taikoDuration / spans);
    if (tickSpacing > 0 && distance / osuVelocity * 1e3 < 2 * beatLength) {
      let hits = [], endLimit = slider.time + taikoDuration + tickSpacing / 8, i2 = 0, edgeSounds = slider.edgeSounds.length > 0 ? slider.edgeSounds : [slider.hitSound];
      for (let t = slider.time; t <= endLimit; t += tickSpacing) {
        let hs = edgeSounds[i2 % edgeSounds.length] ?? slider.hitSound, { isRim, isStrong } = classifyTaikoHit(hs);
        hits.push({
          kind: "hit",
          time: t,
          isRim,
          isStrong,
          hitSound: hs,
          sourceIndex,
          noteId: 0
          // assigned post-sort in convertBeatmapToTaiko
        }), i2++;
      }
      return hits;
    }
    return [makeDrumRoll(beatmap, slider, sourceIndex, taikoDuration)];
  }
  function makeDrumRoll(beatmap, slider, sourceIndex, durationMs) {
    let tickRate = beatmap.sliderTickRate === 3 ? 3 : 4, { baseBeatLength } = getTimingAt(beatmap, slider.time), tickInterval = baseBeatLength / tickRate, startTime = slider.time, endTime = startTime + durationMs, tickTimes = [];
    if (tickInterval > 0)
      for (let t = startTime; t < endTime + tickInterval / 2; t += tickInterval)
        tickTimes.push(t);
    let { isStrong } = classifyTaikoHit(slider.hitSound);
    return {
      kind: "drumroll",
      time: startTime,
      endTime,
      isStrong,
      hitSound: slider.hitSound,
      tickTimes,
      tickInterval,
      sourceIndex
    };
  }
  function convertBeatmapToTaiko(beatmap) {
    let effSM = beatmap.sliderMultiplier, effOd = beatmap.overallDifficulty, out = [];
    for (let i2 = 0; i2 < beatmap.hitObjects.length; i2++) {
      let obj = beatmap.hitObjects[i2];
      if (obj)
        if (obj.type === "circle")
          out.push(convertCircle(obj, i2));
        else if (obj.type === "slider")
          for (let h of convertSlider(beatmap, obj, i2, effSM)) out.push(h);
        else obj.type === "spinner" && out.push(convertSpinner(obj, i2, effOd));
    }
    out.sort((a, b) => a.time - b.time);
    for (let i2 = 0; i2 < out.length; i2++) {
      let o = out[i2];
      o.kind === "hit" && (o.noteId = i2);
    }
    return out;
  }

  // replayviewer-reference/src/rulesets/taiko/input.ts
  var BIT_TO_ACTION = [
    { bit: 1, action: "LeftCentre" },
    { bit: 2, action: "LeftRim" },
    { bit: 4, action: "RightCentre" },
    { bit: 8, action: "RightRim" }
  ];
  function taikoFrames(replay) {
    let events = [], cumTime = 0, prevKeys = 0;
    for (let frame of replay.frames) {
      cumTime += frame.timeDelta;
      let curKeys = frame.keys & 15, newPresses = curKeys & ~prevKeys;
      if (newPresses !== 0)
        for (let { bit, action } of BIT_TO_ACTION)
          newPresses & bit && events.push({ time: cumTime, action });
      prevKeys = curKeys;
    }
    return events;
  }

  // replayviewer-reference/src/renderer/FlashlightReveal.ts
  var _discCache = /* @__PURE__ */ new Map();
  function getRevealDisc(innerRatio) {
    let cached = _discCache.get(innerRatio);
    if (cached !== void 0) return cached;
    let osc = new OffscreenCanvas(1024, 1024), c = osc.getContext("2d"), half = 1024 / 2, grad = c.createRadialGradient(half, half, 0, half, half, half);
    grad.addColorStop(0, "rgba(0,0,0,0)"), grad.addColorStop(innerRatio, "rgba(0,0,0,0)");
    for (let i2 = 1; i2 < 8; i2++) {
      let u = i2 / 8, s = u * u * (3 - 2 * u), r = innerRatio + u * (1 - innerRatio);
      grad.addColorStop(Math.min(1, r), `rgba(0,0,0,${s.toFixed(4)})`);
    }
    return grad.addColorStop(1, "rgba(0,0,0,1)"), c.fillStyle = grad, c.fillRect(0, 0, 1024, 1024), _discCache.set(innerRatio, osc), osc;
  }
  function drawFlashlightReveal(ctx, cx, cy, outerR, innerRatio, x2, y, w, h) {
    let disc = getRevealDisc(innerRatio), dx = cx - outerR, dy = cy - outerR, d = outerR * 2;
    ctx.save(), ctx.beginPath(), ctx.rect(x2, y, w, h), ctx.clip(), ctx.globalCompositeOperation = "source-over", ctx.globalAlpha = 1, ctx.fillStyle = "#000", ctx.fillRect(x2, y, Math.max(0, dx - x2), h), ctx.fillRect(dx + d, y, Math.max(0, x2 + w - (dx + d)), h), ctx.fillRect(dx, y, d, Math.max(0, dy - y)), ctx.fillRect(dx, dy + d, d, Math.max(0, y + h - (dy + d))), ctx.drawImage(disc, dx, dy, d, d), ctx.restore();
  }

  // replayviewer-reference/src/rulesets/taiko/Flashlight.ts
  var DEFAULT_FL_SIZE2 = 200, SIZE_MULTIPLIER = 1, FL_SMOOTHNESS = 1.4, FL_FADE_MS = 800, BREAK_SCALE = 2.5, COMBO_TIER1_MIN = 100, COMBO_TIER2_MIN = 200, COMBO_TIER1_MULT = 0.8125, COMBO_TIER2_MULT = 0.625, BREAK_MIN_DURATION2 = FL_FADE_MS * 2, PLAYFIELD_LEFT_X = 0, PLAYFIELD_RIGHT_X = 1280, PLAYFIELD_TOP_Y = 260, PLAYFIELD_H_PX = 200, HIT_TARGET_X = 256, LANE_CENTRE_Y = 360, PLAYFIELD_SCALE = 1;
  function comboTierMult(combo) {
    return combo >= COMBO_TIER2_MIN ? COMBO_TIER2_MULT : combo >= COMBO_TIER1_MIN ? COMBO_TIER1_MULT : 1;
  }
  function evalSegments(segments, t, initial) {
    if (segments.length === 0) return initial;
    let lo = 0, hi = segments.length - 1, idx = -1;
    for (; lo <= hi; ) {
      let mid = lo + hi >> 1;
      segments[mid].tStart <= t ? (idx = mid, lo = mid + 1) : hi = mid - 1;
    }
    if (idx < 0) return segments[0].vStart;
    let seg = segments[idx];
    if (t >= seg.tEnd) return seg.vEnd;
    let u = (t - seg.tStart) / (seg.tEnd - seg.tStart);
    return seg.vStart + (seg.vEnd - seg.vStart) * u;
  }
  function addEvent(segments, initial, t, target) {
    let startVal = evalSegments(segments, t, initial);
    if (segments.length > 0) {
      let last = segments[segments.length - 1];
      last.tEnd > t && (last.tEnd = t, last.vEnd = startVal);
    }
    segments.push({ tStart: t, tEnd: t + FL_FADE_MS, vStart: startVal, vEnd: target });
  }
  function buildSizeTimeline2(beatmap, comboFrames) {
    let segments = [], baseSize = DEFAULT_FL_SIZE2 * SIZE_MULTIPLIER, events = [], lastTier = 1;
    for (let cf of comboFrames) {
      let tier = comboTierMult(cf.combo);
      tier !== lastTier && (events.push({ kind: "combo", t: cf.time, combo: cf.combo }), lastTier = tier);
    }
    for (let b of beatmap.breaks)
      b.endTime - b.startTime > BREAK_MIN_DURATION2 && (events.push({ kind: "breakStart", t: b.startTime }), events.push({ kind: "breakEndPrep", t: b.endTime - FL_FADE_MS }));
    events.sort((a, b) => {
      if (a.t !== b.t) return a.t - b.t;
      let rank = (k) => k === "combo" ? 0 : k === "breakStart" ? 1 : 2;
      return rank(a.kind) - rank(b.kind);
    });
    let comboTarget = baseSize;
    for (let e of events)
      if (e.kind === "combo") {
        let newTarget = baseSize * comboTierMult(e.combo);
        newTarget !== comboTarget && (comboTarget = newTarget, addEvent(segments, baseSize, e.t, newTarget));
      } else e.kind === "breakStart" ? addEvent(segments, baseSize, e.t, baseSize * BREAK_SCALE) : addEvent(segments, baseSize, e.t, comboTarget);
    return segments;
  }
  var TaikoFlashlight = class {
    constructor(beatmap, comboFrames) {
      this.initialSize = DEFAULT_FL_SIZE2 * SIZE_MULTIPLIER;
      this.sizeSegments = buildSizeTimeline2(beatmap, comboFrames);
    }
    draw(ctx, timeMs) {
      let size = evalSegments(this.sizeSegments, timeMs, this.initialSize) * PLAYFIELD_SCALE;
      if (size <= 0) return;
      let outerR = size * FL_SMOOTHNESS;
      drawFlashlightReveal(
        ctx,
        HIT_TARGET_X,
        LANE_CENTRE_Y,
        outerR,
        1 / FL_SMOOTHNESS,
        PLAYFIELD_LEFT_X,
        PLAYFIELD_TOP_Y,
        PLAYFIELD_RIGHT_X - PLAYFIELD_LEFT_X,
        PLAYFIELD_H_PX
      );
    }
  };

  // replayviewer-reference/src/rulesets/taiko/Playfield.ts
  var LOGICAL_W = 1280, LOGICAL_H = 720, BASE_HEIGHT = 200, INPUT_DRUM_WIDTH = 180, HIT_TARGET_OFFSET = -24, HIT_TARGET_WIDTH = BASE_HEIGHT, HIT_TARGET_CENTRE_PF = INPUT_DRUM_WIDTH + HIT_TARGET_WIDTH / 2 + HIT_TARGET_OFFSET, DEFAULT_SIZE = 0.45, STRONG_SCALE = 1 / 0.65, VELOCITY_MULTIPLIER2 = 1.4, PLAYFIELD_SCALE2 = 1, PLAYFIELD_H_PX2 = BASE_HEIGHT * PLAYFIELD_SCALE2, PLAYFIELD_TOP_Y2 = (LOGICAL_H - PLAYFIELD_H_PX2) / 2, LANE_CENTRE_Y2 = PLAYFIELD_TOP_Y2 + PLAYFIELD_H_PX2 / 2, INPUT_DRUM_W_PX = INPUT_DRUM_WIDTH * PLAYFIELD_SCALE2, HIT_TARGET_X2 = HIT_TARGET_CENTRE_PF * PLAYFIELD_SCALE2, LANE_LEFT_X = INPUT_DRUM_W_PX, LANE_RIGHT_X = LOGICAL_W, NOTE_RADIUS_PX = DEFAULT_SIZE * BASE_HEIGHT * PLAYFIELD_SCALE2 / 2, STRONG_NOTE_RADIUS_PX = NOTE_RADIUS_PX * STRONG_SCALE, HIT_TARGET_CANVAS_X = HIT_TARGET_X2, HIT_TARGET_CANVAS_Y = LANE_CENTRE_Y2, DRUM_FLASH_MS = 60, DON_COLOUR = "rgb(235, 69, 44)", KAT_COLOUR = "rgb(68, 141, 171)";
  var DRUMROLL_IDLE_RGB = { r: 238, g: 170, b: 0 }, DRUMROLL_ENGAGED_RGB = { r: 204, g: 102, b: 0 }, DRUMROLL_TICKS_TO_ENGAGE = 5, DRUMROLL_FADE_MS = 100;
  function skinImg2(images, stem) {
    return images.get(`${stem}@2x.png`) ?? images.get(`${stem}.png`);
  }
  function skinVersionAsNumber(version) {
    let v = version.trim().toLowerCase();
    if (v === "") return 1;
    if (v === "latest") return 1 / 0;
    let n = parseFloat(v);
    return Number.isFinite(n) ? n : 1;
  }
  var _tintCache3 = /* @__PURE__ */ new WeakMap();
  function tintBitmap3(bitmap, color) {
    let colorMap = _tintCache3.get(bitmap);
    colorMap === void 0 && (colorMap = /* @__PURE__ */ new Map(), _tintCache3.set(bitmap, colorMap));
    let cached = colorMap.get(color);
    if (cached !== void 0) return cached;
    let { width: w, height: h } = bitmap, osc = new OffscreenCanvas(w, h), oc = osc.getContext("2d");
    return oc.drawImage(bitmap, 0, 0), oc.globalCompositeOperation = "multiply", oc.fillStyle = color, oc.fillRect(0, 0, w, h), oc.globalCompositeOperation = "destination-in", oc.drawImage(bitmap, 0, 0), colorMap.set(color, osc), osc;
  }
  function drawCentredBitmap(ctx, bitmap, cx, cy, d) {
    let aspect = bitmap.width / bitmap.height, drawW = aspect >= 1 ? d : d * aspect, drawH = aspect >= 1 ? d / aspect : d;
    ctx.drawImage(bitmap, cx - drawW / 2, cy - drawH / 2, drawW, drawH);
  }
  function baseLogicalExtent(images, stem, bitmap) {
    let pixelScale = images.has(`${stem}@2x.png`) ? 0.5 : 1;
    return Math.max(bitmap.width, bitmap.height) * pixelScale;
  }
  function drawOverlayNative(ctx, bitmap, pixelScale, cx, cy, baseLogicalMax, d) {
    let s = d / baseLogicalMax, w = bitmap.width * pixelScale * s, h = bitmap.height * pixelScale * s;
    ctx.drawImage(bitmap, cx - w / 2, cy - h / 2, w, h);
  }
  function getTimingAt2(tps, time) {
    let baseBeatLength = 500, svMultiplier = 1, meter = 4, kiai = !1;
    for (let tp of tps) {
      if (tp.time > time) break;
      tp.inherited ? svMultiplier = Math.max(0.1, Math.min(10, -100 / tp.beatLength)) : (baseBeatLength = tp.beatLength, svMultiplier = 1, meter = tp.meter), kiai = tp.kiai;
    }
    return { baseBeatLength, svMultiplier, meter, kiai };
  }
  var DEFAULT_BEAT_LENGTH = 1e3, TAIKO_MIN_ASPECT = 5 / 4, TAIKO_MAX_ASPECT = 16 / 9, STABLE_GAMEFIELD_HEIGHT = 480, STABLE_HIT_LOCATION = 160;
  function computeTaikoTimeRange() {
    return (Math.max(TAIKO_MIN_ASPECT, Math.min(TAIKO_MAX_ASPECT, LOGICAL_W / LOGICAL_H)) * STABLE_GAMEFIELD_HEIGHT - STABLE_HIT_LOCATION) / 100 * 1e3 / VELOCITY_MULTIPLIER2;
  }
  var TAIKO_TIME_RANGE_MS = computeTaikoTimeRange();
  function scrollVelocityAt(beatmap, time, isConstantSpeed, smFactor = 1) {
    let { baseBeatLength, svMultiplier } = getTimingAt2(beatmap.timingPoints, time), scrollSpeed = isConstantSpeed ? 1 : svMultiplier;
    return baseBeatLength <= 0 ? 0 : beatmap.sliderMultiplier * smFactor * scrollSpeed * DEFAULT_BEAT_LENGTH / baseBeatLength * LANE_WIDTH_PX / TAIKO_TIME_RANGE_MS;
  }
  function taikoScrollMultiplier(modDiff) {
    return modDiff.isHR ? 1.4 * 4 / 3 : modDiff.isEZ ? 0.8 : 1;
  }
  var LANE_WIDTH_PX = LANE_RIGHT_X - HIT_TARGET_X2, TAIKO_HD_FADE_START = 1, TAIKO_HD_FADE_DURATION = 0.375;
  function taikoHiddenAlpha(hitTime, timeMs, scrollVel) {
    if (scrollVel <= 0) return 1;
    let preempt = LANE_WIDTH_PX / scrollVel, age = hitTime - timeMs;
    if (age >= preempt * TAIKO_HD_FADE_START) return 1;
    let fadeEndAge = preempt * (TAIKO_HD_FADE_START - TAIKO_HD_FADE_DURATION);
    return age <= fadeEndAge ? 0 : (age - fadeEndAge) / (preempt * TAIKO_HD_FADE_DURATION);
  }
  function computeBarLineTimes(beatmap) {
    let uninherited = [];
    for (let tp of beatmap.timingPoints) tp.inherited || uninherited.push(tp);
    if (uninherited.length === 0) return [];
    let endTime = 0;
    for (let obj of beatmap.hitObjects) {
      let t = obj.type === "spinner" ? obj.endTime : obj.time;
      t > endTime && (endTime = t);
    }
    endTime += 5e3;
    let lines = [], MAX_LINES = 2e5;
    for (let i2 = 0; i2 < uninherited.length; i2++) {
      let tp = uninherited[i2], nextStart = i2 + 1 < uninherited.length ? uninherited[i2 + 1].time : endTime, step = Math.max(1, tp.meter * tp.beatLength);
      for (let t = tp.time; t < nextStart; t += step) {
        let rounded = Math.round(t);
        if (Math.abs(t - rounded) < 1e-3 && (t = rounded), lines.push(t), lines.length >= MAX_LINES) return lines;
      }
    }
    return lines;
  }
  function endTimeOf(o) {
    return o.kind === "hit" ? o.time : o.endTime;
  }
  function findObjectVisibleRange(objects2, timeMs, scrollMs, lookbackMs) {
    let n = objects2.length;
    if (n === 0) return { firstIdx: 0, lastIdx: -1 };
    let minTime = timeMs - lookbackMs, maxTime = timeMs + scrollMs, lo = 0, hi = n;
    for (; lo < hi; ) {
      let mid = lo + hi >>> 1;
      endTimeOf(objects2[mid]) < minTime ? lo = mid + 1 : hi = mid;
    }
    let firstIdx = lo;
    if (firstIdx >= n || objects2[firstIdx].time > maxTime)
      return { firstIdx, lastIdx: firstIdx - 1 };
    for (lo = firstIdx, hi = n - 1; lo < hi; ) {
      let mid = lo + hi + 1 >>> 1;
      objects2[mid].time <= maxTime ? lo = mid : hi = mid - 1;
    }
    return { firstIdx, lastIdx: lo };
  }
  function findTimeRange(times, minTime, maxTime) {
    let n = times.length;
    if (n === 0) return { firstIdx: 0, lastIdx: -1 };
    let lo = 0, hi = n;
    for (; lo < hi; ) {
      let mid = lo + hi >>> 1;
      times[mid] < minTime ? lo = mid + 1 : hi = mid;
    }
    let firstIdx = lo;
    if (firstIdx >= n || times[firstIdx] > maxTime)
      return { firstIdx, lastIdx: firstIdx - 1 };
    for (lo = firstIdx, hi = n - 1; lo < hi; ) {
      let mid = lo + hi + 1 >>> 1;
      times[mid] <= maxTime ? lo = mid : hi = mid - 1;
    }
    return { firstIdx, lastIdx: lo };
  }
  function objectX(objectTime, timeMs, scrollVel) {
    return HIT_TARGET_X2 + (objectTime - timeMs) * scrollVel;
  }
  var BAR_GLOW_FADE_PER_MS = 1 / 200;
  function drawPlayfieldBackground(ctx, skin, timingPoints, timeMs) {
    let barRight = skin ? skinImg2(skin.images, "taiko-bar-right") : void 0, barRightGlow = skin ? skinImg2(skin.images, "taiko-bar-right-glow") : void 0, barLeft = skin ? skinImg2(skin.images, "taiko-bar-left") : void 0;
    if (barRight !== void 0) {
      if (ctx.drawImage(barRight, 0, PLAYFIELD_TOP_Y2, LANE_RIGHT_X, PLAYFIELD_H_PX2), barRightGlow !== void 0) {
        let { transitionTime, kiaiOn } = lastKiaiTransitionAt(timingPoints, timeMs), alpha = 0;
        if (isFinite(transitionTime)) {
          let elapsed = timeMs - transitionTime;
          alpha = kiaiOn ? Math.min(1, elapsed * BAR_GLOW_FADE_PER_MS) : Math.max(0, 1 - elapsed * BAR_GLOW_FADE_PER_MS);
        }
        alpha > 0 && (ctx.save(), ctx.globalAlpha = alpha, ctx.drawImage(barRightGlow, 0, PLAYFIELD_TOP_Y2, LANE_RIGHT_X, PLAYFIELD_H_PX2), ctx.restore());
      }
    } else
      ctx.fillStyle = "rgba(0, 0, 0, 0.55)", ctx.fillRect(LANE_LEFT_X, PLAYFIELD_TOP_Y2, LANE_RIGHT_X - LANE_LEFT_X, PLAYFIELD_H_PX2);
    barLeft !== void 0 ? ctx.drawImage(barLeft, 0, PLAYFIELD_TOP_Y2, INPUT_DRUM_W_PX, PLAYFIELD_H_PX2) : (ctx.fillStyle = "#1b1b1b", ctx.fillRect(0, PLAYFIELD_TOP_Y2, INPUT_DRUM_W_PX, PLAYFIELD_H_PX2)), barRight === void 0 && (ctx.strokeStyle = "rgba(255, 255, 255, 0.18)", ctx.lineWidth = 1, ctx.beginPath(), ctx.moveTo(0, PLAYFIELD_TOP_Y2), ctx.lineTo(LOGICAL_W, PLAYFIELD_TOP_Y2), ctx.moveTo(0, PLAYFIELD_TOP_Y2 + PLAYFIELD_H_PX2), ctx.lineTo(LOGICAL_W, PLAYFIELD_TOP_Y2 + PLAYFIELD_H_PX2), ctx.stroke());
  }
  var HIT_TARGET_BIG_SCALE = 0.8, HIT_TARGET_APPROACH_SCALE = 0.83, HIT_TARGET_BIG_ALPHA = 0.22, HIT_TARGET_APPROACH_ALPHA = 0.47;
  function drawHitTarget(ctx, skin) {
    if (skin === void 0) return;
    let big = skinSpriteNatural(skin.images, "taikobigcircle");
    if (big === void 0) return;
    let approach = skinSpriteNatural(skin.images, "approachcircle");
    ctx.save(), approach !== void 0 && (ctx.globalAlpha = HIT_TARGET_APPROACH_ALPHA, drawSpriteNatural(ctx, approach, HIT_TARGET_X2, LANE_CENTRE_Y2, HIT_TARGET_APPROACH_SCALE)), ctx.globalAlpha = HIT_TARGET_BIG_ALPHA, drawSpriteNatural(ctx, big, HIT_TARGET_X2, LANE_CENTRE_Y2, HIT_TARGET_BIG_SCALE), ctx.restore();
  }
  function drawBarLines(ctx, times, vels, timeMs, maxScrollMs, lookbackMs, skin) {
    let { firstIdx, lastIdx } = findTimeRange(times, timeMs - lookbackMs, timeMs + maxScrollMs);
    if (lastIdx < firstIdx) return;
    let barlineSprite = skin ? skinImg2(skin.images, "taiko-barline") : void 0;
    if (barlineSprite !== void 0) {
      let aspect = barlineSprite.width / barlineSprite.height, drawH = PLAYFIELD_H_PX2, drawW = drawH * aspect, yTop = PLAYFIELD_TOP_Y2;
      for (let i2 = firstIdx; i2 <= lastIdx; i2++) {
        let x2 = HIT_TARGET_X2 + (times[i2] - timeMs) * vels[i2];
        x2 < LANE_LEFT_X || x2 > LANE_RIGHT_X || ctx.drawImage(barlineSprite, x2 - drawW / 2, yTop, drawW, drawH);
      }
      return;
    }
    ctx.strokeStyle = "rgba(255, 255, 255, 0.13)", ctx.lineWidth = 1, ctx.beginPath();
    for (let i2 = firstIdx; i2 <= lastIdx; i2++) {
      let x2 = HIT_TARGET_X2 + (times[i2] - timeMs) * vels[i2];
      x2 < LANE_LEFT_X || x2 > LANE_RIGHT_X || (ctx.moveTo(x2, PLAYFIELD_TOP_Y2), ctx.lineTo(x2, PLAYFIELD_TOP_Y2 + PLAYFIELD_H_PX2));
    }
    ctx.stroke();
  }
  function bpmPacedOverlayFrame(combo, timeMs, timingPointTime, beatLength, frameCount) {
    if (frameCount <= 1) return 0;
    let multiplier;
    if (combo >= 150) multiplier = 2;
    else if (combo >= 50) multiplier = 1;
    else return 0;
    if (beatLength <= 0) return 0;
    let period = beatLength * 2 / multiplier, half = beatLength / multiplier;
    return Math.abs(timeMs - timingPointTime) % period >= half ? 0 : 1;
  }
  function getUninheritedAt(tps, time) {
    let out = { time: 0, beatLength: 500 };
    for (let tp of tps) {
      if (tp.time > time) break;
      tp.inherited || (out = { time: tp.time, beatLength: tp.beatLength });
    }
    return out;
  }
  function comboAt(comboFrames, timeMs) {
    let n = comboFrames.length;
    if (n === 0) return 0;
    let lo = 0, hi = n;
    for (; lo < hi; ) {
      let mid = lo + hi >>> 1;
      comboFrames[mid].time <= timeMs ? lo = mid + 1 : hi = mid;
    }
    return lo > 0 ? comboFrames[lo - 1].combo : 0;
  }
  function resolveSkinFrames(images, stem) {
    let frames = [];
    for (let i2 = 0; ; i2++) {
      let f = skinSpriteNatural(images, `${stem}-${i2}`);
      if (f === void 0) break;
      frames.push(f);
    }
    if (frames.length > 0) return frames;
    let single = skinSpriteNatural(images, stem);
    return single !== void 0 ? [single] : [];
  }
  var FLY_OFF_GRAVITY_TIME_MS = 300, FLY_OFF_GRAVITY_HEIGHT = 200, FLY_OFF_TOTAL_MS = FLY_OFF_GRAVITY_TIME_MS * 3, FLY_OFF_FADE_MS = 800, FLY_OFF_SCALE_MS = FLY_OFF_GRAVITY_TIME_MS * 2, FLY_OFF_SCALE_TARGET = 0.8, FLY_OFF_DOWN_DISTANCE = FLY_OFF_GRAVITY_HEIGHT * 2, MISS_FADE_MS = 100;
  function flyingHitTransform(age) {
    let dy;
    if (age < FLY_OFF_GRAVITY_TIME_MS) {
      let u = age / FLY_OFF_GRAVITY_TIME_MS, eased = 1 - (1 - u) * (1 - u);
      dy = -FLY_OFF_GRAVITY_HEIGHT * eased;
    } else {
      let u = (age - FLY_OFF_GRAVITY_TIME_MS) / (FLY_OFF_GRAVITY_TIME_MS * 2), eased = u * u;
      dy = -FLY_OFF_GRAVITY_HEIGHT + (FLY_OFF_GRAVITY_HEIGHT + FLY_OFF_DOWN_DISTANCE) * eased;
    }
    let su = Math.min(1, age / FLY_OFF_SCALE_MS), sEased = 1 - (1 - su) * (1 - su), scale = 1 - (1 - FLY_OFF_SCALE_TARGET) * sEased, alpha = Math.max(0, 1 - age / FLY_OFF_FADE_MS);
    return { dy, scale, alpha };
  }
  function drawHitCircle(ctx, hit, x2, y, scaleFactor, alpha, timeMs, skin, beatmap, comboNow) {
    let r = (hit.isStrong ? STRONG_NOTE_RADIUS_PX : NOTE_RADIUS_PX) * scaleFactor, colour = hit.isRim ? KAT_COLOUR : DON_COLOUR, baseStem = hit.isStrong ? "taikobigcircle" : "taikohitcircle", overlayStem = hit.isStrong ? "taikobigcircleoverlay" : "taikohitcircleoverlay", base = skin ? skinImg2(skin.images, baseStem) : void 0, prevAlpha = ctx.globalAlpha;
    if (alpha < 1 && (ctx.globalAlpha = prevAlpha * alpha), base !== void 0) {
      let d = r * 2;
      if (drawCentredBitmap(ctx, tintBitmap3(base, colour), x2, y, d), skin !== void 0) {
        let frames = resolveSkinFrames(skin.images, overlayStem), overlayFrames = frames.length > 0 ? frames : hit.isStrong ? resolveSkinFrames(skin.images, "taikohitcircleoverlay") : [];
        if (overlayFrames.length > 0) {
          let frameIdx = 0;
          if (overlayFrames.length > 1) {
            let tp = getUninheritedAt(beatmap.timingPoints, hit.time);
            frameIdx = bpmPacedOverlayFrame(comboNow, timeMs, tp.time, tp.beatLength, overlayFrames.length);
          }
          let baseLogicalMax = baseLogicalExtent(skin.images, baseStem, base), f = overlayFrames[frameIdx];
          drawOverlayNative(ctx, f.bitmap, f.pixelScale, x2, y, baseLogicalMax, d);
        }
      }
    } else
      ctx.fillStyle = colour, ctx.beginPath(), ctx.arc(x2, y, r, 0, Math.PI * 2), ctx.fill(), ctx.strokeStyle = "rgba(255,255,255,0.92)", ctx.lineWidth = hit.isStrong ? 3 : 2, ctx.stroke();
    alpha < 1 && (ctx.globalAlpha = prevAlpha);
  }
  function drawHit(ctx, hit, timeMs, scrollVel, skin, judgmentByNote, beatmap, comboNow, isHD) {
    let r = hit.isStrong ? STRONG_NOTE_RADIUS_PX : NOTE_RADIUS_PX, judged = judgmentByNote.get(hit.noteId);
    if (judged !== void 0 && timeMs >= judged.time) {
      if (isHD) return;
      if (judged.judgement === 0) {
        let age = timeMs - judged.time;
        if (age >= MISS_FADE_MS) return;
        let x3 = objectX(hit.time, timeMs, scrollVel);
        if (x3 < LANE_LEFT_X - r - 4 || x3 > LANE_RIGHT_X + r + 4) return;
        let alpha2 = 1 - age / MISS_FADE_MS;
        drawHitCircle(ctx, hit, x3, LANE_CENTRE_Y2, 1, alpha2, timeMs, skin, beatmap, comboNow);
      }
      return;
    }
    let x2 = objectX(hit.time, timeMs, scrollVel);
    if (x2 < LANE_LEFT_X - r - 4 || x2 > LANE_RIGHT_X + r + 4) return;
    let alpha = isHD ? taikoHiddenAlpha(hit.time, timeMs, scrollVel) : 1;
    if (alpha <= 0) {
      isEditorSelected(ctx, hit.sourceIndex) && hoverCircle(ctx, x2, LANE_CENTRE_Y2, r, hit.sourceIndex);
      return;
    }
    drawHitCircle(ctx, hit, x2, LANE_CENTRE_Y2, 1, alpha, timeMs, skin, beatmap, comboNow), hoverCircle(ctx, x2, LANE_CENTRE_Y2, r, hit.sourceIndex);
  }
  function drawFlyingHits(ctx, objects2, objectVel, firstIdx, lastIdx, timeMs, skin, judgmentByNote, beatmap, comboNow) {
    for (let i2 = firstIdx; i2 <= lastIdx; i2++) {
      let o = objects2[i2];
      if (o.kind !== "hit") continue;
      let judged = judgmentByNote.get(o.noteId);
      if (judged === void 0 || judged.judgement === 0) continue;
      let age = timeMs - judged.time;
      if (age < 0 || age >= FLY_OFF_TOTAL_MS) continue;
      let x2 = objectX(o.time, timeMs, objectVel[i2]);
      if (x2 < -200 || x2 > LOGICAL_W + 200) continue;
      let { dy, scale, alpha } = flyingHitTransform(age);
      alpha <= 0 || drawHitCircle(ctx, o, x2, LANE_CENTRE_Y2 + dy, scale, alpha, timeMs, skin, beatmap, comboNow);
    }
  }
  function drawDrumRollFlyingHits(ctx, objects2, objectVel, firstIdx, lastIdx, timeMs, skin, hitResults, beatmap, comboNow) {
    for (let i2 = firstIdx; i2 <= lastIdx; i2++) {
      let o = objects2[i2];
      if (o.kind !== "drumroll") continue;
      let vel = objectVel[i2];
      for (let th of drumrollTickHits(hitResults, o.sourceIndex)) {
        let age = timeMs - th.time;
        if (age < 0 || age >= FLY_OFF_TOTAL_MS) continue;
        let x2 = objectX(th.time, timeMs, vel);
        if (x2 < -200 || x2 > LOGICAL_W + 200) continue;
        let { dy, scale, alpha } = flyingHitTransform(age);
        if (alpha <= 0) continue;
        let note = {
          kind: "hit",
          time: th.time,
          isRim: th.isRim,
          isStrong: o.isStrong,
          hitSound: 0,
          sourceIndex: o.sourceIndex,
          noteId: -1
          // synthetic; never looked up in judgmentByNote
        };
        drawHitCircle(ctx, note, x2, LANE_CENTRE_Y2 + dy, scale, alpha, timeMs, skin, beatmap, comboNow);
      }
    }
  }
  var _drumrollHitsByResults = /* @__PURE__ */ new WeakMap(), _EMPTY_DRUMROLL_HITS = Object.freeze([]);
  function drumrollTickHits(results, sourceIndex) {
    let map = _drumrollHitsByResults.get(results);
    if (map === void 0) {
      map = /* @__PURE__ */ new Map();
      for (let r of results) {
        if (!r.comboIgnore || r.strong === !0) continue;
        let arr = map.get(r.objectIndex);
        arr === void 0 && (arr = [], map.set(r.objectIndex, arr)), arr.push({ time: r.time, isRim: (r.hitSound & 8) !== 0 });
      }
      _drumrollHitsByResults.set(results, map);
    }
    return map.get(sourceIndex) ?? _EMPTY_DRUMROLL_HITS;
  }
  function computeDrumrollTint(roll, results, timeMs) {
    let halfWin = roll.tickInterval / 2, tickHits = drumrollTickHits(results, roll.sourceIndex), rolling = 0, prev = 0, lastChange = -1 / 0, hi = 0;
    for (let tt of roll.tickTimes) {
      let deadline = tt + halfWin;
      for (; hi < tickHits.length && tickHits[hi].time < tt - halfWin; ) hi++;
      let wasHit = !1, eventTime;
      if (hi < tickHits.length && tickHits[hi].time <= deadline ? (wasHit = !0, eventTime = tickHits[hi].time, hi++) : eventTime = deadline, eventTime > timeMs) break;
      let before = rolling;
      rolling = wasHit ? Math.min(DRUMROLL_TICKS_TO_ENGAGE, rolling + 1) : Math.max(0, rolling - 1), rolling !== before && (prev = before, lastChange = eventTime);
    }
    let fadeT = isFinite(lastChange) ? Math.max(0, Math.min(1, (timeMs - lastChange) / DRUMROLL_FADE_MS)) : 1, f = (prev + (rolling - prev) * fadeT) / DRUMROLL_TICKS_TO_ENGAGE, r = Math.round(DRUMROLL_IDLE_RGB.r + (DRUMROLL_ENGAGED_RGB.r - DRUMROLL_IDLE_RGB.r) * f), g = Math.round(DRUMROLL_IDLE_RGB.g + (DRUMROLL_ENGAGED_RGB.g - DRUMROLL_IDLE_RGB.g) * f), b = Math.round(DRUMROLL_IDLE_RGB.b + (DRUMROLL_ENGAGED_RGB.b - DRUMROLL_IDLE_RGB.b) * f);
    return `rgb(${r}, ${g}, ${b})`;
  }
  function drawDrumRoll(ctx, roll, timeMs, scrollVel, skin, hitResults) {
    let tint = computeDrumrollTint(roll, hitResults, timeMs), xHead = objectX(roll.time, timeMs, scrollVel), xEnd = objectX(roll.endTime, timeMs, scrollVel), r = roll.isStrong ? STRONG_NOTE_RADIUS_PX : NOTE_RADIUS_PX, rollMiddle = skin ? skinImg2(skin.images, "taiko-roll-middle") : void 0, rollEnd = skin ? skinImg2(skin.images, "taiko-roll-end") : void 0, headStem = roll.isStrong ? "taikobigcircle" : "taikohitcircle", overlayStem = roll.isStrong ? "taikobigcircleoverlay" : "taikohitcircleoverlay", headBase = skin ? skinImg2(skin.images, headStem) : void 0, headOverlay = skin ? skinImg2(skin.images, overlayStem) : void 0, tickSprite = skin ? skinImg2(skin.images, "sliderscorepoint") : void 0, bodyVisible = xEnd > LANE_LEFT_X - 4 && xHead < LANE_RIGHT_X + r + 4;
    if (bodyVisible && rollMiddle !== void 0 && rollEnd !== void 0) {
      let d = r * 2, endAspect = rollEnd.width / rollEnd.height, endDrawW = d * endAspect, midX1 = xHead, midX2 = xEnd;
      if (midX2 > midX1) {
        let tintedMid = tintBitmap3(rollMiddle, tint);
        ctx.drawImage(tintedMid, midX1, LANE_CENTRE_Y2 - d / 2, midX2 - midX1, d);
      }
      let tintedEnd = tintBitmap3(rollEnd, tint);
      ctx.drawImage(tintedEnd, xEnd, LANE_CENTRE_Y2 - d / 2, endDrawW, d);
    } else bodyVisible && (ctx.fillStyle = tint, ctx.beginPath(), ctx.moveTo(xHead, LANE_CENTRE_Y2 - r), ctx.lineTo(xEnd, LANE_CENTRE_Y2 - r), ctx.arc(xEnd, LANE_CENTRE_Y2, r, -Math.PI / 2, Math.PI / 2), ctx.lineTo(xHead, LANE_CENTRE_Y2 + r), ctx.closePath(), ctx.fill(), ctx.strokeStyle = "rgba(255,255,255,0.55)", ctx.lineWidth = 1, ctx.stroke());
    for (let tt of roll.tickTimes) {
      let xt = objectX(tt, timeMs, scrollVel);
      xt < LANE_LEFT_X - 4 || xt > LANE_RIGHT_X + 4 || (tickSprite !== void 0 ? drawCentredBitmap(ctx, tickSprite, xt, LANE_CENTRE_Y2, 10) : (ctx.fillStyle = "rgba(255,255,255,0.55)", ctx.beginPath(), ctx.arc(xt, LANE_CENTRE_Y2, 3, 0, Math.PI * 2), ctx.fill()));
    }
    if (xHead >= LANE_LEFT_X - r - 4 && xHead <= LANE_RIGHT_X + r + 4)
      if (headBase !== void 0) {
        let d = r * 2;
        if (drawCentredBitmap(ctx, tintBitmap3(headBase, tint), xHead, LANE_CENTRE_Y2, d), headOverlay !== void 0) {
          let baseLogicalMax = baseLogicalExtent(skin.images, headStem, headBase), ovScale = skin.images.has(`${overlayStem}@2x.png`) ? 0.5 : 1;
          drawOverlayNative(ctx, headOverlay, ovScale, xHead, LANE_CENTRE_Y2, baseLogicalMax, d);
        }
      } else
        ctx.fillStyle = tint, ctx.beginPath(), ctx.arc(xHead, LANE_CENTRE_Y2, r, 0, Math.PI * 2), ctx.fill(), ctx.strokeStyle = "rgba(255,255,255,0.92)", ctx.lineWidth = roll.isStrong ? 3 : 2, ctx.stroke();
  }
  var SWELL_DISPLAY_OFFSET_X = 250, SWELL_DISPLAY_OFFSET_Y = 100, SWELL_BODY_BASE_SCALE = 0.8, SWELL_APPROACH_START_SCALE = 1.86 * SWELL_BODY_BASE_SCALE, SWELL_APPROACH_END_SCALE = 0.1 * SWELL_BODY_BASE_SCALE, SWELL_APPROACH_ALPHA = 0.8, SWELL_FADE_IN_MS = 200, SWELL_FADE_OUT_MS = 300, SWELL_BODY_BUMP_PER_HIT = 0.02, SWELL_BODY_BUMP_MAX = 0.94 - SWELL_BODY_BASE_SCALE, SWELL_BODY_BUMP_DECAY_MS = 240, RADIANS_PER_HIT = Math.PI, SWELL_CLEAR_Y_START = -40, SWELL_CLEAR_Y_DELTA = -90 * (768 / 480), SWELL_CLEAR_MOVE_MS = 240, SWELL_CLEAR_FADE_IN_MS = 120, SWELL_COUNTER_Y_OFFSET = 130;
  function skinSpriteNatural(images, stem) {
    let at2x = images.get(`${stem}@2x.png`);
    if (at2x !== void 0 && at2x.width > 1) return { bitmap: at2x, pixelScale: 0.5 };
    let at1x = images.get(`${stem}.png`);
    if (at1x !== void 0 && at1x.width > 1) return { bitmap: at1x, pixelScale: 1 };
  }
  function drawSpriteNatural(ctx, sprite, cx, cy, scale) {
    let px = sprite.bitmap.width * sprite.pixelScale * scale * PLAYFIELD_SCALE2, py = sprite.bitmap.height * sprite.pixelScale * scale * PLAYFIELD_SCALE2;
    ctx.drawImage(sprite.bitmap, cx - px / 2, cy - py / 2, px, py);
  }
  function scoreDigitNatural(images, digit) {
    return skinSpriteNatural(images, `score-${digit}`);
  }
  function drawScoreDigits(ctx, images, text, cx, cy, textScale) {
    let sprites = [], totalW = 0, maxH = 0;
    for (let ch of text) {
      let sp = scoreDigitNatural(images, ch);
      if (sp === void 0) return;
      sprites.push(sp), totalW += sp.bitmap.width * sp.pixelScale * textScale * PLAYFIELD_SCALE2;
      let h = sp.bitmap.height * sp.pixelScale * textScale * PLAYFIELD_SCALE2;
      h > maxH && (maxH = h);
    }
    let x2 = cx - totalW / 2;
    for (let sp of sprites) {
      let w = sp.bitmap.width * sp.pixelScale * textScale * PLAYFIELD_SCALE2, h = sp.bitmap.height * sp.pixelScale * textScale * PLAYFIELD_SCALE2;
      ctx.drawImage(sp.bitmap, x2, cy - h / 2, w, h), x2 += w;
    }
  }
  function drawSwell(ctx, swell, timeMs, scrollVel, progress2, skin) {
    if (skin === void 0) return;
    let sprWarning = skinSpriteNatural(skin.images, "spinner-warning"), sprCircle = skinSpriteNatural(skin.images, "spinner-circle"), sprApproach = skinSpriteNatural(skin.images, "spinner-approachcircle"), sprOsu = skinSpriteNatural(skin.images, "spinner-osu");
    if (sprWarning === void 0 && sprCircle === void 0 && sprApproach === void 0 && sprOsu === void 0) return;
    let numHits = 0;
    if (progress2 !== void 0)
      for (let t of progress2.tickTimes)
        if (t <= timeMs) numHits++;
        else break;
    let remaining = Math.max(0, swell.requiredHits - numHits), terminalTime = progress2?.completionTime ?? swell.endTime, completed = progress2?.completionTime !== void 0, visibleTo = terminalTime + SWELL_FADE_OUT_MS, visibleFrom = swell.time - 4e3;
    if (timeMs < visibleFrom || timeMs > visibleTo) return;
    let scrollX = objectX(swell.time, timeMs, scrollVel), cx = timeMs >= swell.time ? Math.max(HIT_TARGET_X2, scrollX) : scrollX, cy = LANE_CENTRE_Y2, offX = SWELL_DISPLAY_OFFSET_X * PLAYFIELD_SCALE2, offY = SWELL_DISPLAY_OFFSET_Y * PLAYFIELD_SCALE2, clusterCx = cx + offX, clusterCy = cy + offY, cull = 800;
    if (cx > LANE_RIGHT_X + cull || cx < LANE_LEFT_X - cull) return;
    let containerAlpha = 1;
    if (timeMs > terminalTime) {
      let t = (timeMs - terminalTime) / SWELL_FADE_OUT_MS, u = 1 - Math.min(1, t);
      if (containerAlpha = u * u, containerAlpha <= 0) return;
    }
    if (ctx.save(), ctx.globalAlpha = containerAlpha, sprWarning !== void 0 && timeMs < swell.time + SWELL_FADE_IN_MS) {
      let activeT = timeMs - swell.time, wx = cx, wy = cy, wScale = 1, wAlpha = 1;
      if (activeT >= 0) {
        let tProg = activeT / SWELL_FADE_IN_MS;
        wx = cx + offX * tProg, wy = cy + offY * tProg, wScale = 1 + 2 * tProg, wAlpha = 1 - tProg;
      }
      wAlpha > 0 && (ctx.save(), ctx.globalAlpha *= wAlpha, drawSpriteNatural(ctx, sprWarning, wx, wy, wScale), hoverCircle(ctx, wx, wy, Math.max(sprWarning.bitmap.width, sprWarning.bitmap.height) * sprWarning.pixelScale * wScale * PLAYFIELD_SCALE2 / 2, swell.sourceIndex), ctx.restore());
    }
    if (timeMs >= swell.time) {
      let activeT = timeMs - swell.time, duration = Math.max(1, swell.endTime - swell.time), fadeIn = Math.min(1, activeT / SWELL_FADE_IN_MS);
      if (sprApproach !== void 0) {
        let tProg = Math.min(1, activeT / duration), approachScale = SWELL_APPROACH_START_SCALE + (SWELL_APPROACH_END_SCALE - SWELL_APPROACH_START_SCALE) * tProg;
        completed && timeMs >= terminalTime && (approachScale = SWELL_APPROACH_END_SCALE), ctx.save(), ctx.globalAlpha *= SWELL_APPROACH_ALPHA * fadeIn, drawSpriteNatural(ctx, sprApproach, clusterCx, clusterCy, approachScale), fadeIn > 0 && hoverCircle(ctx, clusterCx, clusterCy, Math.max(sprApproach.bitmap.width, sprApproach.bitmap.height) * sprApproach.pixelScale * approachScale * PLAYFIELD_SCALE2 / 2, swell.sourceIndex), ctx.restore();
      }
      if (sprCircle !== void 0) {
        let bumpAccum = 0;
        if (progress2 !== void 0)
          for (let i2 = progress2.tickTimes.length - 1; i2 >= 0; i2--) {
            let t = progress2.tickTimes[i2];
            if (t > timeMs) continue;
            let age = timeMs - t;
            if (age >= SWELL_BODY_BUMP_DECAY_MS) break;
            if (bumpAccum += SWELL_BODY_BUMP_PER_HIT * (1 - age / SWELL_BODY_BUMP_DECAY_MS), bumpAccum >= SWELL_BODY_BUMP_MAX) {
              bumpAccum = SWELL_BODY_BUMP_MAX;
              break;
            }
          }
        let bodyScale = SWELL_BODY_BASE_SCALE + bumpAccum;
        if (completed && timeMs >= terminalTime) {
          let cAge = timeMs - terminalTime, cT = Math.min(1, cAge / SWELL_FADE_OUT_MS), outQuad2 = 1 - (1 - cT) * (1 - cT);
          bodyScale += 0.05 * outQuad2;
        }
        let rotation = numHits * RADIANS_PER_HIT;
        ctx.save(), ctx.globalAlpha *= fadeIn, ctx.translate(clusterCx, clusterCy), ctx.rotate(rotation), drawSpriteNatural(ctx, sprCircle, 0, 0, bodyScale), ctx.restore(), fadeIn > 0 && hoverCircle(ctx, clusterCx, clusterCy, Math.max(sprCircle.bitmap.width, sprCircle.bitmap.height) * sprCircle.pixelScale * bodyScale * PLAYFIELD_SCALE2 / 2, swell.sourceIndex);
      }
      let textScale = swell.requiredHits > 0 ? 1.6 - 0.6 * (remaining / swell.requiredHits) : 1.6, textCy = clusterCy + SWELL_COUNTER_Y_OFFSET * PLAYFIELD_SCALE2;
      ctx.save(), ctx.globalAlpha *= fadeIn, drawScoreDigits(ctx, skin.images, String(remaining), clusterCx, textCy, textScale), ctx.restore();
    }
    if (completed && sprOsu !== void 0) {
      let cAge = timeMs - progress2.completionTime;
      if (cAge >= 0) {
        let moveProg = Math.min(1, cAge / SWELL_CLEAR_MOVE_MS), fadeIn = Math.min(1, cAge / SWELL_CLEAR_FADE_IN_MS), yOffset = (SWELL_CLEAR_Y_START + SWELL_CLEAR_Y_DELTA * moveProg) * PLAYFIELD_SCALE2;
        ctx.save(), ctx.globalAlpha *= fadeIn, drawSpriteNatural(ctx, sprOsu, clusterCx, clusterCy + yOffset, 1), fadeIn > 0 && hoverCircle(ctx, clusterCx, clusterCy + yOffset, Math.max(sprOsu.bitmap.width, sprOsu.bitmap.height) * sprOsu.pixelScale * PLAYFIELD_SCALE2 / 2, swell.sourceIndex), ctx.restore();
      }
    }
    ctx.restore();
  }
  function drawObject(ctx, o, timeMs, scrollVel, skin, judgmentByNote, beatmap, comboNow, hitResults, isHD) {
    if (o.kind === "hit") drawHit(ctx, o, timeMs, scrollVel, skin, judgmentByNote, beatmap, comboNow, isHD);
    else if (o.kind === "drumroll") {
      drawDrumRoll(ctx, o, timeMs, scrollVel, skin, hitResults);
      let x2 = objectX(o.time, timeMs, scrollVel), end = objectX(o.endTime, timeMs, scrollVel);
      hoverRect(ctx, x2 - NOTE_RADIUS_PX, LANE_CENTRE_Y2 - NOTE_RADIUS_PX, Math.max(0, end - x2) + 2 * NOTE_RADIUS_PX, 2 * NOTE_RADIUS_PX, o.sourceIndex);
    }
  }
  var GLOW_BASE_SCALE = 0.8, GLOW_TINT = "rgb(255, 228, 0)", GLOW_FADE_IN_PER_MS = 1 / 100, GLOW_FADE_OUT_PER_MS = 1 / 600, GLOW_PULSE_BUMP = 0.15, GLOW_PULSE_MS = 80;
  function outQuadEase(t) {
    let x2 = t <= 0 ? 0 : t >= 1 ? 1 : t;
    return 1 - (1 - x2) * (1 - x2);
  }
  function lastKiaiTransitionAt(tps, timeMs) {
    let prev = !1, transitionTime = -1 / 0, kiaiOn = !1;
    for (let tp of tps) {
      if (tp.time > timeMs) break;
      tp.kiai !== prev && (transitionTime = tp.time, kiaiOn = tp.kiai, prev = tp.kiai);
    }
    return { transitionTime, kiaiOn };
  }
  function drawTaikoGlow(ctx, beatmap, results, timeMs, skin) {
    if (skin === void 0) return;
    let glowSprite = skinSpriteNatural(skin.images, "taiko-glow");
    if (glowSprite === void 0) return;
    let { transitionTime, kiaiOn } = lastKiaiTransitionAt(beatmap.timingPoints, timeMs);
    if (!isFinite(transitionTime)) return;
    let elapsed = timeMs - transitionTime, alpha = kiaiOn ? Math.min(1, elapsed * GLOW_FADE_IN_PER_MS) : Math.max(0, 1 - elapsed * GLOW_FADE_OUT_PER_MS);
    if (alpha <= 0) return;
    let pulse = 0;
    if (kiaiOn) {
      let n = results.length, lo = 0, hi = n;
      for (; lo < hi; ) {
        let mid = lo + hi >>> 1;
        results[mid].time <= timeMs ? lo = mid + 1 : hi = mid;
      }
      for (let i2 = lo - 1; i2 >= 0; i2--) {
        let r = results[i2], age = timeMs - r.time;
        if (age > GLOW_PULSE_MS) break;
        if (!r.comboIgnore && r.judgement !== 0) {
          pulse = GLOW_PULSE_BUMP * (1 - outQuadEase(age / GLOW_PULSE_MS));
          break;
        }
      }
    }
    let scale = GLOW_BASE_SCALE + pulse;
    ctx.save(), ctx.globalAlpha = alpha;
    let tinted2 = tintBitmap3(glowSprite.bitmap, GLOW_TINT), d = Math.min(glowSprite.bitmap.width, glowSprite.bitmap.height) * glowSprite.pixelScale * scale * PLAYFIELD_SCALE2;
    drawCentredBitmap(ctx, tinted2, HIT_TARGET_X2, LANE_CENTRE_Y2, d), ctx.restore();
  }
  var EXPLOSION_FADE_IN_MS = 120, EXPLOSION_FADE_OUT_MS = 180, EXPLOSION_LIFETIME_MS = EXPLOSION_FADE_IN_MS + EXPLOSION_FADE_OUT_MS, STRONG_CROSSFADE_MS = 50;
  function explosionStemFor(judgement, strong) {
    if (judgement === 300) return strong ? "taiko-hit300k" : "taiko-hit300";
    if (judgement === 100) return strong ? "taiko-hit100k" : "taiko-hit100";
    if (judgement === 0) return "taiko-hit0";
  }
  function explosionScalePunch(age) {
    return age < 96 ? 0.6 + (1.1 - 0.6) * (age / 96) : age < 144 ? 1.1 + (0.9 - 1.1) * ((age - 96) / 48) : age < 168 ? 0.9 + (1 - 0.9) * ((age - 144) / 24) : 1;
  }
  function outQuintLocal(t) {
    let u = 1 - (t <= 0 ? 0 : t >= 1 ? 1 : t);
    return 1 - u * u * u * u * u;
  }
  function multiFrameIndexAt(age, frameCount) {
    let frameLen = 1e3 / frameCount, idx = Math.floor(age / frameLen);
    return idx >= frameCount ? frameCount - 1 : Math.max(0, idx);
  }
  function hasTaikoExplosion(skin) {
    if (skin === void 0) return !1;
    let i2 = skin.images;
    return i2.has("taiko-hit300.png") || i2.has("taiko-hit300@2x.png") || i2.has("taiko-hit300-0.png") || i2.has("taiko-hit300-0@2x.png");
  }
  function drawHitExplosions(ctx, results, timeMs, skin) {
    if (skin === void 0 || !hasTaikoExplosion(skin)) return;
    let lookbackMs = EXPLOSION_LIFETIME_MS + 64, n = results.length;
    if (n === 0) return;
    let lo = 0, hi = n;
    for (; lo < hi; ) {
      let mid = lo + hi >>> 1;
      results[mid].time <= timeMs ? lo = mid + 1 : hi = mid;
    }
    let lastIdx = lo - 1;
    for (let i2 = lastIdx; i2 >= 0; i2--) {
      let r = results[i2];
      if (timeMs - r.time > lookbackMs) break;
      if (r.comboIgnore) continue;
      let age = timeMs - r.time;
      if (age < 0 || age >= EXPLOSION_LIFETIME_MS) continue;
      let baseStem = explosionStemFor(r.judgement, !1);
      if (baseStem === void 0) continue;
      let baseFrames = resolveSkinFrames(skin.images, baseStem);
      if (baseFrames.length === 0) continue;
      let alpha = age < EXPLOSION_FADE_IN_MS ? age / EXPLOSION_FADE_IN_MS : 1 - (age - EXPLOSION_FADE_IN_MS) / EXPLOSION_FADE_OUT_MS;
      if (alpha <= 0) continue;
      let normalAlpha = alpha, strongAlpha = 0, strongFrames = [];
      if (r.strong && r.judgement !== 0 && r.strongSecondHitTime !== void 0) {
        let strongStem = explosionStemFor(r.judgement, !0);
        if (strongStem !== void 0 && (strongFrames = resolveSkinFrames(skin.images, strongStem), strongFrames.length > 0)) {
          let xfAge = timeMs - r.strongSecondHitTime;
          if (xfAge >= 0) {
            let t = outQuintLocal(xfAge / STRONG_CROSSFADE_MS);
            strongAlpha = t * alpha, normalAlpha = (1 - t) * alpha;
          }
        }
      }
      let isMultiFrameBase = baseFrames.length > 1, isMultiFrameStrong = strongFrames.length > 1, punch = isMultiFrameBase || isMultiFrameStrong ? 1 : explosionScalePunch(age);
      if (normalAlpha > 0) {
        let idx = isMultiFrameBase ? multiFrameIndexAt(age, baseFrames.length) : 0, sp = baseFrames[idx];
        ctx.save(), ctx.globalAlpha = normalAlpha, drawSpriteNatural(ctx, sp, HIT_TARGET_X2, LANE_CENTRE_Y2, punch), ctx.restore();
      }
      if (strongAlpha > 0 && strongFrames.length > 0) {
        let strongAge = timeMs - (r.strongSecondHitTime ?? r.time), idx = isMultiFrameStrong ? multiFrameIndexAt(strongAge, strongFrames.length) : 0, sp = strongFrames[idx];
        ctx.save(), ctx.globalAlpha = strongAlpha, drawSpriteNatural(ctx, sp, HIT_TARGET_X2, LANE_CENTRE_Y2, punch), ctx.restore();
      }
    }
  }
  var MASCOT_SCALE = 0.6, MASCOT_FEET_Y = PLAYFIELD_TOP_Y2 + 0.2 * PLAYFIELD_H_PX2, MASCOT_ANCHOR_X = 4, MASCOT_CLEAR_FRAME_MS = 100, MASCOT_CLEAR_ORDER = [0, 1, 2, 3, 4, 5, 6, 5, 6, 5, 4, 3, 2, 1, 0], MASCOT_CLEAR_TOTAL_MS = MASCOT_CLEAR_FRAME_MS * MASCOT_CLEAR_ORDER.length;
  function resolvePippidonFrames(images, stem) {
    let frames = [];
    for (let i2 = 0; ; i2++) {
      let numbered = skinSpriteNatural(images, `${stem}${i2}`);
      if (numbered !== void 0) {
        frames.push(numbered);
        continue;
      }
      if (i2 === 0) {
        let bare = skinSpriteNatural(images, stem);
        if (bare !== void 0) {
          frames.push(bare);
          continue;
        }
      }
      break;
    }
    return frames;
  }
  function lastComboAffectingResult(results, timeMs) {
    let n = results.length;
    if (n === 0) return;
    let lo = 0, hi = n;
    for (; lo < hi; ) {
      let mid = lo + hi >>> 1;
      results[mid].time <= timeMs ? lo = mid + 1 : hi = mid;
    }
    for (let i2 = lo - 1; i2 >= 0; i2--) {
      let r = results[i2];
      if (!r.comboIgnore)
        return r;
    }
  }
  function lastClearTriggerTime(results, comboFrames, timeMs) {
    let cn = comboFrames.length, cLo = 0, cHi = cn;
    for (; cLo < cHi; ) {
      let mid = cLo + cHi >>> 1;
      comboFrames[mid].time <= timeMs ? cLo = mid + 1 : cHi = mid;
    }
    let trigger = -1 / 0;
    for (let i2 = cLo - 1; i2 >= 0; i2--) {
      let cf = comboFrames[i2];
      if (timeMs - cf.time > MASCOT_CLEAR_TOTAL_MS + 16) break;
      if (cf.combo > 0 && cf.combo % 50 === 0) {
        trigger = cf.time;
        break;
      }
    }
    let rn = results.length, rLo = 0, rHi = rn;
    for (; rLo < rHi; ) {
      let mid = rLo + rHi >>> 1;
      results[mid].time <= timeMs ? rLo = mid + 1 : rHi = mid;
    }
    for (let i2 = rLo - 1; i2 >= 0; i2--) {
      let r = results[i2];
      if (timeMs - r.time > MASCOT_CLEAR_TOTAL_MS + 16) break;
      if (r.comboIgnore && r.strong === !0 && r.judgement > 0) {
        r.time > trigger && (trigger = r.time);
        break;
      }
    }
    return isFinite(trigger) ? trigger : void 0;
  }
  function drawTaikoMascot(ctx, beatmap, results, comboFrames, timeMs, skin) {
    if (skin === void 0) return;
    let clearTrigger = lastClearTriggerTime(results, comboFrames, timeMs), state, clearAge = 0;
    if (clearTrigger !== void 0)
      if (clearAge = timeMs - clearTrigger, clearAge < MASCOT_CLEAR_TOTAL_MS)
        state = "clear";
      else {
        let lastR = lastComboAffectingResult(results, timeMs), { kiai } = getTimingAt2(beatmap.timingPoints, timeMs);
        lastR && lastR.judgement === 0 ? state = "fail" : kiai ? state = "kiai" : state = "idle";
      }
    else {
      let lastR = lastComboAffectingResult(results, timeMs), { kiai } = getTimingAt2(beatmap.timingPoints, timeMs);
      lastR && lastR.judgement === 0 ? state = "fail" : kiai ? state = "kiai" : state = "idle";
    }
    let stateStem = `pippidon${state}`, frames = resolvePippidonFrames(skin.images, stateStem);
    if (frames.length === 0) return;
    let frameIdx;
    if (state === "clear") {
      let seqIdx = Math.min(MASCOT_CLEAR_ORDER.length - 1, Math.floor(clearAge / MASCOT_CLEAR_FRAME_MS)), target = MASCOT_CLEAR_ORDER[seqIdx];
      frameIdx = Math.min(target, frames.length - 1);
    } else {
      let tp = getUninheritedAt(beatmap.timingPoints, timeMs);
      frameIdx = ((tp.beatLength > 0 ? Math.floor((timeMs - tp.time) / tp.beatLength) : 0) % frames.length + frames.length) % frames.length;
    }
    let sp = frames[frameIdx], naturalW = sp.bitmap.width * sp.pixelScale, naturalH = sp.bitmap.height * sp.pixelScale, drawW = naturalW * MASCOT_SCALE, drawH = naturalH * MASCOT_SCALE, dx = MASCOT_ANCHOR_X, dy = MASCOT_FEET_Y - drawH;
    ctx.drawImage(sp.bitmap, dx, dy, drawW, drawH);
  }
  function activeActionsAt(events, timeMs, windowMs) {
    let out = {
      LeftRim: -1 / 0,
      LeftCentre: -1 / 0,
      RightCentre: -1 / 0,
      RightRim: -1 / 0
    }, n = events.length;
    if (n === 0) return out;
    let minT = timeMs - windowMs, lo = 0, hi = n;
    for (; lo < hi; ) {
      let mid = lo + hi >>> 1;
      events[mid].time < minT ? lo = mid + 1 : hi = mid;
    }
    for (let i2 = lo; i2 < n; i2++) {
      let ev = events[i2];
      if (ev.time > timeMs) break;
      ev.time > out[ev.action] && (out[ev.action] = ev.time);
    }
    return out;
  }
  function drawInputDrum(ctx, events, timeMs, skin, holdMs, fadeMs) {
    let cx = INPUT_DRUM_W_PX / 2, cy = LANE_CENTRE_Y2, outerR = PLAYFIELD_H_PX2 * 0.46, innerR = outerR * 0.62, active = activeActionsAt(events, timeMs, holdMs + fadeMs), intensity = (lastT) => {
      if (!isFinite(lastT)) return 0;
      let age = timeMs - lastT;
      return Math.max(0, 1 - Math.max(0, age - holdMs) / fadeMs);
    }, drumOuter = skin ? skinSpriteNatural(skin.images, "taiko-drum-outer") : void 0, drumInner = skin ? skinSpriteNatural(skin.images, "taiko-drum-inner") : void 0;
    if (drumOuter !== void 0 && drumInner !== void 0) {
      let negAdjust = INPUT_DRUM_W_PX / 1.6, v = skinVersionAsNumber(skin?.config.version ?? ""), leftCentre, rightCentre, leftRim, rightRim;
      v >= 2.1 ? (leftCentre = [0, 0], rightCentre = [(negAdjust - 56) * 1.6, 0], leftRim = [0, 0], rightRim = [(negAdjust - 56) * 1.6, 0]) : (leftCentre = [18 * 1.6, 31 * 1.6], rightCentre = [(negAdjust - 54) * 1.6, 31 * 1.6], leftRim = [8 * 1.6, 23 * 1.6], rightRim = [(negAdjust - 53) * 1.6, 23 * 1.6]);
      let drawSprite3 = (sprite, pos, origin, flipX, alpha) => {
        if (alpha <= 0) return;
        let w = sprite.bitmap.width * sprite.pixelScale * PLAYFIELD_SCALE2, h = sprite.bitmap.height * sprite.pixelScale * PLAYFIELD_SCALE2, ox = origin === "TR" ? w : 0;
        ctx.save(), ctx.globalAlpha = alpha, ctx.translate(pos[0], pos[1]), ctx.scale(flipX ? -1 : 1, 1), ctx.translate(-ox, 0), ctx.drawImage(sprite.bitmap, 0, 0, w, h), ctx.restore();
      };
      ctx.save(), ctx.beginPath(), ctx.rect(0, PLAYFIELD_TOP_Y2, INPUT_DRUM_W_PX, PLAYFIELD_H_PX2), ctx.clip(), ctx.translate(0, PLAYFIELD_TOP_Y2), drawSprite3(drumOuter, leftRim, "TR", !0, intensity(active.LeftRim)), drawSprite3(drumInner, leftCentre, "TL", !1, intensity(active.LeftCentre)), ctx.translate(INPUT_DRUM_W_PX, 0), ctx.scale(-1, 1), drawSprite3(drumOuter, rightRim, "TL", !0, intensity(active.RightRim)), drawSprite3(drumInner, rightCentre, "TR", !1, intensity(active.RightCentre)), ctx.restore();
      return;
    }
    ctx.fillStyle = "#0c1a24", ctx.beginPath(), ctx.arc(cx, cy, outerR, 0, Math.PI * 2), ctx.fill();
    let lr = intensity(active.LeftRim);
    lr > 0 && (ctx.fillStyle = `rgba(68, 141, 171, ${0.85 * lr})`, ctx.beginPath(), ctx.moveTo(cx, cy), ctx.arc(cx, cy, outerR, Math.PI / 2, -Math.PI / 2, !1), ctx.closePath(), ctx.fill());
    let rr = intensity(active.RightRim);
    rr > 0 && (ctx.fillStyle = `rgba(68, 141, 171, ${0.85 * rr})`, ctx.beginPath(), ctx.moveTo(cx, cy), ctx.arc(cx, cy, outerR, -Math.PI / 2, Math.PI / 2, !1), ctx.closePath(), ctx.fill()), ctx.strokeStyle = KAT_COLOUR, ctx.lineWidth = 4, ctx.beginPath(), ctx.arc(cx, cy, outerR, 0, Math.PI * 2), ctx.stroke(), ctx.fillStyle = "#1a0a0a", ctx.beginPath(), ctx.arc(cx, cy, innerR, 0, Math.PI * 2), ctx.fill();
    let lc = intensity(active.LeftCentre);
    lc > 0 && (ctx.fillStyle = `rgba(235, 69, 44, ${0.85 * lc})`, ctx.beginPath(), ctx.moveTo(cx, cy), ctx.arc(cx, cy, innerR, Math.PI / 2, -Math.PI / 2, !1), ctx.closePath(), ctx.fill());
    let rc = intensity(active.RightCentre);
    rc > 0 && (ctx.fillStyle = `rgba(235, 69, 44, ${0.85 * rc})`, ctx.beginPath(), ctx.moveTo(cx, cy), ctx.arc(cx, cy, innerR, -Math.PI / 2, Math.PI / 2, !1), ctx.closePath(), ctx.fill()), ctx.strokeStyle = DON_COLOUR, ctx.lineWidth = 4, ctx.beginPath(), ctx.arc(cx, cy, innerR, 0, Math.PI * 2), ctx.stroke(), ctx.strokeStyle = "rgba(255,255,255,0.15)", ctx.lineWidth = 1, ctx.beginPath(), ctx.moveTo(cx, cy - outerR), ctx.lineTo(cx, cy + outerR), ctx.stroke();
  }
  var visualScrollCache = /* @__PURE__ */ new WeakMap();
  function drawTaikoPlayfield(ctx, session, timeMs, options) {
    let visualSpeed = Number.isFinite(options.scrollSpeed) ? Math.max(0.25, Math.min(4, options.scrollSpeed)) : 1, adjusted = visualScrollCache.get(session);
    visualSpeed !== 1 && adjusted?.speed !== visualSpeed && (adjusted = { speed: visualSpeed, objects: session.objectVel.map((v) => v * visualSpeed), bars: session.barLineVel.map((v) => v * visualSpeed) }, visualScrollCache.set(session, adjusted));
    let objectVel = visualSpeed === 1 ? session.objectVel : adjusted.objects, barLineVel = visualSpeed === 1 ? session.barLineVel : adjusted.bars, maxScrollMs = session.maxScrollMs / visualSpeed, skin = session.skin, comboNow = comboAt(session.comboFrames, timeMs), isHD = options.modHidden, lookback = 500;
    for (let o of session.objects)
      if (o.kind !== "hit") {
        let d = o.endTime - o.time;
        d > lookback && (lookback = d);
      }
    lookback += 500, drawPlayfieldBackground(ctx, skin, session.beatmap.timingPoints, timeMs), drawTaikoGlow(ctx, session.beatmap, session.hitResults, timeMs, skin), drawHitTarget(ctx, skin), drawHitExplosions(ctx, session.hitResults, timeMs, skin), ctx.save(), ctx.beginPath(), ctx.rect(LANE_LEFT_X, 0, LANE_RIGHT_X - LANE_LEFT_X, LOGICAL_H), ctx.clip(), drawBarLines(ctx, session.barLines, barLineVel, timeMs, maxScrollMs, lookback, skin);
    let waveVelocity = scrollVelocityAt(session.beatmap, timeMs, !1, taikoScrollMultiplier(session.modDiff)) * visualSpeed;
    options.editorWaveform && waveVelocity > 0 && Number.isFinite(waveVelocity) && drawLaneWaveform(
      ctx,
      options.editorWaveform,
      timeMs,
      timeMs + LANE_WIDTH_PX / waveVelocity,
      (time) => objectX(time, timeMs, waveVelocity),
      !0,
      PLAYFIELD_TOP_Y2,
      PLAYFIELD_TOP_Y2 + PLAYFIELD_H_PX2
    ), drawSnapGuides(
      ctx,
      session.beatmap,
      timeMs,
      timeMs + maxScrollMs,
      options.editorSnapDivisor ?? 0,
      (time) => HIT_TARGET_X2 + (time - timeMs) * scrollVelocityAt(session.beatmap, time, !1, taikoScrollMultiplier(session.modDiff)) * visualSpeed,
      !0,
      PLAYFIELD_TOP_Y2,
      PLAYFIELD_TOP_Y2 + PLAYFIELD_H_PX2
    );
    let { firstIdx, lastIdx } = findObjectVisibleRange(session.objects, timeMs, maxScrollMs, lookback);
    for (let i2 = lastIdx; i2 >= firstIdx; i2--)
      drawObject(
        ctx,
        session.objects[i2],
        timeMs,
        objectVel[i2],
        skin,
        session.hitJudgmentByNote,
        session.beatmap,
        comboNow,
        session.hitResults,
        isHD
      );
    ctx.restore(), options.taikoFlyingHits && (drawFlyingHits(
      ctx,
      session.objects,
      objectVel,
      firstIdx,
      lastIdx,
      timeMs,
      skin,
      session.hitJudgmentByNote,
      session.beatmap,
      comboNow
    ), drawDrumRollFlyingHits(
      ctx,
      session.objects,
      objectVel,
      firstIdx,
      lastIdx,
      timeMs,
      skin,
      session.hitResults,
      session.beatmap,
      comboNow
    ));
    let previewRate = options.previewTapHoldMs ? session.modDiff.speed * options.userRate : 1;
    drawInputDrum(
      ctx,
      session.inputEvents,
      timeMs,
      skin,
      (options.previewTapHoldMs ?? 0) * previewRate,
      DRUM_FLASH_MS * previewRate
    );
    for (let i2 = lastIdx; i2 >= firstIdx; i2--) {
      let o = session.objects[i2];
      o.kind === "swell" && drawSwell(ctx, o, timeMs, objectVel[i2], session.swellProgress.get(o.sourceIndex), skin);
    }
    drawTaikoMascot(ctx, session.beatmap, session.hitResults, session.comboFrames, timeMs, skin), options.modFlashlight && taikoFlashlight(session).draw(ctx, timeMs);
  }
  var _flCache2 = /* @__PURE__ */ new WeakMap();
  function taikoFlashlight(session) {
    if (session.flashlight !== null) return session.flashlight;
    let fl2 = _flCache2.get(session);
    return fl2 === void 0 && (fl2 = new TaikoFlashlight(session.beatmap, session.comboFrames), _flCache2.set(session, fl2)), fl2;
  }

  // replayviewer-reference/src/rulesets/taiko/hitJudge.ts
  var STRONG_WINDOW_MS = 30;
  function isCentreAction(a) {
    return a === "LeftCentre" || a === "RightCentre";
  }
  function isLeftAction(a) {
    return a === "LeftCentre" || a === "LeftRim";
  }
  function computeTaikoHitResults(session, modDiff) {
    let { objects: objects2, inputEvents } = session, greatW = modDiff.taikoHitWindowGreat, okW = modDiff.taikoHitWindowOk, missW = modDiff.taikoHitWindowMiss, hits = [], drumrolls = [], swells = [];
    for (let o of objects2)
      o.kind === "hit" ? hits.push(o) : o.kind === "drumroll" ? drumrolls.push(o) : swells.push(o);
    let tickConsumed = drumrolls.map((d) => new Array(d.tickTimes.length).fill(!1)), swellStates = swells.map((s) => ({
      lastWasRim: null,
      remaining: s.requiredHits,
      completed: !1
    })), eventConsumed = new Array(inputEvents.length).fill(!1), results = [], ghostTaps = [];
    function emitAutoMiss(h) {
      results.push({
        objectIndex: h.sourceIndex,
        noteId: h.noteId,
        judgement: 0,
        // An unpressed note auto-misses at the lowest *successful* window (Ok), not Miss
        // — lazer's `HitWindows.CanBeHit(timeOffset)` is `timeOffset <= WindowFor(Ok)`,
        // so the note expires once the clock passes time + okW. See the okW drain below.
        time: h.time + okW,
        x: HIT_TARGET_CANVAS_X,
        y: HIT_TARGET_CANVAS_Y,
        hitSound: h.hitSound,
        comboBreak: !0
      });
    }
    let hitIdx = 0, lastHitTime = Number.NaN;
    for (let i2 = 0; i2 < inputEvents.length; i2++) {
      if (eventConsumed[i2]) continue;
      let ev = inputEvents[i2];
      if (ev.time === lastHitTime) continue;
      for (; hitIdx < hits.length && hits[hitIdx].time + okW < ev.time; )
        emitAutoMiss(hits[hitIdx]), hitIdx++;
      if (hitIdx < hits.length) {
        let h = hits[hitIdx], delta = ev.time - h.time;
        if (delta >= -missW && delta <= missW) {
          let evCentre = isCentreAction(ev.action), correctColour = evCentre === !h.isRim, absDelta = Math.abs(delta), judgement;
          correctColour ? absDelta < greatW ? judgement = 300 : absDelta < okW ? judgement = 100 : judgement = 0 : judgement = 0;
          let strong = !1, secondHitTime = 0;
          if (h.isStrong && judgement !== 0)
            for (let j = i2 + 1; j < inputEvents.length; j++) {
              if (eventConsumed[j]) continue;
              let e2 = inputEvents[j];
              if (e2.time - ev.time >= STRONG_WINDOW_MS) break;
              let samePair = isCentreAction(e2.action) === evCentre, oppositeSide = isLeftAction(e2.action) !== isLeftAction(ev.action);
              if (samePair && oppositeSide) {
                strong = !0, secondHitTime = e2.time, eventConsumed[j] = !0;
                break;
              }
            }
          let result = {
            objectIndex: h.sourceIndex,
            noteId: h.noteId,
            judgement,
            time: ev.time,
            x: HIT_TARGET_CANVAS_X,
            y: HIT_TARGET_CANVAS_Y,
            hitSound: h.hitSound,
            comboBreak: judgement === 0
          };
          strong && (result.strong = !0, result.strongSecondHitTime = secondHitTime), results.push(result), judgement !== 0 && (lastHitTime = ev.time), hitIdx++;
          continue;
        }
      }
      let drMatched = !1;
      for (let d = 0; d < drumrolls.length; d++) {
        let dr = drumrolls[d];
        if (ev.time < dr.time) break;
        if (ev.time > dr.endTime) continue;
        let consumed = tickConsumed[d], halfWin = dr.tickInterval / 2, nearestIdx = -1, nearestDist = 1 / 0;
        for (let t = 0; t < dr.tickTimes.length; t++) {
          if (consumed[t]) continue;
          let dist = Math.abs(ev.time - dr.tickTimes[t]);
          dist < nearestDist && (nearestDist = dist, nearestIdx = t);
        }
        nearestIdx >= 0 && nearestDist <= halfWin && (consumed[nearestIdx] = !0, results.push({
          objectIndex: dr.sourceIndex,
          judgement: 300,
          time: ev.time,
          x: HIT_TARGET_CANVAS_X,
          y: HIT_TARGET_CANVAS_Y,
          // A tick plays don/kat by the pressed key, never the drumroll's own
          // additions (a finish-tagged roll must not play finish on every tick).
          // centre → normal(0), rim → clap(8). AudioSync reads this hitSound.
          hitSound: isCentreAction(ev.action) ? 0 : 8,
          comboBreak: !1,
          comboIgnore: !0
        })), drMatched = !0;
        break;
      }
      if (drMatched) continue;
      let swMatched = !1;
      for (let s = 0; s < swells.length; s++) {
        let sw = swells[s];
        if (ev.time < sw.time) break;
        if (ev.time > sw.endTime) continue;
        swMatched = !0;
        let st = swellStates[s];
        if (!st.completed) {
          let evRim = !isCentreAction(ev.action);
          (st.lastWasRim === null || st.lastWasRim !== evRim) && (st.lastWasRim = evRim, st.remaining--, results.push({
            objectIndex: sw.sourceIndex,
            judgement: 300,
            time: ev.time,
            x: HIT_TARGET_CANVAS_X,
            y: HIT_TARGET_CANVAS_Y,
            // Same as drumroll ticks: ignore the spinner's additions (incl. finish)
            // and play don/kat by the pressed key. rim → clap(8), centre → normal(0).
            hitSound: evRim ? 8 : 0,
            comboBreak: !1,
            comboIgnore: !0
          }), st.remaining <= 0 && (st.completed = !0, results.push({
            objectIndex: sw.sourceIndex,
            judgement: 300,
            time: ev.time,
            x: HIT_TARGET_CANVAS_X,
            y: HIT_TARGET_CANVAS_Y,
            hitSound: sw.hitSound,
            comboBreak: !1,
            comboIgnore: !0,
            strong: !0
          })));
        }
        break;
      }
      swMatched || ghostTaps.push(ev);
    }
    for (; hitIdx < hits.length; )
      emitAutoMiss(hits[hitIdx]), hitIdx++;
    return results.sort((a, b) => a.time - b.time), { results, ghostTaps };
  }

  // replayviewer-reference/src/rulesets/taiko/scoreProcessor.ts
  var KIAI_F32 = Math.fround(1.2);
  function applyKiai(x2) {
    return Math.trunc(Math.fround(x2 * KIAI_F32));
  }
  function roundToEven2(x2) {
    let floor = Math.floor(x2), diff = x2 - floor;
    return diff < 0.5 ? floor : diff > 0.5 ? floor + 1 : floor % 2 === 0 ? floor : floor + 1;
  }
  function activeKiaiAt(beatmap, time) {
    let kiai = !1;
    for (let tp of beatmap.timingPoints) {
      if (tp.time > time) break;
      kiai = tp.kiai;
    }
    return kiai;
  }
  function computeTaikoGrade(c300, c100, miss, mods) {
    let total = c300 + c100 + miss;
    if (total === 0) return "D";
    let r300 = c300 / total, r100 = c100 / total, g;
    if (c300 === total ? g = "SS" : r300 > 0.9 && r100 < 0.01 && miss === 0 ? g = "S" : r300 > 0.8 && miss === 0 || r300 > 0.9 ? g = "A" : r300 > 0.7 && miss === 0 || r300 > 0.8 ? g = "B" : r300 > 0.6 ? g = "C" : g = "D", (mods & 1032) !== 0) {
      if (g === "S") return "SH";
      if (g === "SS") return "SSH";
    }
    return g;
  }
  function taikoPeppyStarsBreakdown(beatmap) {
    let hos = beatmap.hitObjects, hp = beatmap.hpDrainRate, od = beatmap.overallDifficulty, cs = beatmap.circleSize, drainSec = 1;
    if (hos.length > 0) {
      let first = hos[0].time, lastEnd = first;
      for (let o of hos) {
        let end = o.time;
        o.type === "spinner" ? end = o.endTime : o.type === "slider" && (end = o.time + slideDurationMs(beatmap, o) * o.slides), end > lastEnd && (lastEnd = end);
      }
      drainSec = Math.max(1, Math.round((lastEnd - first) / 1e3));
    }
    let objectCount = hos.length, fr = Math.fround, density = Math.min(16, Math.max(0, fr(fr(objectCount / drainSec) * 8))), sum = fr(hp) + fr(od) + fr(cs) + density, raw = fr(fr(sum / 38) * 5), peppyStars = roundToEven2(raw), peppyStarsPlusOne = Math.max(2, Math.min(7, peppyStars + 1));
    return { hp, od, cs, objectCount, drainSec, density, sum, raw, peppyStars, peppyStarsPlusOne };
  }
  function computeTaikoScoreV1Timeline(session, modDiff) {
    let { beatmap, objects: objects2, hitResults } = session, modMult = computeModMultiplier(modDiff.mods), peppyStarsPlusOne = taikoPeppyStarsBreakdown(beatmap).peppyStarsPlusOne, objBySrc = /* @__PURE__ */ new Map();
    for (let o of objects2)
      (o.kind === "drumroll" || o.kind === "swell") && objBySrc.set(o.sourceIndex, o);
    let sorted = [...hitResults].sort((a, b) => a.time - b.time), accuracyScore = 0, comboScore = 0, bonusScore = 0, frames = [], combo = 0, maxCombo = 0, c300 = 0, c100 = 0, miss = 0;
    for (let r of sorted) {
      if (r.comboIgnore) {
        let obj = objBySrc.get(r.objectIndex);
        if (r.strong === !0) {
          let swellEnd = obj?.kind === "swell" ? obj.endTime : r.time, kiai = activeKiaiAt(beatmap, swellEnd), base = 300, comboTerm = Math.min(Math.floor(Math.min(100, combo) / 10), 10), comboBonusRaw = Math.trunc(base / 35) * 2 * peppyStarsPlusOne * comboTerm, scoreIncrease = base + comboBonusRaw;
          kiai && (scoreIncrease = applyKiai(scoreIncrease));
          let comboScoreIncrease = scoreIncrease - base;
          scoreIncrease *= 2, comboScoreIncrease *= 2, bonusScore += scoreIncrease - comboScoreIncrease, comboScore += comboScoreIncrease;
        } else if (obj?.kind === "drumroll") {
          let kiai = activeKiaiAt(beatmap, obj.time), inc = 300;
          kiai && (inc = applyKiai(inc)), obj.isStrong && (inc += Math.trunc(inc / 5)), bonusScore += inc;
        } else {
          let kiai = activeKiaiAt(beatmap, r.time), inc = 300;
          kiai && (inc = applyKiai(inc)), bonusScore += inc;
        }
        let score2 = accuracyScore + bonusScore + Math.round(comboScore * modMult), grade2 = computeTaikoGrade(c300, c100, miss, modDiff.mods);
        frames.push({ time: r.time, score: score2, combo, maxCombo, grade: grade2 });
        continue;
      }
      if (r.judgement === 0 ? (combo = 0, miss++) : (combo += 1, combo > maxCombo && (maxCombo = combo), r.judgement === 300 ? c300++ : c100++), r.judgement > 0) {
        let base = r.judgement, comboBefore = Math.max(combo - 1, 0), comboTerm = Math.min(Math.floor(comboBefore / 10), 10), comboBonusRaw = Math.trunc(base / 35) * 2 * peppyStarsPlusOne * comboTerm, kiai = activeKiaiAt(beatmap, r.time), scoreIncrease = base + comboBonusRaw;
        kiai && (scoreIncrease = applyKiai(scoreIncrease));
        let comboScoreIncrease = scoreIncrease - base;
        r.strong === !0 && (scoreIncrease *= 2, comboScoreIncrease *= 2), accuracyScore += scoreIncrease - comboScoreIncrease, comboScore += comboScoreIncrease;
      }
      let score = accuracyScore + bonusScore + Math.round(comboScore * modMult), grade = computeTaikoGrade(c300, c100, miss, modDiff.mods);
      frames.push({ time: r.time, score, combo, maxCombo, grade });
    }
    return frames;
  }
  var LOG4 = Math.log(4), LOG4_400 = Math.log(400) / LOG4, LOG4_MIN = 0.5;
  function taikoComboFactor(combo) {
    if (combo <= 0) return LOG4_MIN;
    let l = Math.log(combo) / LOG4;
    return Math.min(LOG4_400, Math.max(LOG4_MIN, l));
  }
  function computeTaikoLazerGrade(accuracy, miss, mods) {
    let g;
    if (accuracy >= 1 && miss === 0 ? g = "SS" : accuracy >= 0.95 && miss === 0 ? g = "S" : accuracy >= 0.9 ? g = "A" : accuracy >= 0.8 ? g = "B" : accuracy >= 0.7 ? g = "C" : g = "D", (mods & 1032) !== 0) {
      if (g === "S") return "SH";
      if (g === "SS") return "SSH";
    }
    return g;
  }
  function computeTaikoScoreV2Timeline(session, modDiff) {
    let { objects: objects2, hitResults, replay } = session, lazerMods = replay.scoreInfo?.mods ?? [], modMult = replay.scoreInfo ? computeTaikoModMultiplierV2(lazerMods) : computeModMultiplier(modDiff.mods), objBySrc = /* @__PURE__ */ new Map();
    for (let o of objects2)
      (o.kind === "drumroll" || o.kind === "swell") && objBySrc.set(o.sourceIndex, o);
    let maxComboPortion = 0, maxAccBase = 0, maxAccCount = 0, simCombo = 0;
    for (let o of objects2)
      o.kind === "hit" && (simCombo += 1, maxComboPortion += 300 * taikoComboFactor(simCombo), maxAccBase += 300, maxAccCount += 1);
    let sorted = [...hitResults].sort((a, b) => a.time - b.time), comboPortion = 0, accBase = 0, accCount = 0, bonusPortion = 0, combo = 0, maxCombo = 0, c300 = 0, c100 = 0, miss = 0, frames = [];
    for (let r of sorted) {
      if (r.comboIgnore) {
        let parent = objBySrc.get(r.objectIndex);
        r.strong === !0 ? bonusPortion += 50 : parent?.kind === "drumroll" && (bonusPortion += 10, parent.isStrong && (bonusPortion += 150));
      } else if (r.judgement === 0)
        combo = 0, miss++, accBase += 0, accCount += 1;
      else {
        combo += 1, combo > maxCombo && (maxCombo = combo);
        let base = r.judgement === 300 ? 300 : 150;
        accBase += base, accCount += 1, comboPortion += base * taikoComboFactor(combo), r.judgement === 300 ? c300++ : c100++, r.strong === !0 && (bonusPortion += 350);
      }
      let accuracy = (accBase > 0 || accCount > 0) && accCount > 0 ? accBase / (accCount * 300) : 0, comboProgress = maxComboPortion > 0 ? comboPortion / maxComboPortion : 0, accProgress = maxAccCount > 0 ? accCount / maxAccCount : 0, inner = 25e4 * comboProgress + 75e4 * Math.pow(accuracy, 3.6) * accProgress + bonusPortion, score = Math.round(Math.round(inner) * modMult), grade = computeTaikoLazerGrade(accuracy, miss, modDiff.mods);
      frames.push({ time: r.time, score, combo, maxCombo, grade });
    }
    return frames;
  }

  // replayviewer-reference/src/rulesets/taiko/index.ts
  var taikoRuleset = {
    build(beatmap, replay, modDiff, skin, _qualityTotal) {
      console.assert(
        beatmap.mode === 1 || beatmap.mode === 0,
        `taikoRuleset received unsupported beatmap.mode=${beatmap.mode}`
      );
      let objects2 = convertBeatmapToTaiko(beatmap), inputEvents = replay.mode === 1 ? taikoFrames(replay) : [], barLines = computeBarLineTimes(beatmap), isConstantSpeed = !1, smFactor = taikoScrollMultiplier(modDiff), objectVel = new Array(objects2.length), minVel = 1 / 0;
      for (let i2 = 0; i2 < objects2.length; i2++) {
        let v = scrollVelocityAt(beatmap, objects2[i2].time, isConstantSpeed, smFactor);
        objectVel[i2] = v, v > 0 && v < minVel && (minVel = v);
      }
      let barLineVel = new Array(barLines.length);
      for (let i2 = 0; i2 < barLines.length; i2++) {
        let v = scrollVelocityAt(beatmap, barLines[i2], isConstantSpeed, smFactor);
        barLineVel[i2] = v, v > 0 && v < minVel && (minVel = v);
      }
      let maxScrollMs = isFinite(minVel) && minVel > 0 ? LANE_WIDTH_PX / minVel : 5e3, session = {
        beatmap,
        replay,
        modDiff,
        skin,
        objects: objects2,
        inputEvents,
        ghostTaps: [],
        barLines,
        objectVel,
        barLineVel,
        maxScrollMs,
        hitResults: [],
        accFrames: [],
        comboFrames: [],
        scoreFrames: [],
        swellProgress: /* @__PURE__ */ new Map(),
        hitJudgmentByNote: /* @__PURE__ */ new Map(),
        flashlight: null,
        urTimeline: { hits: [], zones: [] }
      }, { results: hitResults, ghostTaps } = computeTaikoHitResults(session, modDiff), swellSrc = /* @__PURE__ */ new Set();
      for (let o of objects2) o.kind === "swell" && swellSrc.add(o.sourceIndex);
      let swellProgress = /* @__PURE__ */ new Map();
      for (let r of hitResults) {
        if (!r.comboIgnore || !swellSrc.has(r.objectIndex)) continue;
        let entry = swellProgress.get(r.objectIndex);
        entry === void 0 && (entry = { tickTimes: [] }, swellProgress.set(r.objectIndex, entry)), r.strong ? entry.completionTime = r.time : entry.tickTimes.push(r.time);
      }
      let hitJudgmentByNote = /* @__PURE__ */ new Map();
      for (let r of hitResults)
        r.comboIgnore || r.noteId === void 0 || hitJudgmentByNote.set(r.noteId, { time: r.time, judgement: r.judgement });
      let sessionWithResults = {
        ...session,
        hitResults,
        ghostTaps,
        swellProgress,
        hitJudgmentByNote
      }, accFrames = computeTaikoAccTimeline(hitResults), comboFrames = computeComboTimeline(hitResults), scoreFrames = modDiff.isLazer || (modDiff.mods & 1 << 29) !== 0 ? computeTaikoScoreV2Timeline(sessionWithResults, modDiff) : computeTaikoScoreV1Timeline(sessionWithResults, modDiff), flashlight = modDiff.isFL ? new TaikoFlashlight(beatmap, comboFrames) : null, urTimeline = computeTaikoURTimeline(objects2, hitResults, modDiff);
      return { ...sessionWithResults, accFrames, comboFrames, scoreFrames, flashlight, urTimeline };
    },
    draw(ctx, s, timeMs, options) {
      drawTaikoPlayfield(ctx, s, timeMs, options), options.showJudgement && !hasTaikoExplosion(s.skin) && drawJudgements(ctx, s.hitResults, timeMs, s.skin, "taiko");
    },
    hitResults: (s) => s.hitResults,
    scoreFrames: (s) => s.scoreFrames,
    accFrames: (s) => s.accFrames,
    comboFrames: (s) => s.comboFrames,
    urTimeline: (s) => s.urTimeline
  };

  // replayviewer-reference/src/rulesets/mania/converter.ts
  function maniaColumnCount(beatmap) {
    return Math.max(1, Math.round(beatmap.circleSize));
  }
  function columnForX(x2, totalColumns) {
    let col = Math.floor(x2 * totalColumns / 512);
    return col < 0 ? 0 : col >= totalColumns ? totalColumns - 1 : col;
  }
  function convertBeatmapToMania(beatmap, modDiff) {
    let totalColumns = maniaColumnCount(beatmap), stages = [{ columns: totalColumns, firstColumnIndex: 0 }], objects2 = [];
    for (let i2 = 0; i2 < beatmap.hitObjects.length; i2++) {
      let obj = beatmap.hitObjects[i2];
      if (obj === void 0 || obj.type !== "circle") continue;
      let note = {
        kind: "note",
        time: obj.time,
        column: columnForX(obj.x, totalColumns),
        hitSound: obj.hitSound,
        hitSample: obj.hitSample,
        sourceIndex: i2
      };
      objects2.push(note);
    }
    let holdSourceOffset = beatmap.hitObjects.length;
    for (let j = 0; j < beatmap.maniaHolds.length; j++) {
      let hold = beatmap.maniaHolds[j], ln = {
        kind: "hold",
        startTime: hold.time,
        endTime: hold.endTime,
        column: columnForX(hold.x, totalColumns),
        hitSound: hold.hitSound,
        hitSample: hold.hitSample,
        sourceIndex: holdSourceOffset + j
      };
      objects2.push(ln);
    }
    if (modDiff?.isMirror)
      for (let o of objects2) o.column = totalColumns - 1 - o.column;
    return objects2.sort((a, b) => {
      let ta = a.kind === "note" ? a.time : a.startTime, tb = b.kind === "note" ? b.time : b.startTime;
      return ta !== tb ? ta - tb : a.column - b.column;
    }), { stages, totalColumns, objects: objects2 };
  }
  function computeManiaBarLines(beatmap) {
    let uninherited = [];
    for (let tp of beatmap.timingPoints) tp.inherited || uninherited.push(tp);
    if (uninherited.length === 0) return [];
    let endTime = 0;
    for (let obj of beatmap.hitObjects) {
      let t = obj.type === "spinner" ? obj.endTime : obj.time;
      t > endTime && (endTime = t);
    }
    for (let h of beatmap.maniaHolds)
      h.endTime > endTime && (endTime = h.endTime);
    endTime += 2e3;
    let lines = [], MAX_BAR_LINES = 2e5;
    for (let i2 = 0; i2 < uninherited.length; i2++) {
      let tp = uninherited[i2], next = i2 + 1 < uninherited.length ? uninherited[i2 + 1].time : endTime, step = tp.beatLength, meter = Math.max(1, tp.meter);
      if (step <= 0) continue;
      let beatIndex = 0;
      for (let t = tp.time; t < next; t += step)
        if (lines.push({ time: t, major: beatIndex % meter === 0 }), beatIndex++, lines.length >= MAX_BAR_LINES) return lines;
    }
    return lines;
  }

  // replayviewer-reference/src/rulesets/mania/input.ts
  function maniaFrames(replay, totalColumns) {
    let events = [];
    if (totalColumns <= 0) return events;
    let columnMask = totalColumns >= 32 ? -1 >>> 0 : (1 << totalColumns) - 1, cumTime = 0, prevMask = 0;
    for (let frame of replay.frames) {
      cumTime += frame.timeDelta;
      let curMask = (frame.x | 0) & columnMask, presses = curMask & ~prevMask, releases = ~curMask & prevMask;
      if (presses !== 0 || releases !== 0)
        for (let col = 0; col < totalColumns; col++) {
          let bit = 1 << col;
          presses & bit && events.push({ time: cumTime, column: col, kind: "press" }), releases & bit && events.push({ time: cumTime, column: col, kind: "release" });
        }
      prevMask = curMask;
    }
    return events;
  }

  // replayviewer-reference/src/rulesets/mania/scroll.ts
  function mostCommonBeatLength(beatmap) {
    let red = beatmap.timingPoints.filter((tp) => !tp.inherited);
    if (red.length === 0) return 1e3;
    let lastTime = 0;
    for (let obj of beatmap.hitObjects) {
      let t = obj.type === "spinner" ? obj.endTime : obj.time;
      t > lastTime && (lastTime = t);
    }
    for (let h of beatmap.maniaHolds) h.endTime > lastTime && (lastTime = h.endTime);
    let durByLen = /* @__PURE__ */ new Map();
    for (let i2 = 0; i2 < red.length; i2++) {
      let tp = red[i2], currentTime = i2 === 0 ? 0 : tp.time, nextTime = i2 === red.length - 1 ? lastTime : red[i2 + 1].time, key = Math.round(tp.beatLength * 1e3) / 1e3;
      durByLen.set(key, (durByLen.get(key) ?? 0) + (nextTime - currentTime));
    }
    let bestLen = 1e3, bestDur = -1 / 0;
    for (let [len, dur] of durByLen)
      dur > bestDur && (bestDur = dur, bestLen = len);
    return bestLen > 0 ? bestLen : 1e3;
  }
  function buildManiaScroll(beatmap) {
    let tps = beatmap.timingPoints, mostCommon = mostCommonBeatLength(beatmap), times = [], multipliers = [], currentBeatLength = 1e3, currentScrollSpeed = 1;
    for (let tp of tps) {
      tp.inherited ? currentScrollSpeed = tp.beatLength < 0 ? 100 / -tp.beatLength : 1 : (currentBeatLength = tp.beatLength > 0 ? tp.beatLength : 1e3, currentScrollSpeed = 1);
      let mult = currentScrollSpeed * mostCommon / currentBeatLength;
      times.length > 0 && times[times.length - 1] === tp.time ? multipliers[multipliers.length - 1] = mult : (times.push(tp.time), multipliers.push(mult));
    }
    times.length === 0 && (times.push(0), multipliers.push(1));
    let cumRaw = new Array(times.length);
    cumRaw[0] = 0;
    for (let i2 = 1; i2 < times.length; i2++)
      cumRaw[i2] = cumRaw[i2 - 1] + (times[i2] - times[i2 - 1]) * multipliers[i2 - 1];
    return { times, multipliers, cumRaw };
  }
  function lastIndexLE(arr, key) {
    if (key < arr[0]) return 0;
    let lo = 0, hi = arr.length - 1;
    for (; lo < hi; ) {
      let mid = lo + hi + 1 >>> 1;
      arr[mid] <= key ? lo = mid : hi = mid - 1;
    }
    return lo;
  }
  function scrollRawAt(scroll, t) {
    let k = lastIndexLE(scroll.times, t);
    return scroll.cumRaw[k] + (t - scroll.times[k]) * scroll.multipliers[k];
  }
  function scrollTimeAtRaw(scroll, raw) {
    let k = lastIndexLE(scroll.cumRaw, raw);
    return scroll.times[k] + (raw - scroll.cumRaw[k]) / scroll.multipliers[k];
  }

  // replayviewer-reference/src/rulesets/mania/Playfield.ts
  var LOGICAL_W2 = 1280, LOGICAL_H2 = 720, COLUMN_WIDTH = 80, SPECIAL_COLUMN_WIDTH = 70, COLUMN_SPACING = 0, HIT_TARGET_OFFSET_FROM_BOTTOM = 110, DEFAULT_LIGHT_POSITION_OFFSET_FROM_BOTTOM = 67 * (LOGICAL_H2 / 480), MAX_TIME_RANGE = 11485, SKIN_SCALE = LOGICAL_H2 / 480, LAZER_SPRITE_SCALE = LOGICAL_H2 / 768, DEFAULT_COLUMN_LINE_WIDTH = 2, DEFAULT_COLUMN_LINE_COLOUR = "#ffffffff", DEFAULT_JUDGEMENT_LINE_COLOUR = "#ffffffff", JUDGEMENT_LINE_ALPHA = 0.9, JUDGEMENT_LINE_HEIGHT = 2, COLUMN_LINE_SCALE_X = 0.74, DEFAULT_LIGHT_FRAME_PER_SECOND = 60, TALL_BODY_ASPECT = 4;
  function isSpecialColumn(stage, absCol) {
    return stage.columns % 2 !== 1 ? !1 : absCol - stage.firstColumnIndex === Math.floor(stage.columns / 2);
  }
  function textureSuffixFor(stage, absCol) {
    if (isSpecialColumn(stage, absCol)) return "S";
    let distLeft = absCol - stage.firstColumnIndex, distRight = stage.firstColumnIndex + stage.columns - 1 - absCol;
    return Math.min(distLeft, distRight) % 2 === 0 ? "1" : "2";
  }
  function findManiaSection(skin, totalColumns) {
    let sections = skin?.config.maniaSections;
    if (sections !== void 0) {
      for (let s of sections) if (s.keys === totalColumns) return s;
    }
  }
  function maniaSkinUpsideDown(skin, totalColumns) {
    return findManiaSection(skin, totalColumns)?.upsideDown === !0;
  }
  function stageLightFrameLengthMs(section) {
    return 1e3 / (section?.lightFramePerSecond ?? DEFAULT_LIGHT_FRAME_PER_SECOND);
  }
  function resolveColumnStems(section, absCol, suffix) {
    let sfx = suffix.toLowerCase(), lookups = section?.imageLookups, noteKey = `noteimage${absCol}`, noteHeadKey = `noteimage${absCol}h`, noteTailKey = `noteimage${absCol}t`, noteBodyKey = `noteimage${absCol}l`, keyKey = `keyimage${absCol}`, keyDownKey = `keyimage${absCol}d`, explicitNote = lookups?.[noteKey], explicitHead = lookups?.[noteHeadKey], explicitTail = lookups?.[noteTailKey], explicitBody = lookups?.[noteBodyKey], explicitKey = lookups?.[keyKey], explicitKD = lookups?.[keyDownKey], bodyStem = explicitBody ?? `mania-note${sfx}l`, noteStem = explicitNote ?? `mania-note${sfx}`, headStem = explicitHead ?? explicitNote ?? `mania-note${sfx}h`, tailStem = explicitTail ?? explicitHead ?? explicitNote ?? `mania-note${sfx}t`, keyStem = explicitKey ?? `mania-key${sfx}`, keyDownStem = explicitKD ?? `mania-key${sfx}d`;
    return { noteStem, headStem, tailStem, bodyStem, keyStem, keyDownStem };
  }
  function buildManiaLayout(stages, totalColumns, skin) {
    let section = findManiaSection(skin, totalColumns), columnWidthsPx = new Array(totalColumns), stage0 = stages[0];
    for (let c = 0; c < totalColumns; c++) {
      let special = isSpecialColumn(stage0, c), skinW = section?.columnWidth?.[c];
      columnWidthsPx[c] = skinW !== void 0 && skinW > 0 ? skinW * SKIN_SCALE : special ? SPECIAL_COLUMN_WIDTH : COLUMN_WIDTH;
    }
    let columnSpacingsPx = new Array(Math.max(0, totalColumns - 1));
    for (let i2 = 0; i2 < columnSpacingsPx.length; i2++) {
      let skinSpacing = section?.columnSpacing?.[i2];
      columnSpacingsPx[i2] = skinSpacing !== void 0 && skinSpacing > 0 ? skinSpacing * SKIN_SCALE : COLUMN_SPACING;
    }
    let stageContentWidth = 0;
    for (let c = 0; c < totalColumns; c++)
      stageContentWidth += columnWidthsPx[c], c < totalColumns - 1 && (stageContentWidth += columnSpacingsPx[c]);
    let stageLeftX = Math.round((LOGICAL_W2 - stageContentWidth) / 2), columns = new Array(totalColumns), cursor = stageLeftX;
    for (let c = 0; c < totalColumns; c++) {
      let special = isSpecialColumn(stage0, c), suffix = textureSuffixFor(stage0, c), stems = resolveColumnStems(section, c, suffix);
      columns[c] = {
        x: cursor,
        width: columnWidthsPx[c],
        isSpecial: special,
        textureSuffix: suffix,
        ...stems
      }, cursor += columnWidthsPx[c], c < totalColumns - 1 && (cursor += columnSpacingsPx[c]);
    }
    let hitOffsetFromBottom = HIT_TARGET_OFFSET_FROM_BOTTOM;
    section?.hitPosition !== void 0 && (hitOffsetFromBottom = (480 - Math.max(240, Math.min(480, section.hitPosition))) * SKIN_SCALE);
    let hitTargetY = LOGICAL_H2 - hitOffsetFromBottom;
    return {
      columns,
      stageLeftX,
      stageRightX: cursor,
      hitTargetY,
      scrollLength: hitTargetY
    };
  }
  function positionYAt(scroll, rNow, objectTime, timeRange, layout) {
    let position = (scrollRawAt(scroll, objectTime) - rNow) / timeRange * layout.scrollLength;
    return layout.hitTargetY - position;
  }
  var VISIBLE_AHEAD_PX = 250, VISIBLE_BEHIND_PX = 300;
  function visibleTimeWindow(scroll, rNow, timeRange, layout) {
    let rawPerPx = timeRange / layout.scrollLength, maxTime = scrollTimeAtRaw(scroll, rNow + (layout.scrollLength + VISIBLE_AHEAD_PX) * rawPerPx);
    return { minTime: scrollTimeAtRaw(scroll, rNow - VISIBLE_BEHIND_PX * rawPerPx), maxTime };
  }
  function stripAt2x(stem) {
    return stem.replace(/@2x/gi, "");
  }
  function skinImg3(skin, stem) {
    if (skin === void 0 || stem === "") return;
    let s = stripAt2x(stem);
    return skin.images.get(`${s}@2x.png`) ?? skin.images.get(`${s}.png`);
  }
  function skinSpriteNatural2(skin, stem) {
    if (skin === void 0 || stem === "") return;
    let s = stripAt2x(stem), at2x = skin.images.get(`${s}@2x.png`);
    if (at2x !== void 0 && at2x.width > 1) return { bitmap: at2x, pixelScale: 0.5 };
    let at1x = skin.images.get(`${s}.png`);
    if (at1x !== void 0 && at1x.width > 1) return { bitmap: at1x, pixelScale: 1 };
  }
  function resolveReceptorSprite(skin, stem) {
    if (skin === void 0 || stem === "") return;
    let s = stripAt2x(stem), at2x = skin.images.get(`${s}@2x.png`);
    if (at2x !== void 0) return at2x.width > 1 ? { bitmap: at2x, pixelScale: 0.5 } : null;
    let at1x = skin.images.get(`${s}.png`);
    if (at1x !== void 0) return at1x.width > 1 ? { bitmap: at1x, pixelScale: 1 } : null;
  }
  var tintCache = /* @__PURE__ */ new WeakMap();
  function tintSprite(bitmap, tintHex) {
    let bucket = tintCache.get(bitmap);
    bucket === void 0 && (bucket = /* @__PURE__ */ new Map(), tintCache.set(bitmap, bucket));
    let cached = bucket.get(tintHex);
    if (cached !== void 0) return cached;
    let canvas = new OffscreenCanvas(bitmap.width, bitmap.height), sctx = canvas.getContext("2d");
    return sctx === null ? bitmap : (sctx.drawImage(bitmap, 0, 0), sctx.globalCompositeOperation = "multiply", sctx.fillStyle = tintHex, sctx.fillRect(0, 0, bitmap.width, bitmap.height), sctx.globalCompositeOperation = "destination-in", sctx.drawImage(bitmap, 0, 0), bucket.set(tintHex, canvas), canvas);
  }
  function resolveStem(skin, primary, fallback) {
    let first = skinImg3(skin, primary);
    if (first !== void 0) return first;
    if (fallback !== void 0 && fallback !== primary) return skinImg3(skin, fallback);
  }
  function findVisibleObjectRange(objects2, minTime, maxTime, maxHoldDurationMs) {
    let n = objects2.length;
    if (n === 0) return { firstIdx: 0, lastIdx: -1 };
    let widenedMinStart = minTime - maxHoldDurationMs, lo = 0, hi = n;
    for (; lo < hi; ) {
      let mid = lo + hi >>> 1, o = objects2[mid];
      (o.kind === "note" ? o.time : o.startTime) < widenedMinStart ? lo = mid + 1 : hi = mid;
    }
    let firstIdx = lo;
    if (firstIdx >= n) return { firstIdx, lastIdx: firstIdx - 1 };
    if ((objects2[firstIdx].kind === "note" ? objects2[firstIdx].time : objects2[firstIdx].startTime) > maxTime) return { firstIdx, lastIdx: firstIdx - 1 };
    for (lo = firstIdx, hi = n - 1; lo < hi; ) {
      let mid = lo + hi + 1 >>> 1, o = objects2[mid];
      (o.kind === "note" ? o.time : o.startTime) <= maxTime ? lo = mid : hi = mid - 1;
    }
    return { firstIdx, lastIdx: lo };
  }
  function findVisibleBarLineRange(barLines, minTime, maxTime) {
    let n = barLines.length;
    if (n === 0) return { firstIdx: 0, lastIdx: -1 };
    let lo = 0, hi = n;
    for (; lo < hi; ) {
      let mid = lo + hi >>> 1;
      barLines[mid].time < minTime ? lo = mid + 1 : hi = mid;
    }
    let firstIdx = lo;
    if (firstIdx >= n || barLines[firstIdx].time > maxTime)
      return { firstIdx, lastIdx: firstIdx - 1 };
    for (lo = firstIdx, hi = n - 1; lo < hi; ) {
      let mid = lo + hi + 1 >>> 1;
      barLines[mid].time <= maxTime ? lo = mid : hi = mid - 1;
    }
    return { firstIdx, lastIdx: lo };
  }
  function drawColumnBackground(ctx, layout, section) {
    ctx.fillStyle = "rgb(0, 0, 0)", ctx.fillRect(layout.stageLeftX, 0, layout.stageRightX - layout.stageLeftX, LOGICAL_H2);
    for (let i2 = 0; i2 < layout.columns.length; i2++) {
      let col = layout.columns[i2], colour = section?.colours[i2];
      ctx.fillStyle = colour ?? "rgba(0, 0, 0, 0.55)", ctx.fillRect(col.x, 0, col.width, LOGICAL_H2);
    }
  }
  function drawStageChrome(ctx, layout, skin, section) {
    let stageWidth = layout.stageRightX - layout.stageLeftX, leftStem = section?.imageLookups.stageleft ?? "mania-stage-left", rightStem = section?.imageLookups.stageright ?? "mania-stage-right", leftSpr = skinImg3(skin, leftStem), rightSpr = skinImg3(skin, rightStem);
    if (leftSpr !== void 0 && leftSpr.width > 1) {
      let aspect = leftSpr.width / leftSpr.height, w = LOGICAL_H2 * aspect;
      ctx.drawImage(leftSpr, layout.stageLeftX - w, 0, w, LOGICAL_H2);
    }
    if (rightSpr !== void 0 && rightSpr.width > 1) {
      let aspect = rightSpr.width / rightSpr.height, w = LOGICAL_H2 * aspect;
      ctx.drawImage(rightSpr, layout.stageRightX, 0, w, LOGICAL_H2);
    }
    let hintStem = section?.imageLookups.stagehint ?? "mania-stage-hint", hint = skinImg3(skin, hintStem);
    if (hint !== void 0 && hint.width > 1) {
      let aspect = hint.height / hint.width, h = stageWidth * aspect;
      ctx.drawImage(hint, layout.stageLeftX, layout.hitTargetY - h / 2, stageWidth, h);
    }
    if (section?.judgementLine ?? !0) {
      let colour = section?.judgementLineColour ?? DEFAULT_JUDGEMENT_LINE_COLOUR, prevAlpha = ctx.globalAlpha;
      ctx.globalAlpha = prevAlpha * JUDGEMENT_LINE_ALPHA, ctx.fillStyle = colour, ctx.fillRect(
        layout.stageLeftX,
        layout.hitTargetY - JUDGEMENT_LINE_HEIGHT / 2,
        stageWidth,
        JUDGEMENT_LINE_HEIGHT
      ), ctx.globalAlpha = prevAlpha;
    }
  }
  function drawColumnLines(ctx, layout, section) {
    let totalColumns = layout.columns.length, widths = section?.columnLineWidth, colour = section?.colourColumnLine ?? DEFAULT_COLUMN_LINE_COLOUR;
    for (let i2 = 0; i2 <= totalColumns; i2++) {
      let raw = widths !== void 0 ? widths[i2] : DEFAULT_COLUMN_LINE_WIDTH;
      if (raw === void 0 || raw <= 0) continue;
      let w = raw * SKIN_SCALE * COLUMN_LINE_SCALE_X, cx;
      if (i2 === 0)
        cx = layout.columns[0].x;
      else if (i2 === totalColumns)
        cx = layout.columns[totalColumns - 1].x + layout.columns[totalColumns - 1].width;
      else {
        let left = layout.columns[i2 - 1], right = layout.columns[i2];
        cx = (left.x + left.width + right.x) / 2;
      }
      ctx.fillStyle = colour, ctx.fillRect(cx - w / 2, 0, w, layout.hitTargetY);
    }
  }
  function drawStageBottom(ctx, layout, skin) {
    let stageWidth = layout.stageRightX - layout.stageLeftX, bottom = skinImg3(skin, "mania-stage-bottom");
    if (bottom !== void 0) {
      let aspect = bottom.height / bottom.width, h = stageWidth * aspect;
      ctx.drawImage(bottom, layout.stageLeftX, LOGICAL_H2 - h, stageWidth, h);
    }
  }
  function keepsUpright(section, column, piece, upscroll) {
    if (!upscroll) return !1;
    let flips = section?.upscrollFlips, family = piece === "key" ? "key" : "note", suffix = piece === "head" ? "H" : piece === "body" ? "L" : piece === "tail" ? "T" : "";
    return (flips?.[family + column + suffix] ?? flips?.[family + column] ?? flips?.[family + "*" + suffix] ?? flips?.[family + "*"] ?? !0) === !1;
  }
  function drawSprite2(ctx, image, x2, y, w, h, upright = !1) {
    if (!upright) {
      ctx.drawImage(image, x2, y, w, h);
      return;
    }
    ctx.save(), ctx.translate(x2, y + h), ctx.scale(1, -1), ctx.drawImage(image, 0, 0, w, h), ctx.restore();
  }
  function drawKeyReceptors(ctx, layout, skin, heldByCol, section, upscroll = !1) {
    let hitAreaH = LOGICAL_H2 - layout.hitTargetY;
    for (let i2 = 0; i2 < layout.columns.length; i2++) {
      let col = layout.columns[i2], isHeld = heldByCol[i2] === !0, stem = isHeld ? col.keyDownStem : col.keyStem, fallback = isHeld ? `mania-key${col.textureSuffix.toLowerCase()}d` : `mania-key${col.textureSuffix.toLowerCase()}`, natural;
      for (let cand of [stem, fallback, isHeld ? "mania-key1d" : "mania-key1"])
        if (natural = resolveReceptorSprite(skin, cand), natural !== void 0) break;
      if (natural != null) {
        let nativeH = natural.bitmap.height * natural.pixelScale * LAZER_SPRITE_SCALE;
        drawSprite2(ctx, natural.bitmap, col.x, LOGICAL_H2 - nativeH, col.width, nativeH, keepsUpright(section, i2, "key", upscroll));
      } else natural === void 0 && (ctx.fillStyle = isHeld ? "rgba(160, 160, 200, 0.95)" : "rgba(80, 80, 100, 0.85)", ctx.fillRect(col.x, layout.hitTargetY, col.width, hitAreaH), ctx.strokeStyle = "rgba(255, 255, 255, 0.2)", ctx.lineWidth = 1, ctx.strokeRect(col.x + 0.5, layout.hitTargetY + 0.5, col.width - 1, hitAreaH - 1));
    }
  }
  function drawBarLines2(ctx, barLines, scroll, rNow, timeRange, layout, section) {
    let barH = section?.barlineHeight ?? 1;
    if (barH <= 0) return;
    let { minTime, maxTime } = visibleTimeWindow(scroll, rNow, timeRange, layout), { firstIdx, lastIdx } = findVisibleBarLineRange(barLines, minTime, maxTime);
    if (lastIdx < firstIdx) return;
    let x0 = layout.stageLeftX, x1 = layout.stageRightX;
    for (let i2 = firstIdx; i2 <= lastIdx; i2++) {
      let bl = barLines[i2], y = positionYAt(scroll, rNow, bl.time, timeRange, layout);
      y < -2 || y > layout.hitTargetY + 2 || (bl.major ? (ctx.fillStyle = "rgba(255, 255, 255, 0.30)", ctx.fillRect(x0, y - barH, x1 - x0, barH * 2)) : (ctx.fillStyle = "rgba(255, 255, 255, 0.13)", ctx.fillRect(x0, y, x1 - x0, barH)));
    }
  }
  function noteSpriteHeight(width, sprite, widthForNoteHeightScale) {
    return sprite === void 0 ? Math.round(width * 0.35) : (widthForNoteHeightScale !== void 0 ? widthForNoteHeightScale * SKIN_SCALE : width) * (sprite.height / sprite.width);
  }
  function drawTapNote(ctx, col, yBottom, skin, widthForNoteHeightScale, upright = !1) {
    let spr = resolveStem(skin, col.noteStem, `mania-note${col.textureSuffix.toLowerCase()}`) ?? skinImg3(skin, "mania-note1"), h = noteSpriteHeight(col.width, spr, widthForNoteHeightScale);
    spr !== void 0 ? drawSprite2(ctx, spr, col.x, yBottom - h, col.width, h, upright) : (ctx.fillStyle = "rgba(220, 230, 255, 0.95)", ctx.fillRect(col.x, yBottom - h, col.width, h));
  }
  var BODY_ANIMATION_FRAME_MS = 30;
  function resolveBodySprite(skin, primaryStem, fallbackStem, timeMs) {
    let tryStem = (stem) => {
      if (skin === void 0 || stem === "") return;
      let direct = skinImg3(skin, stem);
      if (direct !== void 0) return direct;
      let frames = resolveSkinFrames2(skin, stem);
      if (frames.length === 0) return;
      let idx = Math.floor(timeMs / BODY_ANIMATION_FRAME_MS) % frames.length;
      return frames[idx >= 0 ? idx : idx + frames.length].bitmap;
    };
    return tryStem(primaryStem) ?? tryStem(fallbackStem);
  }
  function drawHoldNote(ctx, col, yHead, yTail, skin, widthForNoteHeightScale, bodyStyle, timeMs, flips) {
    let headSpr = resolveStem(skin, col.headStem, `mania-note${col.textureSuffix.toLowerCase()}`) ?? skinImg3(skin, "mania-note1"), bodySpr = resolveBodySprite(
      skin,
      col.bodyStem,
      `mania-note${col.textureSuffix.toLowerCase()}l`,
      timeMs
    ) ?? skinImg3(skin, "mania-note1l") ?? headSpr, headH = noteSpriteHeight(col.width, headSpr, widthForNoteHeightScale), tailSpr = (col.tailStem !== col.headStem ? resolveStem(skin, col.tailStem) : void 0) ?? headSpr, tailH = noteSpriteHeight(col.width, tailSpr, widthForNoteHeightScale), bodyTopY = yTail - tailH / 2, bodyBottomY = yHead - headH / 2, bodyH = bodyBottomY - bodyTopY;
    if (bodyH > 0 && bodySpr !== void 0)
      if (bodyStyle === void 0 && bodySpr.height >= bodySpr.width * TALL_BODY_ASPECT) {
        let nativeFitH = col.width * (bodySpr.height / bodySpr.width);
        ctx.save(), ctx.beginPath(), ctx.rect(col.x, bodyTopY, col.width, bodyH), ctx.clip(), drawSprite2(ctx, bodySpr, col.x, bodyTopY, col.width, Math.max(nativeFitH, bodyH), flips.body), ctx.restore();
      } else if (bodyStyle !== void 0 && bodyStyle !== 0) {
        let tileH = Math.max(0.5, col.width * (bodySpr.height / bodySpr.width));
        if (tileH > 0) {
          if (ctx.save(), ctx.beginPath(), ctx.rect(col.x, bodyTopY, col.width, bodyH), ctx.clip(), bodyStyle === 2) {
            let first = bodyTopY + Math.max(0, Math.floor(-bodyTopY / tileH)) * tileH;
            for (let y = first; y < Math.min(bodyBottomY, LOGICAL_H2); y += tileH) drawSprite2(ctx, bodySpr, col.x, y, col.width, tileH, flips.body);
          } else {
            let first = bodyBottomY - Math.max(0, Math.floor((bodyBottomY - LOGICAL_H2) / tileH)) * tileH;
            for (let y = first; y > Math.max(bodyTopY, 0); y -= tileH) drawSprite2(ctx, bodySpr, col.x, y - tileH, col.width, tileH, flips.body);
          }
          ctx.restore();
        }
      } else
        drawSprite2(ctx, bodySpr, col.x, bodyTopY, col.width, bodyH, flips.body);
    tailSpr !== void 0 ? (ctx.save(), ctx.translate(col.x + col.width / 2, yTail - tailH / 2), ctx.scale(1, flips.tail ? 1 : -1), ctx.drawImage(tailSpr, -col.width / 2, -tailH / 2, col.width, tailH), ctx.restore()) : (ctx.fillStyle = "rgba(220, 230, 255, 0.95)", ctx.fillRect(col.x, yTail - tailH, col.width, tailH)), headSpr !== void 0 ? drawSprite2(ctx, headSpr, col.x, yHead - headH, col.width, headH, flips.head) : (ctx.fillStyle = "rgba(220, 230, 255, 0.95)", ctx.fillRect(col.x, yHead - headH, col.width, headH));
  }
  function drawObjects(ctx, session, rNow, timeMs, timeRange, section, upscroll = !1, visibleTop = 0, visibleBottom = session.layout.hitTargetY) {
    let { objects: objects2, layout, scroll, maxHoldDurationMs, holdStates } = session, { minTime, maxTime } = visibleTimeWindow(scroll, rNow, timeRange, layout), { firstIdx, lastIdx } = findVisibleObjectRange(objects2, minTime, maxTime, maxHoldDurationMs);
    if (lastIdx < firstIdx) return;
    let heightScale = section?.widthForNoteHeightScale;
    for (let i2 = firstIdx; i2 <= lastIdx; i2++) {
      let o = objects2[i2], col = layout.columns[o.column];
      if (col !== void 0)
        if (o.kind === "note") {
          if (o.time < minTime) continue;
          let r = session.noteResultByIndex.get(o.sourceIndex);
          if (r !== void 0 && r.judgement > 0 && timeMs >= r.time) continue;
          let y = positionYAt(scroll, rNow, o.time, timeRange, layout);
          if (y < -200 || y > layout.hitTargetY + 200) continue;
          drawTapNote(ctx, col, y, session.skin, heightScale, keepsUpright(section, o.column, "note", upscroll));
          let note = resolveStem(session.skin, col.noteStem, "mania-note1"), height = noteSpriteHeight(col.width, note, heightScale), top = Math.max(visibleTop, y - height), bottom = Math.min(visibleBottom, y);
          bottom > top && hoverRect(ctx, col.x, top, col.width, bottom - top, o.sourceIndex);
        } else {
          if (o.endTime < minTime) continue;
          let yTail = positionYAt(scroll, rNow, o.endTime, timeRange, layout);
          if (yTail > layout.hitTargetY + 200) continue;
          let st = holdStates.get(o.sourceIndex), headHit = st !== void 0 && st.headJudgement > 0 && st.pressedAt !== null, completionTime = st?.releasedAt ?? null ?? o.endTime;
          if (headHit && timeMs >= completionTime) continue;
          let isCurrentlyHeld = headHit && timeMs >= st.pressedAt && timeMs < completionTime, yHead;
          isCurrentlyHeld ? yHead = layout.hitTargetY : yHead = positionYAt(scroll, rNow, o.startTime, timeRange, layout);
          let yTailDraw = isCurrentlyHeld ? Math.min(yTail, layout.hitTargetY) : yTail;
          drawHoldNote(ctx, col, yHead, yTailDraw, session.skin, heightScale, section?.bodyStyles?.[o.column] ?? section?.noteBodyStyle, timeMs, { head: keepsUpright(section, o.column, "head", upscroll), body: keepsUpright(section, o.column, "body", upscroll), tail: keepsUpright(section, o.column, "tail", upscroll) });
          let head = resolveStem(session.skin, col.headStem, "mania-note1"), height = noteSpriteHeight(col.width, head, heightScale), tail = col.tailStem !== col.headStem ? resolveStem(session.skin, col.tailStem) : void 0, tailHeight = noteSpriteHeight(col.width, tail ?? head, heightScale), top = Math.max(visibleTop, Math.min(yHead - height, yTailDraw - tailHeight)), bottom = Math.min(visibleBottom, Math.max(yHead, yTailDraw));
          bottom > top && hoverRect(ctx, col.x, top, col.width, bottom - top, o.sourceIndex);
        }
    }
  }
  var EXPLOSION_FADE_IN_MS2 = 80, EXPLOSION_FADE_OUT_MS2 = 120, EXPLOSION_TOTAL_MS = EXPLOSION_FADE_IN_MS2 + EXPLOSION_FADE_OUT_MS2, EXPLOSION_ANIM_TOTAL_MS = 170, MIN_FRAME_LENGTH_MS = 1e3 / 60, STAGE_LIGHT_FADE_OUT_MS = 250, POPUP_FADE_IN_MS = 20, POPUP_HOLD_MS = 160, POPUP_FADE_OUT_MS = 40, POPUP_TOTAL_MS = POPUP_FADE_IN_MS + POPUP_HOLD_MS + POPUP_FADE_OUT_MS;
  function currentOrLastInterval(intervals, time) {
    if (intervals.length === 0) return null;
    let lo = 0, hi = intervals.length;
    for (; lo < hi; ) {
      let mid = lo + hi >>> 1;
      intervals[mid].start <= time ? lo = mid + 1 : hi = mid;
    }
    return lo === 0 ? null : intervals[lo - 1];
  }
  function resolveSkinFrames2(skin, stem) {
    if (skin === void 0 || stem === "") return [];
    let frames = [];
    for (let i2 = 0; ; i2++) {
      let f = skinSpriteNatural2(skin, `${stem}-${i2}`);
      if (f === void 0) break;
      frames.push(f);
    }
    if (frames.length > 0) return frames;
    let single = skinSpriteNatural2(skin, stem);
    return single !== void 0 ? [single] : [];
  }
  function explosionFrameLengthMs(frameCount) {
    return frameCount <= 1 ? EXPLOSION_ANIM_TOTAL_MS : Math.max(MIN_FRAME_LENGTH_MS, EXPLOSION_ANIM_TOTAL_MS / frameCount);
  }
  function pickFrame(frames, ageMs, frameLenMs, loop = !1) {
    if (frames.length === 1) return frames[0];
    let raw = Math.max(0, Math.floor(ageMs / frameLenMs)), idx = loop ? raw % frames.length : Math.min(frames.length - 1, raw);
    return frames[idx];
  }
  function drawFrameNatural(ctx, frame, cx, cy, scale) {
    let w = frame.bitmap.width * frame.pixelScale * scale, h = frame.bitmap.height * frame.pixelScale * scale;
    ctx.drawImage(frame.bitmap, cx - w / 2, cy - h / 2, w, h);
  }
  function explosionAlpha(ageMs) {
    return ageMs < 0 || ageMs >= EXPLOSION_TOTAL_MS ? 0 : ageMs < EXPLOSION_FADE_IN_MS2 ? ageMs / EXPLOSION_FADE_IN_MS2 : 1 - (ageMs - EXPLOSION_FADE_IN_MS2) / EXPLOSION_FADE_OUT_MS2;
  }
  function drawHitExplosions2(ctx, session, timeMs, section) {
    let { hitResults, objectIndexToColumn, layout, skin } = session;
    if (hitResults.length === 0) return;
    let stem = section?.imageLookups.lightingn ?? "lightingn", frames = resolveSkinFrames2(skin, stem);
    if (frames.length === 0) return;
    let frameLenMs = explosionFrameLengthMs(frames.length), minT = timeMs - EXPLOSION_TOTAL_MS, lo = 0, hi = hitResults.length;
    for (; lo < hi; ) {
      let mid = lo + hi >>> 1;
      hitResults[mid].time < minT ? lo = mid + 1 : hi = mid;
    }
    let prevComposite = ctx.globalCompositeOperation, prevAlpha = ctx.globalAlpha;
    ctx.globalCompositeOperation = "lighter";
    for (let i2 = lo; i2 < hitResults.length; i2++) {
      let r = hitResults[i2];
      if (r.time > timeMs) break;
      if (r.judgement === 0 || r.subResult === "body") continue;
      let col = objectIndexToColumn.get(r.objectIndex);
      if (col === void 0) continue;
      let layoutCol = layout.columns[col];
      if (layoutCol === void 0) continue;
      let age = timeMs - r.time, a = explosionAlpha(age);
      if (a <= 0) continue;
      let frame = pickFrame(frames, age, frameLenMs);
      ctx.globalAlpha = prevAlpha * a, drawFrameNatural(
        ctx,
        frame,
        layoutCol.x + layoutCol.width / 2,
        layout.hitTargetY,
        1
      );
    }
    ctx.globalAlpha = prevAlpha, ctx.globalCompositeOperation = prevComposite;
  }
  function drawHoldLights(ctx, session, timeMs, section) {
    let { objects: objects2, holdStates, layout, skin } = session;
    if (holdStates.size === 0) return;
    let stem = section?.imageLookups.lightingl ?? "lightingl", frames = resolveSkinFrames2(skin, stem);
    if (frames.length === 0) return;
    let frameLenMs = explosionFrameLengthMs(frames.length), prevComposite = ctx.globalCompositeOperation, prevAlpha = ctx.globalAlpha;
    ctx.globalCompositeOperation = "lighter";
    for (let o of objects2) {
      if (o.kind !== "hold") continue;
      let st = holdStates.get(o.sourceIndex);
      if (st === void 0 || st.pressedAt === null || st.headJudgement === 0) continue;
      let holdEnd = st.releasedAt === null ? o.endTime : Math.min(st.releasedAt, o.endTime);
      if (timeMs < st.pressedAt) continue;
      let fadeOutEnd = holdEnd + EXPLOSION_FADE_OUT_MS2;
      if (timeMs >= fadeOutEnd) continue;
      let alpha;
      if (timeMs < st.pressedAt + EXPLOSION_FADE_IN_MS2 ? alpha = (timeMs - st.pressedAt) / EXPLOSION_FADE_IN_MS2 : timeMs < holdEnd ? alpha = 1 : alpha = 1 - (timeMs - holdEnd) / EXPLOSION_FADE_OUT_MS2, alpha <= 0) continue;
      let col = layout.columns[o.column];
      if (col === void 0) continue;
      let age = timeMs - st.pressedAt, frame = pickFrame(frames, age, frameLenMs, !0);
      ctx.globalAlpha = prevAlpha * alpha, drawFrameNatural(ctx, frame, col.x + col.width / 2, layout.hitTargetY, 1);
    }
    ctx.globalAlpha = prevAlpha, ctx.globalCompositeOperation = prevComposite;
  }
  function drawStageLights(ctx, session, timeMs, section) {
    let { layout, pressIntervals, skin } = session, lightStem = section?.imageLookups.stagelight ?? "mania-stage-light", frames = resolveSkinFrames2(skin, lightStem);
    if (frames.length === 0) return;
    let frameLenMs = stageLightFrameLengthMs(section), lightOffsetFromBottom = section?.lightPosition !== void 0 ? (480 - section.lightPosition) * SKIN_SCALE : DEFAULT_LIGHT_POSITION_OFFSET_FROM_BOTTOM, lightBottomY = LOGICAL_H2 - lightOffsetFromBottom;
    for (let i2 = 0; i2 < layout.columns.length; i2++) {
      let col = layout.columns[i2], iv = currentOrLastInterval(pressIntervals[i2] ?? [], timeMs);
      if (iv === null) continue;
      let alpha, vScale;
      if (timeMs < iv.end)
        alpha = 1, vScale = 1;
      else {
        let sinceRelease = timeMs - iv.end;
        if (sinceRelease >= STAGE_LIGHT_FADE_OUT_MS) continue;
        let t = sinceRelease / STAGE_LIGHT_FADE_OUT_MS;
        alpha = 1 - t, vScale = 1 - t;
      }
      if (alpha <= 0) continue;
      let ageMs = timeMs - iv.start, frame = pickFrame(frames, ageMs, frameLenMs, !0), drawH = frame.bitmap.height * frame.pixelScale * vScale;
      if (drawH <= 0) continue;
      let tint = section?.coloursLight[i2], img = tint !== void 0 ? tintSprite(frame.bitmap, tint) : frame.bitmap, prevAlpha = ctx.globalAlpha;
      ctx.globalAlpha = prevAlpha * alpha, ctx.drawImage(img, col.x, lightBottomY - drawH, col.width, drawH), ctx.globalAlpha = prevAlpha;
    }
  }
  function popupStemFor(judgement) {
    switch (judgement) {
      case 305:
        return "mania-hit300g";
      case 300:
        return "mania-hit300";
      case 200:
        return "mania-hit200";
      case 100:
        return "mania-hit100";
      case 50:
        return "mania-hit50";
      default:
        return "mania-hit0";
    }
  }
  function popupTransform(ageMs, isMiss) {
    if (ageMs < 0 || ageMs >= POPUP_TOTAL_MS) return { alpha: 0, scale: 1, rot: 0 };
    let alpha;
    ageMs < POPUP_FADE_IN_MS ? alpha = ageMs / POPUP_FADE_IN_MS : ageMs < POPUP_FADE_IN_MS + POPUP_HOLD_MS ? alpha = 1 : alpha = 1 - (ageMs - POPUP_FADE_IN_MS - POPUP_HOLD_MS) / POPUP_FADE_OUT_MS;
    let scale, rot = 0;
    return isMiss ? (scale = 1.2 - 0.2 * Math.min(1, ageMs / 80), rot = 0) : ageMs < 40 ? scale = 0.8 + 0.2 * (ageMs / 40) : ageMs < 100 ? scale = 1 - 0.15 * ((ageMs - 40) / 60) : scale = 0.85 - 0.45 * Math.min(1, (ageMs - 100) / (POPUP_TOTAL_MS - 100)), { alpha, scale, rot };
  }
  function drawJudgementPopups(ctx, session, timeMs, section, upscroll) {
    let { hitResults, layout } = session;
    if (hitResults.length === 0) return;
    let minT = timeMs - POPUP_TOTAL_MS, lo = 0, hi = hitResults.length;
    for (; lo < hi; ) {
      let mid = lo + hi >>> 1;
      hitResults[mid].time < minT ? lo = mid + 1 : hi = mid;
    }
    let chosen = null;
    for (let i2 = hitResults.length - 1; i2 >= lo; i2--) {
      let r = hitResults[i2];
      if (!(r.time > timeMs) && r.subResult !== "body") {
        chosen = r;
        break;
      }
    }
    if (chosen === null) return;
    let age = timeMs - chosen.time, isMiss = chosen.judgement === 0, { alpha, scale } = popupTransform(age, isMiss);
    if (alpha <= 0) return;
    let stem = popupStemFor(chosen.judgement), frames = resolveSkinFrames2(session.skin, stem);
    if (frames.length === 0) return;
    let frameLen = frames.length > 1 ? 50 : POPUP_TOTAL_MS, frame = pickFrame(frames, age, frameLen), scorePositionPx = (section?.scorePosition ?? 300) * SKIN_SCALE, popupY = upscroll ? LOGICAL_H2 - scorePositionPx : scorePositionPx, stageCx = (layout.stageLeftX + layout.stageRightX) / 2, prevAlpha = ctx.globalAlpha;
    ctx.globalAlpha = prevAlpha * alpha, drawFrameNatural(ctx, frame, stageCx, popupY, scale), ctx.globalAlpha = prevAlpha;
  }
  function computeHeldByColumn(session, timeMs, minHoldMs) {
    let held = new Array(session.totalColumns);
    for (let c = 0; c < session.totalColumns; c++) {
      let interval = currentOrLastInterval(session.pressIntervals[c] ?? [], timeMs);
      held[c] = !!interval && timeMs < Math.max(interval.end, interval.start + minHoldMs);
    }
    return held;
  }
  var REFERENCE_PLAYFIELD_HEIGHT = 768, COVER_FADE_FRACTION = 0.25, COVER_COMBO_MIN_PX = 160, COVER_COMBO_MAX_PX = 400, COVER_COMBO_INCREASE_PER_COMBO = 0.5, FL_DEFAULT_SIZE = 50, FL_SMOOTHNESS2 = 1.1, FL_BREAK_MULTIPLIER = 2.5, FL_SCALE = LOGICAL_H2 / REFERENCE_PLAYFIELD_HEIGHT, coverLayer = null;
  function getCoverLayer() {
    return coverLayer ??= new OffscreenCanvas(LOGICAL_W2, LOGICAL_H2), { canvas: coverLayer, ctx: coverLayer.getContext("2d") };
  }
  function comboAtTime(comboFrames, timeMs) {
    let lo = 0, hi = comboFrames.length - 1, idx = -1;
    for (; lo <= hi; ) {
      let mid = lo + hi >> 1;
      comboFrames[mid].time <= timeMs ? (idx = mid, lo = mid + 1) : hi = mid - 1;
    }
    return idx >= 0 ? comboFrames[idx].combo : 0;
  }
  function isManiaBreak(breaks, timeMs) {
    for (let b of breaks) if (timeMs >= b.startTime && timeMs <= b.endTime) return !0;
    return !1;
  }
  function resolveManiaCover(session, timeMs, options) {
    let m = session.modDiff;
    if (options.modCover)
      return { along: m.coverAlong, coverage: m.coverCoverage };
    if (options.modHidden || options.modFadeIn) {
      if (isManiaBreak(session.beatmap.breaks, timeMs)) return null;
      let combo = comboAtTime(session.comboFrames, timeMs), px = Math.min(COVER_COMBO_MAX_PX, COVER_COMBO_MIN_PX + combo * COVER_COMBO_INCREASE_PER_COMBO);
      return { along: options.modFadeIn, coverage: px / REFERENCE_PLAYFIELD_HEIGHT };
    }
    return null;
  }
  function buildCoverGradient(ctx, h, spec) {
    let c = Math.max(0, Math.min(1, spec.coverage)), f = COVER_FADE_FRACTION, g = ctx.createLinearGradient(0, 0, 0, h), stop = (o, a) => g.addColorStop(Math.max(0, Math.min(1, o)), `rgba(255,255,255,${a})`);
    return spec.along ? (stop(0, 1), stop(c, 1), stop(c + f, 0), stop(1, 0)) : (stop(0, 0), stop(1 - c - f, 0), stop(1 - c, 1), stop(1, 1)), g;
  }
  function drawManiaFlashlight(ctx, layout, combo, isBreak, sizeMult) {
    let comboScale2 = combo >= 200 ? 0.625 : combo >= 100 ? 0.8125 : 1, halfH = FL_DEFAULT_SIZE * sizeMult * (isBreak ? FL_BREAK_MULTIPLIER : comboScale2) * FL_SCALE, centerY = LOGICAL_H2 / 2, x2 = layout.stageLeftX, w = layout.stageRightX - layout.stageLeftX, inner = halfH, outer = halfH * FL_SMOOTHNESS2, g = ctx.createLinearGradient(0, 0, 0, LOGICAL_H2), at = (y, a) => g.addColorStop(Math.max(0, Math.min(1, y / LOGICAL_H2)), `rgba(0,0,0,${a})`);
    at(0, 1), at(centerY - outer, 1), at(centerY - inner, 0), at(centerY + inner, 0), at(centerY + outer, 1), at(LOGICAL_H2, 1), ctx.save(), ctx.fillStyle = g, ctx.fillRect(x2, 0, w, LOGICAL_H2), ctx.restore();
  }
  function drawManiaPlayfield(ctx, session, timeMs, options) {
    let showJudgement = options.showJudgement, speed = Math.max(1, Math.min(40, options.maniaScrollSpeed)), timeRange = MAX_TIME_RANGE / (speed * options.scrollSpeed), upscroll = options.maniaUpscroll, { layout, scroll } = session, rNow = scrollRawAt(scroll, timeMs), section = findManiaSection(session.skin, session.totalColumns);
    upscroll && (ctx.save(), ctx.translate(0, LOGICAL_H2), ctx.scale(1, -1)), drawColumnBackground(ctx, layout, section), drawStageBottom(ctx, layout, session.skin), drawColumnLines(ctx, layout, section);
    let keysUnderNotes = section?.keysUnderNotes ?? !1, clockRate = session.modDiff.speed * options.userRate, minHoldMs = (options.previewTapHoldMs ?? 0) * clockRate, heldByCol = computeHeldByColumn(session, timeMs, minHoldMs);
    keysUnderNotes && drawKeyReceptors(ctx, layout, session.skin, heldByCol, section, upscroll);
    let stageWidth = layout.stageRightX - layout.stageLeftX;
    ctx.save(), ctx.beginPath(), ctx.rect(layout.stageLeftX, 0, stageWidth, layout.hitTargetY), ctx.clip(), drawBarLines2(ctx, session.barLines, scroll, rNow, timeRange, layout, section);
    let window2 = visibleTimeWindow(scroll, rNow, timeRange, layout);
    drawSnapGuides(
      ctx,
      session.beatmap,
      window2.minTime,
      window2.maxTime,
      options.editorSnapDivisor ?? 0,
      (time) => positionYAt(scroll, rNow, time, timeRange, layout),
      !1,
      layout.stageLeftX,
      layout.stageRightX,
      options.editorWaveform
    ), ctx.restore();
    let cover = resolveManiaCover(session, timeMs, options);
    if (cover) {
      let { canvas: layer, ctx: lctx } = getCoverLayer();
      shareEditorFrame(lctx, ctx), lctx.clearRect(0, 0, LOGICAL_W2, LOGICAL_H2), lctx.save(), lctx.beginPath(), lctx.rect(layout.stageLeftX, 0, stageWidth, layout.hitTargetY), lctx.clip();
      let coverage = Math.max(0, Math.min(1, cover.coverage));
      try {
        drawObjects(
          lctx,
          session,
          rNow,
          timeMs,
          timeRange,
          section,
          upscroll,
          cover.along ? coverage * layout.scrollLength : 0,
          cover.along ? layout.hitTargetY : (1 - coverage) * layout.scrollLength
        );
      } finally {
        endSharedEditorFrame(lctx);
      }
      lctx.globalCompositeOperation = "destination-out", lctx.fillStyle = buildCoverGradient(lctx, layout.scrollLength, cover), lctx.fillRect(layout.stageLeftX, 0, stageWidth, layout.scrollLength), lctx.restore(), ctx.drawImage(layer, 0, 0);
    } else
      ctx.save(), ctx.beginPath(), ctx.rect(layout.stageLeftX, 0, stageWidth, layout.hitTargetY), ctx.clip(), drawObjects(ctx, session, rNow, timeMs, timeRange, section, upscroll), ctx.restore();
    if (drawStageChrome(ctx, layout, session.skin, section), drawStageLights(ctx, session, timeMs, section), keysUnderNotes || drawKeyReceptors(ctx, layout, session.skin, heldByCol, section, upscroll), drawHoldLights(ctx, session, timeMs, section), drawHitExplosions2(ctx, session, timeMs, section), minHoldMs > 0) {
      let hitY = layout.hitTargetY;
      for (let i2 = 0; i2 < layout.columns.length; i2++) {
        let interval = currentOrLastInterval(session.pressIntervals[i2] ?? [], timeMs);
        if (!interval) continue;
        let fadeStart = Math.max(interval.end, interval.start + minHoldMs), strength = Math.min(1, 1 - (timeMs - fadeStart) / (125 * clockRate));
        if (strength <= 0) continue;
        let col = layout.columns[i2], reach = Math.min(48, col.width * 0.8), bottom = Math.min(LOGICAL_H2, hitY + reach * 0.6);
        if (bottom <= hitY) continue;
        let glow = ctx.createLinearGradient(0, hitY - reach, 0, bottom);
        glow.addColorStop(0, "rgba(166,220,255,0)"), glow.addColorStop((reach + (bottom - hitY) * 0.22) / (reach + bottom - hitY), "rgba(210,240,255,.68)"), glow.addColorStop(1, "rgba(166,220,255,0)"), ctx.save(), ctx.globalAlpha = strength, ctx.fillStyle = glow, ctx.fillRect(col.x, hitY - reach, col.width, bottom - hitY + reach), ctx.restore();
      }
    }
    if (upscroll && ctx.restore(), showJudgement && drawJudgementPopups(ctx, session, timeMs, section, upscroll), options.modFlashlight) {
      let combo = comboAtTime(session.comboFrames, timeMs), isBreak = isManiaBreak(session.beatmap.breaks, timeMs);
      drawManiaFlashlight(ctx, layout, combo, isBreak, 1);
    }
    if (showJudgement) {
      let comboBaseY = (section?.comboPosition ?? 111) * SKIN_SCALE, comboCy = upscroll ? LOGICAL_H2 - comboBaseY : comboBaseY, stageCx = (layout.stageLeftX + layout.stageRightX) / 2;
      drawManiaCombo(ctx, session.comboFrames, timeMs, stageCx, comboCy, session.skin);
    }
  }

  // replayviewer-reference/src/rulesets/mania/hitJudge.ts
  function judgementFor(absDelta, m) {
    return absDelta <= m.maniaHitWindowPerfect ? 305 : absDelta <= m.maniaHitWindowGreat ? 300 : absDelta <= m.maniaHitWindowGood ? 200 : absDelta <= m.maniaHitWindowOk ? 100 : absDelta <= m.maniaHitWindowMeh ? 50 : 0;
  }
  function computeManiaHitResults(session, modDiff) {
    let { objects: objects2, inputEvents, totalColumns } = session, missW = modDiff.maniaHitWindowMiss, mehW = modDiff.maniaHitWindowMeh, tailMissW = mehW * 1.5, objsByCol = Array.from({ length: totalColumns }, () => []);
    for (let o of objects2) {
      let col = objsByCol[o.column];
      col !== void 0 && col.push(o);
    }
    let eventsByCol = Array.from({ length: totalColumns }, () => []);
    for (let e of inputEvents) {
      let col = eventsByCol[e.column];
      col !== void 0 && col.push(e);
    }
    let results = [], holdStates = /* @__PURE__ */ new Map();
    for (let c = 0; c < totalColumns; c++) {
      let objs = objsByCol[c], evs = eventsByCol[c], oi = 0, pending = null, pendingDropped = !1, startTimeOf2 = (o) => o.kind === "note" ? o.time : o.startTime, missObject = (o, time) => {
        if (o.kind === "note") {
          results.push({
            objectIndex: o.sourceIndex,
            judgement: 0,
            time,
            x: 0,
            y: 0,
            hitSound: o.hitSound,
            comboBreak: !0
          });
          return;
        }
        results.push({
          objectIndex: o.sourceIndex,
          judgement: 0,
          subResult: "head",
          time,
          x: 0,
          y: 0,
          hitSound: o.hitSound,
          comboBreak: !0
        }), results.push({
          objectIndex: o.sourceIndex,
          judgement: 0,
          subResult: "body",
          time: o.endTime,
          x: 0,
          y: 0,
          hitSound: 0,
          comboBreak: !0
        }), results.push({
          objectIndex: o.sourceIndex,
          judgement: 0,
          subResult: "tail",
          time: o.endTime + tailMissW,
          x: 0,
          y: 0,
          hitSound: o.hitSound,
          comboBreak: !0
        }), holdStates.set(o.sourceIndex, { headJudgement: 0, pressedAt: null, releasedAt: null });
      }, drainExpiredHeads = (cursor) => {
        for (; oi < objs.length; ) {
          let o = objs[oi], headTime = startTimeOf2(o);
          if (headTime + mehW >= cursor) break;
          missObject(o, headTime + mehW), oi++;
        }
      }, missPendingTail = (time) => {
        pending !== null && (results.push({
          objectIndex: pending.sourceIndex,
          judgement: 0,
          subResult: "tail",
          time,
          x: 0,
          y: 0,
          hitSound: pending.hitSound,
          comboBreak: !0
        }), results.push({
          objectIndex: pending.sourceIndex,
          judgement: 0,
          subResult: "body",
          time: pending.endTime,
          x: 0,
          y: 0,
          hitSound: 0,
          comboBreak: !0
        }), pending = null);
      }, drainExpiredTail = (cursor) => {
        if (pending === null) return;
        let tailMissAt = pending.endTime + tailMissW;
        tailMissAt >= cursor || missPendingTail(tailMissAt);
      };
      for (let ev of evs)
        if (drainExpiredHeads(ev.time), drainExpiredTail(ev.time), ev.kind === "press") {
          for (; oi < objs.length; ) {
            let next = objs[oi + 1];
            if (next === void 0 || ev.time < startTimeOf2(next)) break;
            missObject(objs[oi], ev.time), oi++;
          }
          if (oi >= objs.length) continue;
          let o = objs[oi], headTime = startTimeOf2(o), delta = ev.time - headTime;
          if (delta < -missW) continue;
          let j = judgementFor(Math.abs(delta), modDiff);
          j > 0 && pending !== null && pending.endTime <= headTime && missPendingTail(ev.time), o.kind === "note" ? (results.push({
            objectIndex: o.sourceIndex,
            judgement: j,
            time: ev.time,
            x: 0,
            y: 0,
            hitSound: o.hitSound,
            comboBreak: j === 0
          }), oi++) : (results.push({
            objectIndex: o.sourceIndex,
            judgement: j,
            subResult: "head",
            time: ev.time,
            x: 0,
            y: 0,
            hitSound: o.hitSound,
            comboBreak: j === 0
          }), holdStates.set(o.sourceIndex, {
            headJudgement: j,
            pressedAt: ev.time,
            releasedAt: null
          }), pending = o, pendingDropped = !1, oi++);
        } else {
          if (pending === null) continue;
          let rawTailDelta = ev.time - pending.endTime, effOffset = rawTailDelta / 1.5, absEff = Math.abs(effOffset);
          if (effOffset < -missW) {
            pendingDropped = !0;
            continue;
          }
          let tailJ = judgementFor(absEff, modDiff), st = holdStates.get(pending.sourceIndex), bodyBroken = pendingDropped || rawTailDelta < 0 && absEff > mehW;
          ((st?.headJudgement ?? 0) === 0 || bodyBroken) && tailJ > 50 && (tailJ = 50);
          let bodyJ = bodyBroken ? 0 : 300;
          results.push({
            objectIndex: pending.sourceIndex,
            judgement: tailJ,
            subResult: "tail",
            time: ev.time,
            x: 0,
            y: 0,
            hitSound: pending.hitSound,
            comboBreak: tailJ === 0
          }), results.push({
            objectIndex: pending.sourceIndex,
            judgement: bodyJ,
            subResult: "body",
            time: ev.time,
            x: 0,
            y: 0,
            hitSound: 0,
            comboBreak: bodyJ === 0,
            ...bodyJ === 300 ? { comboIgnore: !0 } : {}
          }), st !== void 0 && (st.releasedAt = ev.time), pending = null;
        }
      drainExpiredHeads(Number.POSITIVE_INFINITY), drainExpiredTail(Number.POSITIVE_INFINITY);
    }
    return results.sort((a, b) => a.time - b.time), { results, holdStates };
  }

  // replayviewer-reference/src/rulesets/mania/scoreProcessor.ts
  var HIT_VALUE = {
    305: 320,
    300: 300,
    200: 200,
    100: 100,
    50: 50,
    0: 0
  }, HIT_BONUS_VALUE = {
    305: 32,
    300: 32,
    200: 16,
    100: 8,
    50: 4,
    0: 0
  }, HIT_BONUS_ADD = {
    305: 2,
    300: 1,
    200: 0,
    100: 0,
    50: 0,
    0: 0
  }, HIT_PUNISHMENT = {
    305: 0,
    300: 0,
    200: 8,
    100: 24,
    50: 44,
    0: Number.POSITIVE_INFINITY
  }, MOD_FADE_IN = 1 << 20;
  function maniaV1ModMultiplier(mods) {
    let m = 1;
    return hasMod(mods, Mod.NoFail) && (m *= 0.5), hasMod(mods, Mod.Easy) && (m *= 0.5), hasMod(mods, Mod.HalfTime) && (m *= 0.5), m;
  }
  function maniaV1ModDivider(mods) {
    let d = 1;
    return hasMod(mods, Mod.Hidden) && (d *= 1.06), hasMod(mods, Mod.Flashlight) && (d *= 1.06), hasMod(mods, MOD_FADE_IN) && (d *= 1.06), hasMod(mods, Mod.HardRock) && (d *= 1.08), hasMod(mods, Mod.DoubleTime) && (d *= 1.1), d;
  }
  function maniaV2ModMultiplier(_mods) {
    return 1;
  }
  function manGrade(acc, hasNonGreat, mods) {
    let g;
    if (hasNonGreat ? acc >= 0.95 ? g = "S" : acc >= 0.9 ? g = "A" : acc >= 0.8 ? g = "B" : acc >= 0.7 ? g = "C" : g = "D" : g = "SS", (mods & (Mod.Hidden | Mod.Flashlight | MOD_FADE_IN)) !== 0) {
      if (g === "S") return "SH";
      if (g === "SS") return "SSH";
    }
    return g;
  }
  function combineLN(sub, hold, m) {
    if (sub.head === void 0 || sub.head === 0 || sub.tail === void 0 || sub.tail === 0 || sub.bodyBroken) return 0;
    let headErr = Math.abs((sub.headTime ?? hold.startTime) - hold.startTime), tailErr = Math.abs((sub.tailTime ?? hold.endTime) - hold.endTime), combined = headErr + tailErr, Wp = m.maniaHitWindowPerfect, Wg = m.maniaHitWindowGreat, Wgd = m.maniaHitWindowGood, Wok = m.maniaHitWindowOk;
    return headErr <= Wp * 1.2 && combined <= Wp * 2.4 ? 305 : headErr <= Wg * 1.1 && combined <= Wg * 2.2 ? 300 : headErr <= Wgd && combined <= Wgd * 2 ? 200 : headErr <= Wok && combined <= Wok * 2 ? 100 : 50;
  }
  function combinedV1Events(results, objects2, modDiff) {
    let holdSub = /* @__PURE__ */ new Map(), holdByIndex = /* @__PURE__ */ new Map(), noteEvents = [];
    for (let o of objects2) o.kind === "hold" && holdByIndex.set(o.sourceIndex, o);
    for (let r of results) {
      if (r.subResult === void 0) {
        noteEvents.push({ time: r.time, judgement: r.judgement });
        continue;
      }
      let sub = holdSub.get(r.objectIndex);
      sub === void 0 && (sub = { bodyBroken: !1, resolveTime: r.time }, holdSub.set(r.objectIndex, sub)), r.time > sub.resolveTime && (sub.resolveTime = r.time), r.subResult === "head" ? (sub.head = r.judgement, sub.headTime = r.time) : r.subResult === "tail" ? (sub.tail = r.judgement, sub.tailTime = r.time) : r.subResult === "body" && r.judgement === 0 && (sub.bodyBroken = !0);
    }
    let out = [...noteEvents];
    for (let [srcIdx, sub] of holdSub) {
      let hold = holdByIndex.get(srcIdx);
      if (hold === void 0) continue;
      let j = combineLN(sub, hold, modDiff);
      out.push({ time: sub.resolveTime, judgement: j });
    }
    return out.sort((a, b) => a.time - b.time), out;
  }
  function computeManiaAccTimeline(results, modDiff, objects2) {
    if (!modDiff.isLazer && objects2 !== void 0) {
      let sum = 0;
      return combinedV1Events(results, objects2, modDiff).map((ev, i2) => (sum += ev.judgement === 305 ? 300 : ev.judgement, { time: ev.time, acc: sum / (300 * (i2 + 1)) }));
    }
    let sorted = [...results].sort((a, b) => a.time - b.time), denomPerHit = modDiff.isLazer ? 305 : 300, frames = [], judgeSum = 0, objCount = 0;
    for (let r of sorted) {
      if (r.subResult === "body") continue;
      let value = !modDiff.isLazer && r.judgement === 305 ? 300 : r.judgement;
      judgeSum += value, objCount++, frames.push({ time: r.time, acc: judgeSum / (denomPerHit * objCount) });
    }
    return frames;
  }
  function computeManiaComboTimeline(results, objects2, modDiff, pressIntervals) {
    if (modDiff.isLazer || (modDiff.mods & 1 << 29) !== 0) {
      let sorted = [...results].sort((a, b) => a.time - b.time), frames2 = [], combo2 = 0;
      for (let r of sorted)
        r.comboIgnore || (r.comboBreak ? combo2 = 0 : r.judgement > 0 && (combo2 += 1), frames2.push({ time: r.time, combo: combo2 }));
      return frames2;
    }
    let events = [], resultByObject = /* @__PURE__ */ new Map();
    for (let r of results) {
      let list = resultByObject.get(r.objectIndex) ?? [];
      list.push(r), resultByObject.set(r.objectIndex, list), r.subResult === void 0 ? events.push({ time: r.time, hit: r.judgement > 0 }) : r.judgement === 0 && r.comboBreak && events.push({ time: r.time, hit: !1 });
    }
    for (let object of objects2) {
      if (object.kind !== "hold") continue;
      let sub = resultByObject.get(object.sourceIndex) ?? [], head = sub.find((r) => r.subResult === "head"), tail = sub.find((r) => r.subResult === "tail");
      if (head === void 0 || head.judgement === 0) continue;
      let intervals = pressIntervals?.[object.column] ?? [{ start: head.time, end: tail?.time ?? object.endTime }], low = 0, high = intervals.length;
      for (; low < high; ) {
        let middle = low + high >>> 1;
        intervals[middle].end < object.startTime ? low = middle + 1 : high = middle;
      }
      for (let index = low; index < intervals.length; index++) {
        let interval = intervals[index];
        if (interval.start > object.endTime) break;
        let start = Math.max(object.startTime, head.time, interval.start), end = Math.min(object.endTime, interval.end);
        if (!(end < start))
          for (let time = start; time <= end && time < interval.end; time += 100) events.push({ time, hit: !0 });
      }
    }
    events.sort((a, b) => a.time - b.time || Number(a.hit) - Number(b.hit));
    let frames = [], combo = 0;
    for (let ev of events)
      ev.hit ? combo += 1 : combo = 0, frames.push({ time: ev.time, combo });
    return frames;
  }
  function computeManiaScoreV1Timeline(results, objects2, modDiff, displayedCombo) {
    let modMult = maniaV1ModMultiplier(modDiff.mods), modDiv = maniaV1ModDivider(modDiff.mods), totalNotes = objects2.length;
    if (totalNotes === 0) return [];
    let events = combinedV1Events(results, objects2, modDiff), perEventScale = 1e6 * modMult * 0.5 / totalNotes, frames = [], score = 0, comboFrames = displayedCombo ?? computeManiaComboTimeline(results, objects2, modDiff), comboIndex = 0, combo = 0, maxCombo = 0, bonus = 100, cPerfect = 0, cGreat = 0, cGood = 0, cOk = 0, cMeh = 0, cMiss = 0;
    for (let ev of events) {
      let j = ev.judgement;
      for (; comboIndex < comboFrames.length && comboFrames[comboIndex].time <= ev.time; )
        combo = comboFrames[comboIndex++].combo, maxCombo = Math.max(maxCombo, combo);
      j === 0 ? bonus = 0 : bonus = Math.max(0, Math.min(100, bonus + HIT_BONUS_ADD[j] - HIT_PUNISHMENT[j] / modDiv));
      let base = perEventScale * (HIT_VALUE[j] / 320), bon = perEventScale * (HIT_BONUS_VALUE[j] * Math.sqrt(bonus) / 320);
      score += base + bon, j === 305 ? cPerfect++ : j === 300 ? cGreat++ : j === 200 ? cGood++ : j === 100 ? cOk++ : j === 50 ? cMeh++ : cMiss++;
      let accSum = 300 * cPerfect + 300 * cGreat + 200 * cGood + 100 * cOk + 50 * cMeh, accCount = cPerfect + cGreat + cGood + cOk + cMeh + cMiss, acc = accCount > 0 ? accSum / (300 * accCount) : 1, hasNonGreat = cGood + cOk + cMeh + cMiss > 0, grade = manGrade(acc, hasNonGreat, modDiff.mods);
      frames.push({
        time: ev.time,
        score: Math.round(score),
        combo,
        maxCombo,
        grade
      });
    }
    return frames;
  }
  function comboBase(j) {
    switch (j) {
      case 305:
        return 300;
      case 300:
        return 300;
      case 200:
        return 200;
      case 100:
        return 100;
      case 50:
        return 50;
      case 0:
        return 0;
    }
  }
  var COMBO_BASE = 4;
  function comboScale(comboAfter) {
    if (comboAfter <= 0) return 0.5;
    let log = Math.log(comboAfter) / Math.log(COMBO_BASE), maxLog = Math.log(400) / Math.log(COMBO_BASE);
    return Math.min(Math.max(0.5, log), maxLog);
  }
  function computeManiaScoreV2Timeline(results, objects2, modDiff) {
    let modMult = maniaV2ModMultiplier(modDiff.mods), maxComboPortion = 0, maxAccPortion = 0, maxAccCount = 0, cMaxScratch = 0, pushMax = () => {
      cMaxScratch += 1, maxComboPortion += 300 * comboScale(cMaxScratch), maxAccPortion += 305, maxAccCount += 1;
    };
    for (let o of objects2)
      o.kind === "note" || pushMax(), pushMax();
    let frames = [], combo = 0, maxCombo = 0, comboPortion = 0, accSum = 0, accCount = 0, cPerfect = 0, cGreat = 0, cGood = 0, cOk = 0, cMeh = 0, cMiss = 0;
    for (let r of results) {
      if (r.subResult === "body")
        if (r.judgement === 0) combo = 0;
        else continue;
      else {
        let j = r.judgement;
        r.comboBreak || j === 0 ? combo = 0 : (combo += 1, comboPortion += comboBase(j) * comboScale(combo)), accSum += j, accCount += 1, j === 305 ? cPerfect++ : j === 300 ? cGreat++ : j === 200 ? cGood++ : j === 100 ? cOk++ : j === 50 ? cMeh++ : cMiss++;
      }
      combo > maxCombo && (maxCombo = combo);
      let comboProgress = maxComboPortion > 0 ? comboPortion / maxComboPortion : 1, accProgress = maxAccCount > 0 ? accCount / maxAccCount : 1, displayAcc = accCount > 0 ? accSum / (305 * accCount) : 1, inner = 15e4 * comboProgress + 85e4 * Math.pow(displayAcc, 2 + 2 * displayAcc) * accProgress, score = Math.round(Math.round(inner) * modMult), hasNonGreat = cGood + cOk + cMeh + cMiss > 0, grade = manGrade(displayAcc, hasNonGreat, modDiff.mods);
      frames.push({ time: r.time, score, combo, maxCombo, grade });
    }
    return frames;
  }
  function computeManiaScoreTimeline(results, objects2, modDiff, displayedCombo) {
    return modDiff.isLazer || (modDiff.mods & 1 << 29) !== 0 ? computeManiaScoreV2Timeline(results, objects2, modDiff) : computeManiaScoreV1Timeline(results, objects2, modDiff, displayedCombo);
  }

  // replayviewer-reference/src/rulesets/mania/index.ts
  var maniaRuleset = {
    build(beatmap, replay, modDiff, skin, _qualityTotal) {
      console.assert(
        beatmap.mode === 3,
        `maniaRuleset received unsupported beatmap.mode=${beatmap.mode}`
      );
      let { stages, totalColumns, objects: objects2 } = convertBeatmapToMania(beatmap, modDiff), barLines = computeManiaBarLines(beatmap), inputEvents = replay.mode === 3 ? maniaFrames(replay, totalColumns) : [], layout = buildManiaLayout(stages, totalColumns, skin), scroll = buildManiaScroll(beatmap), maxHoldDurationMs = 0;
      for (let o of objects2)
        if (o.kind === "hold") {
          let d = o.endTime - o.startTime;
          d > maxHoldDurationMs && (maxHoldDurationMs = d);
        }
      let pressIntervals = Array.from(
        { length: totalColumns },
        () => []
      ), openPress = new Array(totalColumns).fill(null);
      for (let ev of inputEvents) {
        let col = ev.column;
        if (!(col < 0 || col >= totalColumns))
          if (ev.kind === "press")
            openPress[col] === null && (openPress[col] = ev.time);
          else {
            let start = openPress[col];
            start != null && (pressIntervals[col].push({ start, end: ev.time }), openPress[col] = null);
          }
      }
      for (let c = 0; c < totalColumns; c++) {
        let start = openPress[c];
        start != null && pressIntervals[c].push({ start, end: Number.POSITIVE_INFINITY });
      }
      let objectIndexToColumn = /* @__PURE__ */ new Map();
      for (let o of objects2) objectIndexToColumn.set(o.sourceIndex, o.column);
      let samplesBySource = /* @__PURE__ */ new Map();
      for (let o of objects2) samplesBySource.set(o.sourceIndex, o.hitSample);
      let preliminarySession = {
        beatmap,
        replay,
        modDiff,
        skin,
        stages,
        totalColumns,
        defaultUpscroll: maniaSkinUpsideDown(skin, totalColumns),
        objects: objects2,
        barLines,
        inputEvents,
        layout,
        scroll,
        maxHoldDurationMs,
        pressIntervals,
        objectIndexToColumn,
        samplesBySource,
        holdStates: /* @__PURE__ */ new Map(),
        hitResults: [],
        noteResultByIndex: /* @__PURE__ */ new Map(),
        accFrames: [],
        comboFrames: [],
        scoreFrames: [],
        urTimeline: { hits: [], zones: [] }
      }, { results: hitResults, holdStates } = computeManiaHitResults(preliminarySession, modDiff), noteResultByIndex = /* @__PURE__ */ new Map();
      for (let r of hitResults)
        r.subResult === void 0 && noteResultByIndex.set(r.objectIndex, r);
      let accFrames = computeManiaAccTimeline(hitResults, modDiff, objects2), comboFrames = computeManiaComboTimeline(hitResults, objects2, modDiff, pressIntervals), scoreFrames = computeManiaScoreTimeline(hitResults, objects2, modDiff, comboFrames), urTimeline = computeManiaURTimeline(objects2, hitResults, modDiff);
      return { ...preliminarySession, hitResults, holdStates, noteResultByIndex, accFrames, comboFrames, scoreFrames, urTimeline };
    },
    draw(ctx, s, timeMs, options) {
      drawManiaPlayfield(ctx, s, timeMs, options);
    },
    hitResults: (s) => s.hitResults,
    scoreFrames: (s) => s.scoreFrames,
    accFrames: (s) => s.accFrames,
    comboFrames: (s) => s.comboFrames,
    urTimeline: (s) => s.urTimeline
  };

  // replayviewer-reference/src/rulesets/catch/converter.ts
  var BASE_SCORING_DISTANCE = 100, CATCH_WIDTH = 512, TAIL_LENIENCY = -36, MAX_LENGTH = 1e5;
  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }
  function calculateScaleFromCircleSize(cs) {
    return Math.fround((1 - 0.7 * (cs - 5) / 5) / 2);
  }
  var CATCHER_BASE_SIZE = 106.75, ALLOWED_CATCH_RANGE = 0.8;
  function calculateCatchWidth(cs) {
    let scaleX = Math.abs(calculateScaleFromCircleSize(cs) * 2);
    return Math.fround(CATCHER_BASE_SIZE * scaleX * ALLOWED_CATCH_RANGE);
  }
  function getTimingAt3(beatmap, time) {
    let firstUninherited = beatmap.timingPoints.find((tp) => !tp.inherited), baseBeatLength = firstUninherited ? firstUninherited.beatLength : 500, svMultiplier = 1;
    for (let tp of beatmap.timingPoints) {
      if (tp.time > time) break;
      tp.inherited ? svMultiplier = Math.max(0.1, Math.min(10, -100 / tp.beatLength)) : (baseBeatLength = tp.beatLength, svMultiplier = 1);
    }
    return { baseBeatLength, svMultiplier };
  }
  function precisionAdjustedBeatLength(baseBeatLength, svMultiplier) {
    let sliderVelocityAsBeatLength = -100 / svMultiplier, bpmMultiplier = sliderVelocityAsBeatLength < 0 ? clamp(Math.fround(-sliderVelocityAsBeatLength), 10, 1e3) / 100 : 1;
    return baseBeatLength * bpmMultiplier;
  }
  function pathRelativeXAt(slider, progress2) {
    let pts = sampleSlider(slider);
    if (pts.length === 0) return 0;
    let headX = slider.x;
    if (pts.length === 1) return pts[0].x - headX;
    let idx = clamp(progress2, 0, 1) * (pts.length - 1), lo = Math.floor(idx), hi = Math.min(lo + 1, pts.length - 1), frac = idx - lo;
    return pts[lo].x + (pts[hi].x - pts[lo].x) * frac - headX;
  }
  function generateSliderEvents(startTime, spanDuration, velocity, tickDistance, totalDistance, spanCount) {
    let events = [], length = Math.min(MAX_LENGTH, totalDistance), td2 = clamp(tickDistance, 0, length), minDistanceFromEnd = velocity * 10;
    events.push({ type: "head", time: startTime, pathProgress: 0 });
    for (let span = 0; span < spanCount; span++) {
      let spanStartTime = startTime + span * spanDuration, reversed = span % 2 === 1, ticks = [];
      if (td2 !== 0)
        for (let d = td2; d <= length && !(d >= length - minDistanceFromEnd); d += td2) {
          let pathProgress = d / length, timeProgress = reversed ? 1 - pathProgress : pathProgress;
          ticks.push({ type: "tick", time: spanStartTime + timeProgress * spanDuration, pathProgress });
        }
      reversed && ticks.reverse();
      for (let t of ticks) events.push(t);
      span < spanCount - 1 && events.push({ type: "repeat", time: spanStartTime + spanDuration, pathProgress: (span + 1) % 2 });
    }
    let totalDuration = spanCount * spanDuration, finalSpanStartTime = startTime + (spanCount - 1) * spanDuration, legacyLastTickTime = Math.max(startTime + totalDuration / 2, finalSpanStartTime + spanDuration + TAIL_LENIENCY), legacyLastTickProgress = (legacyLastTickTime - finalSpanStartTime) / spanDuration;
    return spanCount % 2 === 0 && (legacyLastTickProgress = 1 - legacyLastTickProgress), events.push({ type: "legacyLastTick", time: legacyLastTickTime, pathProgress: legacyLastTickProgress }), events.push({ type: "tail", time: startTime + totalDuration, pathProgress: spanCount % 2 }), events;
  }
  function makeNested(type, startTime, originalX, scale, sourceIndex, indexInBeatmap, hitSound) {
    let ox = Math.fround(originalX);
    return {
      type,
      startTime,
      originalX: ox,
      xOffset: 0,
      effectiveX: Math.fround(clamp(ox, 0, CATCH_WIDTH)),
      scale,
      sourceIndex,
      indexInBeatmap,
      hitSound,
      hyperDash: !1,
      distanceToHyperDash: 0
    };
  }
  function convertCircle2(circle, sourceIndex, indexInBeatmap, scale) {
    return makeNested("fruit", circle.time, circle.x, scale, sourceIndex, indexInBeatmap, circle.hitSound);
  }
  function convertSlider2(beatmap, slider, sourceIndex, indexInBeatmap, scale) {
    let { baseBeatLength, svMultiplier } = getTimingAt3(beatmap, slider.time), adjustedBeatLength = precisionAdjustedBeatLength(baseBeatLength, svMultiplier), velocity = BASE_SCORING_DISTANCE * beatmap.sliderMultiplier / adjustedBeatLength, scoringDistance = velocity * baseBeatLength, tickDistanceMultiplier = beatmap.formatVersion < 8 ? 1 / svMultiplier : 1, tickDistance = scoringDistance / beatmap.sliderTickRate * tickDistanceMultiplier, spanCount = slider.slides, pathDistance = slider.length, spanDuration = pathDistance / velocity, events = generateSliderEvents(slider.time, spanDuration, velocity, tickDistance, pathDistance, spanCount), jsEffectiveX = Math.fround(clamp(slider.x, 0, CATCH_WIDTH)), out = [], lastEvent = null;
    for (let e of events) {
      if (lastEvent !== null) {
        let sinceLastTick = Math.trunc(e.time) - Math.trunc(lastEvent.time);
        if (sinceLastTick > 80) {
          let timeBetweenTiny = sinceLastTick;
          for (; timeBetweenTiny > 100; ) timeBetweenTiny /= 2;
          for (let t = timeBetweenTiny; t < sinceLastTick; t += timeBetweenTiny) {
            let progress2 = lastEvent.pathProgress + t / sinceLastTick * (e.pathProgress - lastEvent.pathProgress);
            out.push(makeNested("tinyDroplet", t + lastEvent.time, jsEffectiveX + pathRelativeXAt(slider, progress2), scale, sourceIndex, indexInBeatmap, slider.hitSound));
          }
        }
      }
      lastEvent = e, e.type === "tick" ? out.push(makeNested("droplet", e.time, jsEffectiveX + pathRelativeXAt(slider, e.pathProgress), scale, sourceIndex, indexInBeatmap, slider.hitSound)) : (e.type === "head" || e.type === "tail" || e.type === "repeat") && out.push(makeNested("fruit", e.time, jsEffectiveX + pathRelativeXAt(slider, e.pathProgress), scale, sourceIndex, indexInBeatmap, slider.hitSound));
    }
    return out;
  }
  function convertSpinner2(spinner, sourceIndex, indexInBeatmap, scale) {
    let startTimeI = Math.trunc(spinner.time), endTimeI = Math.trunc(spinner.endTime), spacing = Math.fround(spinner.endTime - spinner.time);
    for (; spacing > 100; ) spacing = Math.fround(spacing / 2);
    if (spacing <= 0) return [];
    let out = [], count = 0;
    for (let time = startTimeI; time <= endTimeI; time = Math.fround(time + spacing))
      out.push({
        type: "banana",
        startTime: time,
        originalX: 0,
        xOffset: 0,
        effectiveX: 0,
        scale,
        sourceIndex,
        indexInBeatmap,
        hitSound: spinner.hitSound,
        bananaIndex: count,
        hyperDash: !1,
        distanceToHyperDash: 0
      }), count++;
    return out;
  }
  function convertBeatmapToCatch(beatmap, modDiff) {
    let scale = calculateScaleFromCircleSize(modDiff.cs), out = [], indexInBeatmap = 0;
    for (let i2 = 0; i2 < beatmap.hitObjects.length; i2++) {
      let obj = beatmap.hitObjects[i2];
      if (obj) {
        if (obj.type === "circle")
          out.push(convertCircle2(obj, i2, indexInBeatmap, scale)), indexInBeatmap++;
        else if (obj.type === "slider") {
          for (let o of convertSlider2(beatmap, obj, i2, indexInBeatmap, scale)) out.push(o);
          indexInBeatmap++;
        } else if (obj.type === "spinner") {
          for (let o of convertSpinner2(obj, i2, indexInBeatmap, scale)) out.push(o);
          indexInBeatmap++;
        }
      }
    }
    return out;
  }

  // replayviewer-reference/src/rulesets/catch/random.ts
  var LegacyRandom = class _LegacyRandom {
    constructor(seed = 1337) {
      // uint32
      this.y = 842502087;
      this.z = 3579807591;
      this.w = 273326509;
      this.bitBuffer = 0;
      // uint32
      this.bitIndex = 32;
      this.x = seed >>> 0;
    }
    static {
      this.INT_TO_REAL = 1 / 2147483648;
    }
    static {
      // 1 / (int.MaxValue + 1)
      this.INT_MASK = 2147483647;
    }
    /** Core xorshift128 step: NextUInt(), range [0, 2^32). */
    nextUInt() {
      let t = (this.x ^ this.x << 11) >>> 0;
      return this.x = this.y, this.y = this.z, this.z = this.w, this.w = (this.w ^ this.w >>> 19 ^ (t ^ t >>> 8)) >>> 0, this.w;
    }
    /** Next() => (int)(int_mask & NextUInt()), range [0, 2^31). */
    next() {
      return (_LegacyRandom.INT_MASK & this.nextUInt()) >>> 0;
    }
    /** NextDouble() => int_to_real * Next(), range [0, 1). */
    nextDouble() {
      return _LegacyRandom.INT_TO_REAL * this.next();
    }
    /** Next(int lo, int hi) => (int)(lo + NextDouble() * (hi - lo)). */
    nextIntRange(lo, hi) {
      return Math.trunc(lo + this.nextDouble() * (hi - lo));
    }
    /** Next(double lo, double hi) — identical formula; distinct overload at the C# call sites. */
    nextDoubleRange(lo, hi) {
      return Math.trunc(lo + this.nextDouble() * (hi - lo));
    }
    /** NextBool(): one bit per call from a 32-bit buffer refilled via nextUInt(). */
    nextBool() {
      return this.bitIndex === 32 ? (this.bitBuffer = this.nextUInt(), this.bitIndex = 1, (this.bitBuffer & 1) === 1) : (this.bitIndex++, this.bitBuffer = this.bitBuffer >>> 1, (this.bitBuffer & 1) === 1);
    }
  };

  // replayviewer-reference/src/rulesets/catch/positions.ts
  var WIDTH = 512, RNG_SEED = 1337, ALLOWED_CATCH_RANGE2 = 0.8, BASE_DASH_SPEED = 1;
  function clamp2(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }
  function applyPositionOffsets(objects2, beatmap, modDiff) {
    let rng = new LegacyRandom(RNG_SEED), hardRock = modDiff.isHR, lastPosition = null, lastStartTime = 0, i2 = 0;
    for (; i2 < objects2.length; ) {
      let src = objects2[i2].sourceIndex, j = i2;
      for (; j < objects2.length && objects2[j].sourceIndex === src; ) j++;
      let top = beatmap.hitObjects[src];
      if (top?.type === "circle") {
        let fruit = objects2[i2];
        if (fruit.xOffset = 0, hardRock) {
          let r = applyHardRockOffset(fruit, lastPosition, lastStartTime, rng);
          lastPosition = r.lastPosition, lastStartTime = r.lastStartTime;
        }
      } else if (top?.type === "spinner")
        for (let k = i2; k < j; k++) {
          let banana = objects2[k];
          banana.xOffset = Math.fround(rng.nextDouble() * WIDTH), rng.next(), rng.next(), rng.next();
        }
      else if (top?.type === "slider") {
        let cps = top.curvePoints;
        lastPosition = Math.fround(cps[cps.length - 1].x), lastStartTime = top.time;
        for (let k = i2; k < j; k++) {
          let nested = objects2[k];
          nested.xOffset = 0, nested.type === "tinyDroplet" ? nested.xOffset = Math.fround(
            clamp2(rng.nextIntRange(-20, 20), -nested.originalX, WIDTH - nested.originalX)
          ) : nested.type === "droplet" && rng.next();
        }
      }
      i2 = j;
    }
    for (let obj of objects2)
      obj.effectiveX = Math.fround(clamp2(obj.originalX + obj.xOffset, 0, WIDTH));
    if (initialiseHyperDash(objects2, modDiff.cs), modDiff.isMirror)
      for (let obj of objects2)
        obj.effectiveX = Math.fround(WIDTH - obj.effectiveX), obj.hyperDashTargetX !== void 0 && (obj.hyperDashTargetX = Math.fround(WIDTH - obj.hyperDashTargetX));
  }
  function applyHardRockOffset(obj, lastPosition, lastStartTime, rng) {
    let offsetPosition = obj.originalX, startTime = obj.startTime;
    if (lastPosition === null || lastPosition === 0)
      return { lastPosition: offsetPosition, lastStartTime: startTime };
    let positionDiff = Math.fround(offsetPosition - lastPosition), timeDiff = Math.trunc(startTime - lastStartTime);
    return timeDiff > 1e3 ? { lastPosition: offsetPosition, lastStartTime: startTime } : positionDiff === 0 ? (offsetPosition = applyRandomOffset(offsetPosition, timeDiff / 4, rng), obj.xOffset = Math.fround(offsetPosition - obj.originalX), { lastPosition, lastStartTime }) : (Math.abs(positionDiff) < Math.trunc(timeDiff / 3) && (offsetPosition = applyOffset(offsetPosition, positionDiff)), obj.xOffset = Math.fround(offsetPosition - obj.originalX), { lastPosition: offsetPosition, lastStartTime: startTime });
  }
  function applyRandomOffset(position, maxOffset, rng) {
    let right = rng.nextBool(), rand = Math.min(20, Math.fround(rng.nextDoubleRange(0, Math.max(0, maxOffset))));
    return right ? position + rand <= WIDTH ? position += rand : position -= rand : position - rand >= 0 ? position -= rand : position += rand, Math.fround(position);
  }
  function applyOffset(position, amount) {
    return amount > 0 ? position + amount < WIDTH && (position += amount) : position + amount > 0 && (position += amount), Math.fround(position);
  }
  function initialiseHyperDash(objects2, cs) {
    let palpable = objects2.filter((o) => o.type === "fruit" || o.type === "droplet").sort((a, b) => a.startTime - b.startTime), halfCatcherWidth = calculateCatchWidth(cs) / 2;
    halfCatcherWidth /= ALLOWED_CATCH_RANGE2;
    let lastDirection = 0, lastExcess = halfCatcherWidth;
    for (let i2 = 0; i2 < palpable.length - 1; i2++) {
      let cur = palpable[i2], nxt = palpable[i2 + 1];
      cur.hyperDash = !1, cur.hyperDashTargetX = void 0, cur.distanceToHyperDash = 0;
      let thisDirection = nxt.effectiveX > cur.effectiveX ? 1 : -1, timeToNext = Math.trunc(nxt.startTime) - Math.trunc(cur.startTime) - 1e3 / 60 / 4, distanceToNext = Math.abs(nxt.effectiveX - cur.effectiveX) - (lastDirection === thisDirection ? lastExcess : halfCatcherWidth), distanceToHyper = Math.fround(timeToNext * BASE_DASH_SPEED - distanceToNext);
      distanceToHyper < 0 ? (cur.hyperDash = !0, cur.hyperDashTargetX = nxt.effectiveX, lastExcess = halfCatcherWidth) : (cur.distanceToHyperDash = distanceToHyper, lastExcess = clamp2(distanceToHyper, 0, halfCatcherWidth)), lastDirection = thisDirection;
    }
  }

  // replayviewer-reference/src/rulesets/catch/input.ts
  function catchFrames(replay) {
    let path = [], cumTime = 0;
    for (let i2 = 0; i2 < replay.frames.length; i2++) {
      let f = replay.frames[i2];
      cumTime += f.timeDelta, !(i2 < 2 && f.x === 256 && f.y === -500) && path.push({ time: cumTime, x: f.x, dash: f.keys === 1 });
    }
    return path;
  }
  function clampX(x2) {
    return x2 < 0 ? 0 : x2 > 512 ? 512 : x2;
  }
  function sampleCatcherX(path, time) {
    let n = path.length;
    if (n === 0) return 256;
    if (time <= path[0].time) return clampX(path[0].x);
    let last = path[n - 1];
    if (time >= last.time) return clampX(last.x);
    let lo = 0, hi = n - 1;
    for (; hi - lo > 1; ) {
      let mid = lo + hi >> 1;
      path[mid].time <= time ? lo = mid : hi = mid;
    }
    let a = path[lo], b = path[lo + 1], dt = b.time - a.time, frac = dt <= 0 ? 0 : (time - a.time) / dt;
    return clampX(a.x + (b.x - a.x) * frac);
  }

  // replayviewer-reference/src/rulesets/catch/hitJudge.ts
  function caughtAtTime(path, time, effX, half) {
    let cx = Math.fround(sampleCatcherX(path, time));
    return effX >= Math.fround(cx - half) && effX <= Math.fround(cx + half);
  }
  function computeCatchHitResults(objects2, catcherPath, cs) {
    let half = Math.fround(calculateCatchWidth(cs) * 0.5), ordered = [...objects2].sort((a, b) => a.startTime - b.startTime), results = [];
    for (let obj of ordered) {
      let caught = caughtAtTime(catcherPath, obj.startTime, obj.effectiveX, half), base = {
        objectIndex: obj.sourceIndex,
        time: obj.startTime,
        x: obj.effectiveX,
        y: 0,
        hitSound: obj.hitSound,
        catchType: obj.type
      };
      switch (obj.type) {
        case "fruit":
          results.push({ ...base, judgement: caught ? 300 : 0, comboBreak: !caught });
          break;
        case "droplet":
          results.push({ ...base, judgement: caught ? 100 : 0, comboBreak: !caught });
          break;
        case "tinyDroplet":
          results.push({ ...base, judgement: caught ? 50 : 0, comboBreak: !1, comboIgnore: !0 });
          break;
        case "banana":
          results.push({ ...base, judgement: caught ? 300 : 0, comboBreak: !1, comboIgnore: !0 });
          break;
      }
    }
    return results;
  }
  function logCatchMissReport(objects2, catcherPath, cs) {
    let half = Math.fround(calculateCatchWidth(cs) * 0.5), W = 150, r1 = (x2) => Math.round(x2 * 10) / 10, rows = [], trajectories = [];
    for (let obj of objects2) {
      if (obj.type !== "fruit" && obj.type !== "droplet") continue;
      let catcherX0 = Math.fround(sampleCatcherX(catcherPath, obj.startTime)), lo = Math.fround(catcherX0 - half), hi = Math.fround(catcherX0 + half);
      if (obj.effectiveX >= lo && obj.effectiveX <= hi) continue;
      let minDist = 1 / 0, bestDt = 0, enterMs = null, exitMs = null;
      for (let dt = -W; dt <= W; dt++) {
        let d = Math.abs(obj.effectiveX - sampleCatcherX(catcherPath, obj.startTime + dt));
        d < minDist && (minDist = d, bestDt = dt);
        let inside = d <= half;
        inside && enterMs === null && (enterMs = dt), inside && (exitMs = dt);
      }
      rows.push({
        time: Math.round(obj.startTime),
        type: obj.type,
        effX: r1(obj.effectiveX),
        catcherX0: r1(catcherX0),
        overBy: r1(Math.abs(obj.effectiveX - catcherX0) - half),
        bestAtMs: bestDt,
        minOver: r1(minDist - half),
        enterMs,
        exitMs,
        hyper: obj.hyperDash
      });
      let cols = { effX: r1(obj.effectiveX) };
      for (let dt of [-120, -90, -60, -30, -15, 0, 15, 30]) cols[`${dt}ms`] = r1(sampleCatcherX(catcherPath, obj.startTime + dt));
      trajectories.push({ time: Math.round(obj.startTime), cols });
    }
    if (rows.length !== 0) {
      rows.sort((a, b) => a.overBy - b.overBy), console.groupCollapsed(`[catch misses] ${rows.length} fruit/droplet missed \u2014 enter/exitMs = window (ms vs StartTime) the catcher was INSIDE the plate`), console.table(rows.slice(0, 50)), console.log("catcher X trajectory around each miss (cols = ms offset from StartTime):");
      for (let t of trajectories.slice(0, 20)) console.log(`  t=${t.time}`, t.cols);
      console.groupEnd();
    }
  }

  // replayviewer-reference/src/rulesets/catch/Flashlight.ts
  var CANVAS_W4 = 1280, CANVAS_H4 = 720, DEFAULT_FL_SIZE3 = 203.125, SIZE_MULTIPLIER2 = 1, FL_SMOOTHNESS3 = 1.4, FL_FADE_MS2 = 800, BREAK_SCALE2 = 2.5, COMBO_TIER1_MIN2 = 100, COMBO_TIER2_MIN2 = 200, COMBO_TIER1_MULT2 = 0.885, COMBO_TIER2_MULT2 = 0.77, BREAK_MIN_DURATION3 = FL_FADE_MS2 * 2;
  function comboTierMult2(combo) {
    return combo >= COMBO_TIER2_MIN2 ? COMBO_TIER2_MULT2 : combo >= COMBO_TIER1_MIN2 ? COMBO_TIER1_MULT2 : 1;
  }
  function evalSegments2(segments, t, initial) {
    if (segments.length === 0) return initial;
    let lo = 0, hi = segments.length - 1, idx = -1;
    for (; lo <= hi; ) {
      let mid = lo + hi >> 1;
      segments[mid].tStart <= t ? (idx = mid, lo = mid + 1) : hi = mid - 1;
    }
    if (idx < 0) return segments[0].vStart;
    let seg = segments[idx];
    if (t >= seg.tEnd) return seg.vEnd;
    let u = (t - seg.tStart) / (seg.tEnd - seg.tStart);
    return seg.vStart + (seg.vEnd - seg.vStart) * u;
  }
  function addEvent2(segments, initial, t, target) {
    let startVal = evalSegments2(segments, t, initial);
    if (segments.length > 0) {
      let last = segments[segments.length - 1];
      last.tEnd > t && (last.tEnd = t, last.vEnd = startVal);
    }
    segments.push({ tStart: t, tEnd: t + FL_FADE_MS2, vStart: startVal, vEnd: target });
  }
  function buildSizeTimeline3(beatmap, comboFrames) {
    let segments = [], baseSize = DEFAULT_FL_SIZE3 * SIZE_MULTIPLIER2, events = [], lastTier = 1;
    for (let cf of comboFrames) {
      let tier = comboTierMult2(cf.combo);
      tier !== lastTier && (events.push({ kind: "combo", t: cf.time, combo: cf.combo }), lastTier = tier);
    }
    for (let b of beatmap.breaks)
      b.endTime - b.startTime > BREAK_MIN_DURATION3 && (events.push({ kind: "breakStart", t: b.startTime }), events.push({ kind: "breakEndPrep", t: b.endTime - FL_FADE_MS2 }));
    events.sort((a, b) => {
      if (a.t !== b.t) return a.t - b.t;
      let rank = (k) => k === "combo" ? 0 : k === "breakStart" ? 1 : 2;
      return rank(a.kind) - rank(b.kind);
    });
    let comboTarget = baseSize;
    for (let e of events)
      if (e.kind === "combo") {
        let newTarget = baseSize * comboTierMult2(e.combo);
        newTarget !== comboTarget && (comboTarget = newTarget, addEvent2(segments, baseSize, e.t, newTarget));
      } else e.kind === "breakStart" ? addEvent2(segments, baseSize, e.t, baseSize * BREAK_SCALE2) : addEvent2(segments, baseSize, e.t, comboTarget);
    return segments;
  }
  var CatchFlashlight = class {
    // `scale` = the catch playfield osu-px → screen-px factor (Playfield's S).
    constructor(beatmap, comboFrames, scale) {
      this.scale = scale;
      this.initialSize = DEFAULT_FL_SIZE3 * SIZE_MULTIPLIER2;
      this.sizeSegments = buildSizeTimeline3(beatmap, comboFrames);
    }
    // Darken the whole canvas with a circular reveal centred on (cx, cy) = the catcher position.
    draw(ctx, timeMs, cx, cy) {
      let innerR = evalSegments2(this.sizeSegments, timeMs, this.initialSize) * this.scale;
      if (innerR <= 0) return;
      let outerR = innerR * FL_SMOOTHNESS3;
      drawFlashlightReveal(ctx, cx, cy, outerR, 1 / FL_SMOOTHNESS3, 0, 0, CANVAS_W4, CANVAS_H4);
    }
  };

  // replayviewer-reference/src/rulesets/catch/Playfield.ts
  var PLAYFIELD_W = 512, OBJECT_RADIUS = 64, CATCHER_BASE_SIZE2 = 106.75, ALLOWED_CATCH_RANGE3 = 0.8, CANVAS_W5 = 1280;
  var FALL_TOP_OSU = -100, CATCH_LINE_OSU = 340, FALL_BAND_OSU = CATCH_LINE_OSU - FALL_TOP_OSU, S3 = 1.4, SCREEN_PLAYFIELD_W = PLAYFIELD_W * S3, OFFSET_X2 = (CANVAS_W5 - SCREEN_PLAYFIELD_W) / 2, CATCH_LINE_Y = 628, CATCH_PLAYFIELD_LOGICAL_H = 384, COMBO_MARGIN_BOTTOM_OSU = 350, COMBO_CENTRE_ABOVE_LINE_OSU = COMBO_MARGIN_BOTTOM_OSU / 2 * (FALL_BAND_OSU / CATCH_PLAYFIELD_LOGICAL_H);
  function screenX(effectiveX) {
    return OFFSET_X2 + effectiveX * S3;
  }
  function screenYFromFrac(frac) {
    return CATCH_LINE_Y - frac * FALL_BAND_OSU * S3;
  }
  function difficultyRange2(diff, min, mid, max2) {
    return diff > 5 ? mid + (max2 - mid) * (diff - 5) / 5 : diff < 5 ? mid + (mid - min) * (diff - 5) / 5 : mid;
  }
  function fallTimeMs(ar) {
    return difficultyRange2(ar, 1800, 1200, 450);
  }
  function hdFadeAlpha(frac) {
    return frac >= 0.6 ? 1 : frac <= 0.44 ? 0 : (frac - 0.44) / 0.16;
  }
  function catchWidthOsu(cs) {
    return CATCHER_BASE_SIZE2 * Math.abs(calculateScaleFromCircleSize(cs) * 2) * ALLOWED_CATCH_RANGE3;
  }
  function randomSingle(seed, series) {
    let h = Math.imul(Math.trunc(seed) | 0, 2654435761) + Math.imul(series | 0, 40503) >>> 0;
    return h ^= h >>> 15, h = Math.imul(h, 2246822519) >>> 0, h ^= h >>> 13, h = Math.imul(h, 3266489917) >>> 0, h ^= h >>> 16, (h >>> 0) / 4294967296;
  }
  var DEFAULT_COMBO_COLORS2 = ["#e879a0", "#68b3f0", "#f7e04a", "#90e070", "#f08040"], BANANA_COLORS = ["rgb(255,240,0)", "rgb(255,192,0)", "rgb(214,221,28)"], HYPER_COLOR = "rgb(255,0,0)";
  function comboColorFor(session, indexInBeatmap) {
    let palette = session.skin.config.comboColors.length > 0 ? session.skin.config.comboColors : DEFAULT_COMBO_COLORS2;
    return palette[(indexInBeatmap + 1) % palette.length];
  }
  var RADIUS_ADJUST = 1.1, LARGE_PULP_3 = 16 * RADIUS_ADJUST, LARGE_PULP_4 = LARGE_PULP_3 * 0.925, SMALL_PULP = 8 * RADIUS_ADJUST, DIST_3 = 0.15, DIST_4 = 0.15 / 0.925, BORDER_THICKNESS = 6 * RADIUS_ADJUST, HYPER_BORDER_THICKNESS = 12 * RADIUS_ADJUST, PULP_LAYOUTS = [
    { topSmall: [0, -0.33], largeAngles: [60, 180, 300], largeSize: LARGE_PULP_3, largeDist: DIST_3 },
    { topSmall: [0, -0.25], largeAngles: [0, 120, 240], largeSize: LARGE_PULP_3, largeDist: DIST_3 },
    { topSmall: [0, -0.3], largeAngles: [45, 135, 225, 315], largeSize: LARGE_PULP_4, largeDist: DIST_4 },
    { topSmall: [0, -0.34], largeAngles: [0, 90, 180, 270], largeSize: LARGE_PULP_4, largeDist: DIST_4 }
  ];
  function pulpOffset(angleDeg, dist) {
    let a = angleDeg * Math.PI / 180;
    return [dist * Math.sin(a), dist * Math.cos(a)];
  }
  function drawPulp(ctx, cx, cy, r, accent) {
    ctx.save();
    let a = ctx.globalAlpha;
    ctx.globalCompositeOperation = "lighter", ctx.globalAlpha = 0.45 * a, ctx.fillStyle = accent, ctx.beginPath(), ctx.arc(cx, cy, r * 1.35, 0, Math.PI * 2), ctx.fill(), ctx.globalAlpha = 0.9 * a, ctx.fillStyle = "#ffffff", ctx.beginPath(), ctx.arc(cx, cy, r, 0, Math.PI * 2), ctx.fill(), ctx.restore();
  }
  function drawFruit(ctx, cx, cy, obj, accent, frac, fallMs) {
    let fruitScale = obj.scale * S3, boxR = OBJECT_RADIUS * fruitScale, layout = PULP_LAYOUTS[obj.indexInBeatmap % 4], rotation = (randomSingle(obj.startTime, 1) - 0.5) * 40 * Math.PI / 180;
    ctx.save();
    let a = ctx.globalAlpha;
    ctx.translate(cx, cy), ctx.rotate(rotation);
    let largeR = layout.largeSize * 0.5 * fruitScale;
    for (let ang of layout.largeAngles) {
      let [ox, oy] = pulpOffset(ang, layout.largeDist);
      drawPulp(ctx, ox * boxR * 2, oy * boxR * 2, largeR, accent);
    }
    drawPulp(ctx, layout.topSmall[0] * boxR * 2, layout.topSmall[1] * boxR * 2, SMALL_PULP * 0.5 * fruitScale, accent);
    let borderAlpha = Math.max(0, Math.min(1, frac * fallMs / 500));
    borderAlpha > 0 && (ctx.globalAlpha = borderAlpha * a, ctx.strokeStyle = "#ffffff", ctx.lineWidth = BORDER_THICKNESS * fruitScale, ctx.beginPath(), ctx.arc(0, 0, boxR - BORDER_THICKNESS * fruitScale / 2, 0, Math.PI * 2), ctx.stroke(), ctx.globalAlpha = a), obj.hyperDash && drawHyperRing(ctx, boxR, HYPER_BORDER_THICKNESS * fruitScale), ctx.restore();
  }
  function drawHyperRing(ctx, boxR, thickness) {
    ctx.save();
    let a = ctx.globalAlpha;
    ctx.globalCompositeOperation = "lighter", ctx.globalAlpha = 0.3 * a, ctx.fillStyle = HYPER_COLOR, ctx.beginPath(), ctx.arc(0, 0, boxR, 0, Math.PI * 2), ctx.fill(), ctx.restore(), ctx.strokeStyle = HYPER_COLOR, ctx.lineWidth = thickness, ctx.beginPath(), ctx.arc(0, 0, boxR - thickness / 2, 0, Math.PI * 2), ctx.stroke();
  }
  function drawDroplet(ctx, cx, cy, obj, accent) {
    let factor = obj.type === "tinyDroplet" ? 0.5 : 1, r = OBJECT_RADIUS / 4 * obj.scale * factor * S3;
    ctx.save();
    let a = ctx.globalAlpha;
    ctx.globalCompositeOperation = "lighter", ctx.globalAlpha = 0.9 * a, ctx.fillStyle = accent, ctx.beginPath(), ctx.arc(cx, cy, r, 0, Math.PI * 2), ctx.fill(), ctx.restore(), obj.hyperDash && obj.type === "droplet" && (ctx.save(), ctx.translate(cx, cy), drawHyperRing(ctx, r, 6 * obj.scale * S3), ctx.restore());
  }
  function drawBanana(ctx, cx, cy, obj, frac) {
    let seed = obj.startTime, color = BANANA_COLORS[Math.floor(randomSingle(seed, 0) * 3) % 3], p = Math.max(0, Math.min(1, 1 - frac)), startScale = 0.6 + 1.6 * randomSingle(seed, 3), scale = startScale + (0.6 - startScale) * p, startAngle = 180 * (randomSingle(seed, 1) * 2 - 1), endAngle = 180 * (randomSingle(seed, 2) * 2 - 1), rot = (startAngle + (endAngle - startAngle) * p) * Math.PI / 180, boxR = OBJECT_RADIUS * obj.scale * scale * S3;
    ctx.save();
    let a = ctx.globalAlpha;
    ctx.translate(cx, cy), ctx.rotate(rot), ctx.globalCompositeOperation = "lighter", ctx.globalAlpha = 0.9 * a, ctx.fillStyle = color, ctx.beginPath(), ctx.arc(0, 0, boxR * 0.55, 0, Math.PI * 2), ctx.fill(), ctx.globalCompositeOperation = "source-over", ctx.globalAlpha = a, ctx.strokeStyle = "#ffffff", ctx.lineWidth = BORDER_THICKNESS * obj.scale * scale * S3, ctx.beginPath(), ctx.arc(0, 0, boxR - BORDER_THICKNESS * obj.scale * scale * S3 / 2, 0, Math.PI * 2), ctx.stroke(), ctx.restore();
  }
  function skinSprite(skin, stem) {
    let hi = skin.images.get(`${stem}@2x.png`);
    if (hi !== void 0) return { bitmap: hi, logW: hi.width / 2, logH: hi.height / 2 };
    let lo = skin.images.get(`${stem}.png`);
    if (lo !== void 0) return { bitmap: lo, logW: lo.width, logH: lo.height };
  }
  var LEGACY_FRUIT_STEMS = ["fruit-pear", "fruit-grapes", "fruit-apple", "fruit-orange"], HYPER_HEX = "#ff0000", BANANA_TINTS = ["#fff000", "#ffc000", "#d6dd1c"];
  function blitPiece(ctx, base, overlay, pxPerOsu, tintHex, hyper) {
    let bw = base.logW * pxPerOsu, bh = base.logH * pxPerOsu, a = ctx.globalAlpha;
    if (hyper) {
      ctx.save(), ctx.globalCompositeOperation = "lighter", ctx.globalAlpha = 0.7 * a;
      let hw = bw * 1.2, hh = bh * 1.2;
      ctx.drawImage(tintSprite2(base.bitmap, HYPER_HEX), -hw / 2, -hh / 2, hw, hh), ctx.restore();
    }
    if (ctx.drawImage(tintSprite2(base.bitmap, tintHex), -bw / 2, -bh / 2, bw, bh), overlay !== void 0) {
      let ow = overlay.logW * pxPerOsu, oh = overlay.logH * pxPerOsu;
      ctx.drawImage(overlay.bitmap, -ow / 2, -oh / 2, ow, oh);
    }
  }
  function drawLegacyFruit(ctx, session, cx, cy, obj) {
    let base = skinSprite(session.skin, LEGACY_FRUIT_STEMS[obj.indexInBeatmap % 4]);
    if (base === void 0) return !1;
    let overlay = skinSprite(session.skin, `${LEGACY_FRUIT_STEMS[obj.indexInBeatmap % 4]}-overlay`), rotation = (randomSingle(obj.startTime, 1) - 0.5) * 40 * Math.PI / 180;
    return ctx.save(), ctx.translate(cx, cy), ctx.rotate(rotation), blitPiece(ctx, base, overlay, obj.scale * S3, comboColorFor(session, obj.indexInBeatmap), obj.hyperDash), ctx.restore(), !0;
  }
  function drawLegacyDroplet(ctx, session, cx, cy, obj, frac, fallMs) {
    let base = skinSprite(session.skin, "fruit-drop");
    if (base === void 0) return !1;
    let overlay = skinSprite(session.skin, "fruit-drop-overlay"), tinyFactor = obj.type === "tinyDroplet" ? 0.5 : 1, startRot = randomSingle(obj.startTime, 1) * 20, preemptProgress = fallMs * (1 - frac) / (fallMs + 2e3), rotation = (startRot + 720 * preemptProgress) * Math.PI / 180;
    return ctx.save(), ctx.translate(cx, cy), ctx.rotate(rotation), blitPiece(
      ctx,
      base,
      overlay,
      obj.scale * S3 * 0.8 * tinyFactor,
      comboColorFor(session, obj.indexInBeatmap),
      obj.hyperDash && obj.type === "droplet"
    ), ctx.restore(), !0;
  }
  function drawLegacyBanana(ctx, session, cx, cy, obj, frac) {
    let base = skinSprite(session.skin, "fruit-bananas");
    if (base === void 0) return !1;
    let overlay = skinSprite(session.skin, "fruit-bananas-overlay"), seed = obj.startTime, tint = BANANA_TINTS[Math.floor(randomSingle(seed, 0) * 3) % 3], p = Math.max(0, Math.min(1, 1 - frac)), startScale = 0.6 + 1.6 * randomSingle(seed, 3), scaleAnim = startScale + (0.6 - startScale) * p, startAngle = 180 * (randomSingle(seed, 1) * 2 - 1), endAngle = 180 * (randomSingle(seed, 2) * 2 - 1), rotation = (startAngle + (endAngle - startAngle) * p) * Math.PI / 180;
    return ctx.save(), ctx.translate(cx, cy), ctx.rotate(rotation), blitPiece(ctx, base, overlay, obj.scale * S3 * scaleAnim, tint, !1), ctx.restore(), !0;
  }
  function catcherVisualWidthOsu(cs) {
    return catchWidthOsu(cs) / ALLOWED_CATCH_RANGE3;
  }
  var CATCHER_RIM_Y = 16, CATCHER_SCALE = 1, CATCHER_TOP_OFFSET = 0;
  function skinVersionAsNumber2(version) {
    let v = version.trim().toLowerCase();
    if (v === "") return 1;
    if (v === "latest") return 1 / 0;
    let n = parseFloat(v);
    return Number.isFinite(n) ? n : 1;
  }
  function isOldStyleCatcher(skin) {
    return skinVersionAsNumber2(skin.config.version) < 2.3 && skinImg4(skin, "fruit-ryuuta") !== void 0;
  }
  var HYPER_TRANSITION_MS = 180, TRAIL_STEP_MS = 16, TRAIL_FADE_MS = 800, AFTERIMAGE_MS = 1200, SPLASH_MS = 400;
  function outQuint(p) {
    let inv = 1 - (p < 0 ? 0 : p > 1 ? 1 : p);
    return 1 - inv * inv * inv * inv * inv;
  }
  function outSine(p) {
    return Math.sin(Math.max(0, Math.min(1, p)) * Math.PI / 2);
  }
  function inSine(p) {
    return 1 - Math.cos(Math.max(0, Math.min(1, p)) * Math.PI / 2);
  }
  function skinImg4(skin, stem) {
    return skin.images.get(`${stem}@2x.png`) ?? skin.images.get(`${stem}.png`);
  }
  var tintCache2 = /* @__PURE__ */ new WeakMap();
  function tintSprite2(bitmap, tintHex) {
    let bucket = tintCache2.get(bitmap);
    bucket === void 0 && (bucket = /* @__PURE__ */ new Map(), tintCache2.set(bitmap, bucket));
    let cached = bucket.get(tintHex);
    if (cached !== void 0) return cached;
    let c = new OffscreenCanvas(bitmap.width, bitmap.height), cx = c.getContext("2d");
    return cx === null ? bitmap : (cx.drawImage(bitmap, 0, 0), cx.globalCompositeOperation = "multiply", cx.fillStyle = tintHex, cx.fillRect(0, 0, c.width, c.height), cx.globalCompositeOperation = "destination-in", cx.drawImage(bitmap, 0, 0), bucket.set(tintHex, c), c);
  }
  function redTinted(bitmap) {
    return tintSprite2(bitmap, "#ff0000");
  }
  var _visualCache = /* @__PURE__ */ new WeakMap();
  function kiaiAt(session, time) {
    let kiai = !1;
    for (let tp of session.beatmap.timingPoints) {
      if (tp.time > time) break;
      kiai = tp.kiai;
    }
    return kiai;
  }
  function visualState(session) {
    let vs = _visualCache.get(session);
    if (vs !== void 0) return vs;
    let sorted = sortedObjects(session), results = session.hitResults, stateChanges = [], caught = [], combo = 0;
    for (let i2 = 0; i2 < sorted.length; i2++) {
      let obj = sorted[i2], caughtHit = (results[i2]?.judgement ?? 0) > 0;
      (obj.type === "fruit" || obj.type === "droplet") && (stateChanges.push({
        time: obj.startTime,
        state: caughtHit ? kiaiAt(session, obj.startTime) ? "kiai" : "idle" : "fail"
      }), combo = caughtHit ? combo + 1 : 0), caughtHit && obj.type !== "tinyDroplet" && caught.push({ time: obj.startTime, x: obj.effectiveX, type: obj.type, scale: obj.scale, indexInBeatmap: obj.indexInBeatmap, combo });
    }
    let hypers = [], prevIdx = -1;
    for (let i2 = 0; i2 < sorted.length; i2++) {
      let obj = sorted[i2];
      if (!(obj.type !== "fruit" && obj.type !== "droplet")) {
        if (prevIdx >= 0) {
          let prev = sorted[prevIdx];
          prev.hyperDash && (results[prevIdx]?.judgement ?? 0) > 0 && hypers.push({ start: prev.startTime, end: obj.startTime });
        }
        prevIdx = i2;
      }
    }
    let groups = [], curSource = -1;
    for (let obj of session.objects)
      if (obj.sourceIndex !== curSource) {
        curSource = obj.sourceIndex;
        let src = session.beatmap.hitObjects[obj.sourceIndex], nc = src !== void 0 && (src.type === "circle" || src.type === "slider") ? src.newCombo : !0;
        groups.push({ newCombo: nc, endTime: obj.startTime });
      } else {
        let g = groups[groups.length - 1];
        obj.startTime > g.endTime && (g.endTime = obj.startTime);
      }
    let clearTimes = [];
    for (let i2 = 0; i2 < groups.length; i2++)
      (i2 === groups.length - 1 || groups[i2 + 1].newCombo) && clearTimes.push(groups[i2].endTime);
    clearTimes.sort((a, b) => a - b);
    let plated = [];
    for (let c of caught) {
      if (c.type !== "fruit") continue;
      let lo = 0, hi = clearTimes.length - 1, ex = 1 / 0;
      for (; lo <= hi; ) {
        let mid = lo + hi >> 1;
        clearTimes[mid] >= c.time ? (ex = clearTimes[mid], hi = mid - 1) : lo = mid + 1;
      }
      plated.push({ ...c, explodeAt: ex });
    }
    return vs = { stateChanges, hypers, caught, clearTimes, plated }, _visualCache.set(session, vs), vs;
  }
  function catcherStateAt(vs, t) {
    let a = vs.stateChanges, lo = 0, hi = a.length - 1, res = -1;
    for (; lo <= hi; ) {
      let mid = lo + hi >> 1;
      a[mid].time <= t ? (res = mid, lo = mid + 1) : hi = mid - 1;
    }
    return res < 0 ? "idle" : a[res].state;
  }
  function hyperFactorAt(vs, t) {
    let a = vs.hypers, lo = 0, hi = a.length - 1, idx = -1;
    for (; lo <= hi; ) {
      let mid = lo + hi >> 1;
      a[mid].start <= t ? (idx = mid, lo = mid + 1) : hi = mid - 1;
    }
    let f = 0;
    for (let i2 = idx; i2 >= 0; i2--) {
      let h = a[i2];
      if (h.end + HYPER_TRANSITION_MS < t) break;
      t <= h.end ? f = Math.max(f, outQuint((t - h.start) / HYPER_TRANSITION_MS)) : f = Math.max(f, 1 - outQuint((t - h.end) / HYPER_TRANSITION_MS));
    }
    return f;
  }
  function facingAt(path, t) {
    let now = sampleCatcherX(path, t);
    for (let w of [24, 60, 140, 320]) {
      let dx = now - sampleCatcherX(path, t - w);
      if (dx > 2) return 1;
      if (dx < -2) return -1;
    }
    return 1;
  }
  function dashAt(path, t) {
    let n = path.length;
    if (n === 0) return !1;
    if (t <= path[0].time) return path[0].dash;
    if (t >= path[n - 1].time) return path[n - 1].dash;
    let lo = 0, hi = n - 1;
    for (; hi - lo > 1; ) {
      let mid = lo + hi >> 1;
      path[mid].time <= t ? lo = mid : hi = mid;
    }
    return path[lo].dash;
  }
  function blitCatcher(ctx, bitmap, centreX, topY, widthScreen, facing, opts = {}) {
    let dw = widthScreen, dh = widthScreen * (bitmap.height / bitmap.width);
    ctx.save(), opts.additive && (ctx.globalCompositeOperation = "lighter"), opts.alpha !== void 0 && (ctx.globalAlpha = opts.alpha), ctx.translate(centreX, topY), ctx.scale(facing, 1);
    let src = opts.tintFull ? redTinted(bitmap) : bitmap;
    ctx.drawImage(src, -dw / 2, 0, dw, dh), opts.extraTint !== void 0 && opts.extraTint > 0.02 && !opts.tintFull && (ctx.globalAlpha = (opts.alpha ?? 1) * opts.extraTint, ctx.drawImage(redTinted(bitmap), -dw / 2, 0, dw, dh)), ctx.restore();
  }
  function drawDashTrail(ctx, session, vs, idle, timeMs, topY, widthScreen) {
    let path = session.catcherPath;
    if (path.length === 0) return;
    let firstT = path[0].time, newest = Math.floor(timeMs / TRAIL_STEP_MS) * TRAIL_STEP_MS;
    for (let gt = newest; gt > timeMs - TRAIL_FADE_MS && !(gt < firstT); gt -= TRAIL_STEP_MS) {
      let hyper = hyperFactorAt(vs, gt) > 0.5;
      if (!hyper && !dashAt(path, gt)) continue;
      let age = timeMs - gt, alpha = 0.4 * (1 - outQuint(age / TRAIL_FADE_MS));
      alpha <= 0.01 || blitCatcher(
        ctx,
        idle,
        screenX(sampleCatcherX(path, gt)),
        topY,
        widthScreen,
        facingAt(path, gt),
        { alpha, additive: !0, tintFull: hyper }
      );
    }
  }
  function drawHyperAfterimages(ctx, session, vs, idle, timeMs, topY, widthScreen) {
    let path = session.catcherPath;
    for (let h of vs.hypers) {
      if (h.start > timeMs) break;
      let p = (timeMs - h.start) / AFTERIMAGE_MS;
      if (p < 0 || p > 1) continue;
      let e = outQuint(p), scale = 0.95 + (1.2 - 0.95) * e, w = widthScreen * scale, y = topY - 10 * S3 * e;
      blitCatcher(
        ctx,
        idle,
        screenX(sampleCatcherX(path, h.start)),
        y,
        w,
        facingAt(path, h.start),
        { alpha: 1 - p, additive: !0, tintFull: !0 }
      );
    }
  }
  var EXPLOSION_STREAK_MS = 300, EXPLOSION_GLOW_MS = 700;
  function blitExplosion(ctx, sprite, px, colourHex, xScale, yScale, alpha, unit) {
    if (alpha <= 0.01) return;
    let len = sprite.logW * xScale * unit, wid = sprite.logH * yScale * unit;
    ctx.save(), ctx.globalCompositeOperation = "lighter", ctx.globalAlpha = alpha, ctx.translate(px, CATCH_LINE_Y), ctx.rotate(-Math.PI / 2), ctx.drawImage(tintSprite2(sprite.bitmap, colourHex), 0, -wid / 2, len, wid), ctx.restore();
  }
  function drawHitExplosions3(ctx, session, vs, timeMs, catcherX) {
    let streak = skinSprite(session.skin, "scoreboard-explosion-2"), glow = skinSprite(session.skin, "scoreboard-explosion-1");
    if (streak === void 0 || glow === void 0) {
      drawCatchSplashes(ctx, session, vs, timeMs);
      return;
    }
    let path = session.catcherPath, halfCatchOsu = catchWidthOsu(session.modDiff.cs) / 2, unit = calculateScaleFromCircleSize(session.modDiff.cs) * S3, start = firstCaughtAtOrAfter(vs.caught, timeMs - EXPLOSION_GLOW_MS);
    for (let i2 = start; i2 < vs.caught.length; i2++) {
      let c = vs.caught[i2];
      if (c.time > timeMs) break;
      let age = timeMs - c.time, landOffset = Math.max(-halfCatchOsu, Math.min(halfCatchOsu, c.x - sampleCatcherX(path, c.time))), px = screenX(catcherX + landOffset), colour = c.type === "banana" ? "#fff000" : comboColorFor(session, c.indexInBeatmap), comboScale2 = Math.max(0.35, Math.min(1.125, c.combo / 200)), gt = outQuint(Math.min(1, age / 500));
      if (blitExplosion(ctx, glow, px, colour, 0.9, 1 + 0.3 * gt, 1 - age / EXPLOSION_GLOW_MS, unit), c.type !== "droplet" && age <= EXPLOSION_STREAK_MS) {
        let st = outQuint(Math.min(1, age / 160));
        blitExplosion(
          ctx,
          streak,
          px,
          colour,
          1 + (16 * comboScale2 - 1) * st,
          0.9 + 0.2 * st,
          1 - age / EXPLOSION_STREAK_MS,
          unit
        );
      }
    }
  }
  function firstCaughtAtOrAfter(caught, t) {
    let lo = 0, hi = caught.length - 1, res = caught.length;
    for (; lo <= hi; ) {
      let mid = lo + hi >> 1;
      caught[mid].time >= t ? (res = mid, hi = mid - 1) : lo = mid + 1;
    }
    return res;
  }
  function drawCatchSplashes(ctx, session, vs, timeMs) {
    let start = firstCaughtAtOrAfter(vs.caught, timeMs - SPLASH_MS);
    for (let i2 = start; i2 < vs.caught.length; i2++) {
      let c = vs.caught[i2];
      if (c.time > timeMs) break;
      let p = (timeMs - c.time) / SPLASH_MS;
      if (p < 0 || p > 1) continue;
      let baseR = (c.type === "droplet" ? OBJECT_RADIUS / 4 : OBJECT_RADIUS) * c.scale * S3, e = outQuint(p), alpha = (1 - p) * 0.6, w = baseR * (1 + 4 * e), h = baseR * 0.7, cx = screenX(c.x), colour = c.type === "banana" ? "#fff000" : comboColorFor(session, c.indexInBeatmap);
      ctx.save(), ctx.globalCompositeOperation = "lighter", ctx.globalAlpha = alpha;
      let g = ctx.createRadialGradient(cx, CATCH_LINE_Y, 0, cx, CATCH_LINE_Y, w);
      g.addColorStop(0, "#ffffff"), g.addColorStop(0.4, colour), g.addColorStop(1, "rgba(0,0,0,0)"), ctx.fillStyle = g, ctx.save(), ctx.translate(cx, CATCH_LINE_Y), ctx.scale(1, h / w), ctx.beginPath(), ctx.arc(0, 0, w, 0, Math.PI * 2), ctx.fill(), ctx.restore(), ctx.restore();
    }
  }
  var PLATE_EXPLODE_MS = 750, PLATE_MAX = 8, PLATE_Y_OFFSET = 5;
  function drawCaughtPlate(ctx, session, vs, timeMs, catcherX) {
    let path = session.catcherPath, halfCatchOsu = catchWidthOsu(session.modDiff.cs) / 2, plated = vs.plated, i2 = -1;
    {
      let lo = 0, hi = plated.length - 1;
      for (; lo <= hi; ) {
        let m = lo + hi >> 1;
        plated[m].time <= timeMs ? (i2 = m, lo = m + 1) : hi = m - 1;
      }
    }
    let restDrawn = 0, batchDrawn = /* @__PURE__ */ new Map();
    for (; i2 >= 0; i2--) {
      let f = plated[i2];
      if (f.explodeAt + PLATE_EXPLODE_MS <= timeMs) break;
      let landOffset = Math.max(-halfCatchOsu, Math.min(halfCatchOsu, f.x - sampleCatcherX(path, f.time))), accent = comboColorFor(session, f.indexInBeatmap);
      if (f.explodeAt > timeMs) {
        if (restDrawn >= PLATE_MAX) continue;
        restDrawn++;
        let jx = (randomSingle(f.time, 7) - 0.5) * halfCatchOsu * 0.5, jy = randomSingle(f.time, 8) * 8 * S3;
        drawPlateFruit(ctx, session, screenX(catcherX + landOffset + jx), CATCH_LINE_Y - PLATE_Y_OFFSET * S3 - jy, f, accent);
      } else {
        let cnt = batchDrawn.get(f.explodeAt) ?? 0;
        if (cnt >= PLATE_MAX) continue;
        batchDrawn.set(f.explodeAt, cnt + 1);
        let age = timeMs - f.explodeAt, xProg = Math.min(1, age / 1e3), px = screenX(sampleCatcherX(path, f.explodeAt) + landOffset * (1 + 6 * xProg)), yOsu = age < 250 ? -50 * outSine(age / 250) : -50 + 100 * inSine((age - 250) / 500);
        ctx.save(), ctx.globalAlpha = Math.max(0, 1 - age / PLATE_EXPLODE_MS), drawPlateFruit(ctx, session, px, CATCH_LINE_Y - PLATE_Y_OFFSET * S3 + yOsu * S3, f, accent), ctx.restore();
      }
    }
  }
  function drawPlateFruit(ctx, session, cx, cy, c, accent) {
    let base = skinSprite(session.skin, LEGACY_FRUIT_STEMS[c.indexInBeatmap % 4]);
    if (base !== void 0) {
      let overlay = skinSprite(session.skin, `${LEGACY_FRUIT_STEMS[c.indexInBeatmap % 4]}-overlay`);
      ctx.save(), ctx.translate(cx, cy), blitPiece(ctx, base, overlay, c.scale * S3 * 0.5, accent, !1), ctx.restore();
      return;
    }
    let fruitScale = c.scale * S3 * 0.5, boxR = OBJECT_RADIUS * fruitScale, layout = PULP_LAYOUTS[c.indexInBeatmap % 4];
    ctx.save(), ctx.translate(cx, cy);
    let largeR = layout.largeSize * 0.5 * fruitScale;
    for (let ang of layout.largeAngles) {
      let [ox, oy] = pulpOffset(ang, layout.largeDist);
      drawPulp(ctx, ox * boxR * 2, oy * boxR * 2, largeR, accent);
    }
    drawPulp(ctx, layout.topSmall[0] * boxR * 2, layout.topSmall[1] * boxR * 2, SMALL_PULP * 0.5 * fruitScale, accent), ctx.restore();
  }
  var _sortedCache = /* @__PURE__ */ new WeakMap();
  function sortedObjects(session) {
    let s = _sortedCache.get(session);
    return s === void 0 && (s = [...session.objects].sort((a, b) => a.startTime - b.startTime), _sortedCache.set(session, s)), s;
  }
  function lastIndexAtOrBefore(objs, t) {
    let lo = 0, hi = objs.length - 1, res = -1;
    for (; lo <= hi; ) {
      let mid = lo + hi >> 1;
      objs[mid].startTime <= t ? (res = mid, lo = mid + 1) : hi = mid - 1;
    }
    return res;
  }
  function firstIndexAtOrAfter(objs, t) {
    let lo = 0, hi = objs.length - 1, res = objs.length;
    for (; lo <= hi; ) {
      let mid = lo + hi >> 1;
      objs[mid].startTime >= t ? (res = mid, hi = mid - 1) : lo = mid + 1;
    }
    return res;
  }
  var _flCache3 = /* @__PURE__ */ new WeakMap();
  function catchFlashlight(session) {
    let fl2 = _flCache3.get(session);
    return fl2 === void 0 && (fl2 = new CatchFlashlight(session.beatmap, session.comboFrames, S3), _flCache3.set(session, fl2)), fl2;
  }
  function drawCatcherAndFeedback(ctx, session, timeMs) {
    let cs = session.modDiff.cs, path = session.catcherPath, vs = visualState(session), catcherX = sampleCatcherX(path, timeMs), widthScreen = catcherVisualWidthOsu(cs) * S3 * CATCHER_SCALE, old = isOldStyleCatcher(session.skin), stem = old ? "fruit-ryuuta" : "fruit-catcher-idle", dims = skinSprite(session.skin, stem), idle = skinImg4(session.skin, stem), state = catcherStateAt(vs, timeMs), body = old ? idle : skinImg4(session.skin, `fruit-catcher-${state}`) ?? idle;
    if (body === void 0 || idle === void 0 || dims === void 0) return;
    let dh = widthScreen * (dims.logH / dims.logW), topY = CATCH_LINE_Y - dh * (CATCHER_RIM_Y / dims.logH) + CATCHER_TOP_OFFSET;
    drawDashTrail(ctx, session, vs, idle, timeMs, topY, widthScreen), drawHyperAfterimages(ctx, session, vs, idle, timeMs, topY, widthScreen), blitCatcher(
      ctx,
      body,
      screenX(catcherX),
      topY,
      widthScreen,
      facingAt(path, timeMs),
      { extraTint: hyperFactorAt(vs, timeMs) }
    ), drawCaughtPlate(ctx, session, vs, timeMs, catcherX), drawHitExplosions3(ctx, session, vs, timeMs, catcherX);
  }
  function drawCatchPlayfield(ctx, session, timeMs, options) {
    let { modDiff } = session, visualSpeed = Number.isFinite(options.scrollSpeed) ? Math.max(0.25, Math.min(4, options.scrollSpeed)) : 1, fallMs = fallTimeMs(modDiff.ar) / visualSpeed;
    drawSnapGuides(
      ctx,
      session.beatmap,
      timeMs,
      timeMs + fallMs,
      options.editorSnapDivisor ?? 0,
      (time) => screenYFromFrac((time - timeMs) / fallMs),
      !1,
      OFFSET_X2,
      OFFSET_X2 + SCREEN_PLAYFIELD_W,
      options.editorWaveform
    );
    let objs = sortedObjects(session), lo = firstIndexAtOrAfter(objs, timeMs), hi = lastIndexAtOrBefore(objs, timeMs + fallMs);
    for (let i2 = hi; i2 >= lo; i2--) {
      let obj = objs[i2], frac = (obj.startTime - timeMs) / fallMs;
      if (frac < 0 || frac > 1) continue;
      let hd = options.modHidden ? hdFadeAlpha(frac) : 1;
      if (hd <= 0) {
        isEditorSelected(ctx, obj.sourceIndex) && hoverCircle(
          ctx,
          screenX(obj.effectiveX),
          screenYFromFrac(frac),
          OBJECT_RADIUS * obj.scale * S3 * (obj.type === "fruit" ? 1 : 0.52),
          obj.sourceIndex
        );
        continue;
      }
      ctx.globalAlpha = hd;
      let cy = screenYFromFrac(frac), cx = screenX(obj.effectiveX);
      obj.type === "banana" ? drawLegacyBanana(ctx, session, cx, cy, obj, frac) || drawBanana(ctx, cx, cy, obj, frac) : obj.type === "fruit" ? drawLegacyFruit(ctx, session, cx, cy, obj) || drawFruit(ctx, cx, cy, obj, comboColorFor(session, obj.indexInBeatmap), frac, fallMs) : drawLegacyDroplet(ctx, session, cx, cy, obj, frac, fallMs) || drawDroplet(ctx, cx, cy, obj, comboColorFor(session, obj.indexInBeatmap)), ctx.globalAlpha = 1, hoverCircle(ctx, cx, cy, OBJECT_RADIUS * obj.scale * S3 * (obj.type === "fruit" ? 1 : 0.52), obj.sourceIndex);
    }
    if (drawCatcherAndFeedback(ctx, session, timeMs), options.modFlashlight) {
      let catcherX = sampleCatcherX(session.catcherPath, timeMs);
      catchFlashlight(session).draw(ctx, timeMs, screenX(catcherX), CATCH_LINE_Y);
    }
    if (options.showJudgement) {
      let comboX = sampleCatcherX(session.catcherPath, timeMs);
      drawManiaCombo(ctx, session.comboFrames, timeMs, screenX(comboX), CATCH_LINE_Y - COMBO_CENTRE_ABOVE_LINE_OSU * S3, session.skin);
    }
  }

  // replayviewer-reference/src/rulesets/catch/scoreProcessor.ts
  function computeCatchAccTimeline(results) {
    let sorted = [...results].sort((a, b) => a.time - b.time), frames = [], caught = 0, judged = 0;
    for (let r of sorted)
      r.catchType !== "banana" && (judged++, r.judgement > 0 && caught++, frames.push({ time: r.time, acc: judged > 0 ? caught / judged : 1 }));
    return frames;
  }
  function catchGrade(accuracy, mods) {
    let g;
    if (accuracy >= 1 ? g = "SS" : accuracy >= 0.98 ? g = "S" : accuracy >= 0.94 ? g = "A" : accuracy >= 0.9 ? g = "B" : accuracy >= 0.85 ? g = "C" : g = "D", (mods & 1032) !== 0) {
      if (g === "S") return "SH";
      if (g === "SS") return "SSH";
    }
    return g;
  }
  function catchV1ModMultiplier(mods) {
    let m = 1;
    return mods & 1 && (m *= 0.5), mods & 2 && (m *= 0.5), mods & 256 && (m *= 0.3), mods & 8 && (m *= 1.06), mods & 16 && (m *= 1.12), mods & 64 && (m *= 1.06), mods & 1024 && (m *= 1.12), mods & 128 && (m *= 0), m;
  }
  function computeCatchScoreV1Timeline(beatmap, results, modDiff) {
    let modMult = catchV1ModMultiplier(modDiff.mods), diffMult = computeDifficultyMultiplier(beatmap), sorted = [...results].sort((a, b) => a.time - b.time), accuracyScore = 0, comboScore = 0, bonusScore = 0, combo = 0, maxCombo = 0, caught = 0, judged = 0, frames = [];
    for (let r of sorted) {
      let hit = r.judgement > 0;
      r.catchType === "banana" ? hit && (bonusScore += 1100) : (judged++, hit && caught++, r.catchType === "tinyDroplet" ? hit && (accuracyScore += 10) : hit ? (combo++, combo > maxCombo && (maxCombo = combo), r.catchType === "fruit" ? (accuracyScore += 300, comboScore += Math.trunc(Math.max(0, combo - 1) * 12 * diffMult)) : accuracyScore += 100) : combo = 0);
      let acc = judged > 0 ? caught / judged : 1, score = accuracyScore + bonusScore + Math.round(comboScore * modMult);
      frames.push({ time: r.time, score, combo, maxCombo, grade: catchGrade(acc, modDiff.mods) });
    }
    return frames;
  }
  var COMBO_BASE2 = 4, LOG4_200 = Math.log(200) / Math.log(COMBO_BASE2);
  function comboFactor(combo) {
    if (combo <= 0) return 0.5;
    let l = Math.log(combo) / Math.log(COMBO_BASE2);
    return Math.min(LOG4_200, Math.max(0.5, l));
  }
  function hasDefaultConfig2(mod) {
    return mod.settings === void 0 || Object.keys(mod.settings).length === 0;
  }
  function rateAdjustMultiplier(speed) {
    let offset = Math.trunc(speed * 10) / 10 - 1;
    return speed >= 1 ? 1 + offset / 5 : 0.6 + offset;
  }
  function catchV2ModMultiplier(lazerMods) {
    let m = 1;
    for (let mod of lazerMods)
      switch (mod.acronym) {
        case "NF":
          m *= 0.5;
          break;
        case "EZ":
          m *= 0.5;
          break;
        case "HR":
          m *= hasDefaultConfig2(mod) ? 1.12 : 1;
          break;
        case "HD":
          m *= hasDefaultConfig2(mod) ? 1.06 : 1;
          break;
        case "FL":
          m *= hasDefaultConfig2(mod) ? 1.12 : 1;
          break;
        case "CL":
          m *= 0.96;
          break;
        case "RX":
          m *= 0.1;
          break;
        case "DT":
        case "NC": {
          let sc = mod.settings?.speed_change;
          m *= rateAdjustMultiplier(typeof sc == "number" ? sc : 1.5);
          break;
        }
        case "HT":
        case "DC": {
          let sc = mod.settings?.speed_change;
          m *= rateAdjustMultiplier(typeof sc == "number" ? sc : 0.75);
          break;
        }
      }
    return m;
  }
  function computeCatchScoreV2Timeline(objects2, results, replay, modDiff) {
    let modMult = replay.scoreInfo ? catchV2ModMultiplier(replay.scoreInfo.mods) : catchV1ModMultiplier(modDiff.mods), nFruit = 0, nTiny = 0;
    for (let o of objects2)
      o.type === "fruit" ? nFruit++ : o.type === "tinyDroplet" && nTiny++;
    let fruitTinyScale = nTiny + nFruit > 0 ? nTiny / (nTiny + nFruit) : 0, comboPortionWeight = 1e6 - 4e5 * fruitTinyScale, dropletsPortionWeight = 4e5 * fruitTinyScale, maxComboPortion = 0, simCombo = 0;
    for (let o of [...objects2].sort((a, b) => a.startTime - b.startTime))
      o.type === "fruit" ? (simCombo++, maxComboPortion += 300 * comboFactor(simCombo)) : o.type === "droplet" && (simCombo++, maxComboPortion += 100 * comboFactor(simCombo));
    let sorted = [...results].sort((a, b) => a.time - b.time), comboPortion = 0, combo = 0, maxCombo = 0, nTinyCaught = 0, nBananaCaught = 0, caught = 0, judged = 0, frames = [];
    for (let r of sorted) {
      let hit = r.judgement > 0;
      r.catchType === "banana" ? hit && nBananaCaught++ : (judged++, hit && caught++, r.catchType === "tinyDroplet" ? hit && nTinyCaught++ : hit ? (combo++, combo > maxCombo && (maxCombo = combo), comboPortion += (r.catchType === "fruit" ? 300 : 100) * comboFactor(combo)) : combo = 0);
      let comboProgress = maxComboPortion > 0 ? comboPortion / maxComboPortion : 0, dropletsHit = nTiny > 0 ? nTinyCaught / nTiny : 0, bonusPortion = 200 * nBananaCaught, inner = comboPortionWeight * comboProgress + dropletsPortionWeight * dropletsHit + bonusPortion, score = Math.round(Math.round(inner) * modMult), acc = judged > 0 ? caught / judged : 1;
      frames.push({ time: r.time, score, combo, maxCombo, grade: catchGrade(acc, modDiff.mods) });
    }
    return frames;
  }
  function computeCatchScoreTimeline(objects2, results, beatmap, replay, modDiff) {
    return modDiff.isLazer || (modDiff.mods & 1 << 29) !== 0 ? computeCatchScoreV2Timeline(objects2, results, replay, modDiff) : computeCatchScoreV1Timeline(beatmap, results, modDiff);
  }
  function logCatchScoreCheck(results, scoreFrames, accFrames, replay, modDiff) {
    let tally = {
      fruit: { caught: 0, total: 0 },
      droplet: { caught: 0, total: 0 },
      tinyDroplet: { caught: 0, total: 0 },
      banana: { caught: 0, total: 0 }
    };
    for (let r of results)
      r.catchType !== void 0 && (tally[r.catchType].total++, r.judgement > 0 && tally[r.catchType].caught++);
    let lastScore = scoreFrames[scoreFrames.length - 1], lastAcc = accFrames[accFrames.length - 1], ourScore = lastScore?.score ?? 0, ourMaxCombo = lastScore?.maxCombo ?? 0, ourGrade = lastScore?.grade ?? "D", ourAcc = lastAcc?.acc ?? 1, hdrScore = replay.score, hdrMaxCombo = replay.maxCombo, scorePct = hdrScore > 0 ? (ourScore - hdrScore) / hdrScore * 100 : 0, hdrCaught = replay.count300 + replay.count100 + replay.count50, hdrTotal = hdrCaught + replay.countMiss + replay.countKatu + replay.countGeki, hdrAcc = hdrTotal > 0 ? hdrCaught / hdrTotal : 1;
    console.groupCollapsed(
      `[catch score] ours ${ourScore.toLocaleString()} vs .osr ${hdrScore.toLocaleString()} (${scorePct >= 0 ? "+" : ""}${scorePct.toFixed(2)}%)  ${modDiff.isLazer ? "V2/lazer" : "V1/stable"}`
    ), console.table({
      score: { ours: ourScore, osr: hdrScore, delta: ourScore - hdrScore },
      maxCombo: { ours: ourMaxCombo, osr: hdrMaxCombo, delta: ourMaxCombo - hdrMaxCombo },
      "accuracy %": { ours: +(ourAcc * 100).toFixed(2), osr: +(hdrAcc * 100).toFixed(2), delta: +((ourAcc - hdrAcc) * 100).toFixed(2) }
    }), console.table(tally), console.log(
      `grade ours=${ourGrade}   .osr counts: 300=${replay.count300} 100=${replay.count100} 50=${replay.count50} katu=${replay.countKatu} geki=${replay.countGeki} miss=${replay.countMiss}`
    ), console.groupEnd();
  }

  // replayviewer-reference/src/rulesets/catch/index.ts
  var catchRuleset = {
    build(beatmap, replay, modDiff, skin, _qualityTotal) {
      console.assert(
        beatmap.mode === 2 || beatmap.mode === 0,
        `catchRuleset received unsupported beatmap.mode=${beatmap.mode}`
      );
      let objects2 = convertBeatmapToCatch(beatmap, modDiff);
      applyPositionOffsets(objects2, beatmap, modDiff);
      let catcherPath = catchFrames(replay), hitResults = computeCatchHitResults(objects2, catcherPath, modDiff.cs), accFrames = computeCatchAccTimeline(hitResults), comboFrames = computeComboTimeline(hitResults), scoreFrames = computeCatchScoreTimeline(objects2, hitResults, beatmap, replay, modDiff);
      return logCatchScoreCheck(hitResults, scoreFrames, accFrames, replay, modDiff), logCatchMissReport(objects2, catcherPath, modDiff.cs), {
        beatmap,
        replay,
        modDiff,
        skin,
        objects: objects2,
        catcherPath,
        hitResults,
        accFrames,
        comboFrames,
        scoreFrames,
        urTimeline: { hits: [], zones: [] }
      };
    },
    draw(ctx, s, timeMs, options) {
      drawCatchPlayfield(ctx, s, timeMs, options);
    },
    // Key overlay (Left/Right/Dash): HUD in osu!, so above the storyboard's Overlay layer.
    drawAboveStoryboard(ctx, s, timeMs, options) {
      options.showKeyOverlay && drawCatchKeyOverlay(ctx, s.catcherPath, timeMs, s.skin);
    },
    hitResults: (s) => s.hitResults,
    scoreFrames: (s) => s.scoreFrames,
    accFrames: (s) => s.accFrames,
    comboFrames: (s) => s.comboFrames,
    urTimeline: (s) => s.urTimeline
  };

  // replayviewer-reference/src/storyboard/triggers.ts
  var NO_TRIGGER_EVENTS = { hitSamples: [], passing: [] }, HITSOUND_RE = /^HitSound(All|Normal|Soft|Drum)?(All|Normal|Soft|Drum)?(Whistle|Clap|Finish)?(\d+)?$/i, BANK_OF = { normal: 1, soft: 2, drum: 3 };
  function parseHitSoundTrigger(name) {
    let m = HITSOUND_RE.exec(name);
    if (m === null) return null;
    let bank1 = m[1] ?? null, bank2 = m[2] ?? null, addition = m[3] ?? null, suffix = m[4] ?? null, bank1IsAddition = bank1 !== null && bank2 === null && addition !== null, bankOf = (b) => b === null ? null : BANK_OF[b.toLowerCase()] ?? null;
    return {
      normalBank: bankOf(bank1IsAddition ? bank2 : bank1),
      additionBank: bankOf(bank1IsAddition ? bank1 : bank2),
      additionName: addition === null ? null : addition.toLowerCase(),
      suffix
    };
  }
  function sampleSuffix(index) {
    return index >= 2 ? String(index) : null;
  }
  function hitSoundTriggerMatches(def, samples) {
    let foundAddition = def.additionName === null, additionBankOk = def.additionBank === null;
    for (let s of samples) {
      if (s.name === "normal") {
        if (def.normalBank !== null && s.bank !== def.normalBank) return !1;
      } else
        def.additionName !== null && s.name === def.additionName && (foundAddition = !0), def.additionBank !== null && s.bank === def.additionBank && (additionBankOk = !0);
      if (def.suffix !== null && def.suffix !== sampleSuffix(s.index)) return !1;
    }
    return foundAddition && additionBankOk;
  }
  function triggerFirings(group, events) {
    let out = [], active = (t) => group.triggerStartTime <= t && t <= group.triggerEndTime, name = group.triggerName;
    if (name === "Passing" || name === "Failing") {
      let target = name === "Passing";
      for (let p of events.passing) p.passing === target && active(p.timeMs) && out.push(p.timeMs);
    } else if (/^HitSound/i.test(name)) {
      let def = parseHitSoundTrigger(name);
      if (def === null) return out;
      for (let e of events.hitSamples) active(e.timeMs) && hitSoundTriggerMatches(def, e.samples) && out.push(e.timeMs);
    }
    return out.sort((a, b) => a - b), out;
  }
  function hitSampleEventsFromSchedule(sounds) {
    let out = [], cur = null;
    for (let s of sounds)
      s.type === "combobreak" || s.type === "spinnerbonus" || s.type === "storyboard" || ((cur === null || cur.timeMs !== s.beatmapMs) && (cur = { timeMs: s.beatmapMs, samples: [] }, out.push(cur)), !(s.type === "normal" && s.customFile !== "") && cur.samples.push({ name: s.type, bank: s.sampleSet, index: s.sampleIndex }));
    return out;
  }

  // replayviewer-reference/src/storyboard/StoryboardCompiler.ts
  function expandLoop(cmds, loop) {
    let period = loop.endTime - loop.startTime, iterations = period > 0 ? loop.totalIterations : 1, out = [];
    for (let k = 0; k < iterations; k++) {
      let shift = k * period;
      for (let c of cmds) out.push({ ...c, startTime: c.startTime + shift, endTime: c.endTime + shift });
    }
    return out;
  }
  function buildTrack(lists, loops, fired) {
    let entries = [];
    lists.forEach((list, group) => list.forEach((cmd, index) => entries.push({ cmd, loop: group === 0 ? null : loops[group - 1], group, index }))), entries.sort((a, b) => a.cmd.startTime - b.cmd.startTime || a.group - b.group || a.index - b.index);
    let expanded = [];
    entries.forEach((e, id) => {
      let cmds2 = e.loop === null ? [e.cmd] : expandLoop([e.cmd], e.loop);
      for (let cmd of cmds2) expanded.push({ cmd, id });
    });
    let firingsById = [];
    fired.forEach((f, group) => {
      for (let at of f.firings) f.cmds.forEach((c, index) => firingsById.push({ at, group, index, cmd: { ...c, startTime: c.startTime + at, endTime: c.endTime + at } }));
    }), firingsById.sort((a, b) => a.at - b.at || a.group - b.group || a.index - b.index), firingsById.forEach((f, i2) => expanded.push({ cmd: f.cmd, id: entries.length + i2 })), expanded.sort((a, b) => a.cmd.startTime - b.cmd.startTime || a.id - b.id);
    let cmds = expanded.map((e) => e.cmd), starts = new Float64Array(cmds.length);
    for (let i2 = 0; i2 < cmds.length; i2++) starts[i2] = cmds[i2].startTime;
    return { starts, cmds, last: -1 };
  }
  function resolveTriggers(triggers, events) {
    let out = [];
    for (let group of triggers) {
      if (!group.hasCommands) continue;
      let firings = triggerFirings(group, events);
      firings.length > 0 && out.push({ group, firings });
    }
    return out;
  }
  function compileSprite(s, order, events) {
    let fired = resolveTriggers(s.triggers, events);
    if (!s.isDrawable && fired.length === 0) return null;
    let startTime = s.startTime, endTimeForDisplay = s.endTimeForDisplay, earliestTransformTime = s.earliestTransformTime;
    for (let { group, firings } of fired) {
      let first = firings[0], last = firings[firings.length - 1];
      startTime = Math.min(startTime, first + group.startTime), earliestTransformTime = Math.min(earliestTransformTime, first + group.startTime), endTimeForDisplay = Math.max(endTimeForDisplay, last + group.endTime);
    }
    let groups = [s.commands, ...s.loops], track = (pick) => buildTrack(groups.map(pick), s.loops, fired.map((f) => ({ cmds: pick(f.group), firings: f.firings }))), base = {
      kind: s.kind,
      path: s.path,
      origin: s.origin,
      initialX: s.initialX,
      initialY: s.initialY,
      startTime,
      endTimeForDisplay,
      earliestTransformTime,
      order,
      x: track((g) => g.x),
      y: track((g) => g.y),
      scale: track((g) => g.scale),
      vectorScale: track((g) => g.vectorScale),
      rotation: track((g) => g.rotation),
      colour: track((g) => g.colour),
      alpha: track((g) => g.alpha),
      blending: track((g) => g.blending),
      flipH: track((g) => g.flipH),
      flipV: track((g) => g.flipV)
    };
    return s.kind === "animation" ? { ...base, kind: "animation", frameCount: s.frameCount, frameDelay: s.frameDelay, loopType: s.loopType } : base;
  }
  function compileVideo(v) {
    let groups = [v.commands, ...v.loops], has = (g) => g.x.length + g.y.length + g.scale.length + g.vectorScale.length + g.rotation.length + g.colour.length + g.blending.length + g.flipH.length + g.flipV.length > 0;
    return {
      path: v.path,
      offsetMs: v.offsetMs,
      alpha: buildTrack(groups.map((g) => g.alpha), v.loops, []),
      hasUnsupportedCommands: groups.some(has) || v.triggers.some((t) => t.hasCommands)
    };
  }
  function compileLayer(name, depth, visibleWhenPassing, visibleWhenFailing, sprites) {
    let byStart = sprites.map((_, i2) => i2).sort((a, b) => sprites[a].startTime - sprites[b].startTime || a - b), starts = new Float64Array(byStart.length), maxEndPrefix = new Float64Array(byStart.length), maxEnd = -1 / 0;
    byStart.forEach((si, i2) => {
      starts[i2] = sprites[si].startTime, maxEnd = Math.max(maxEnd, sprites[si].endTimeForDisplay), maxEndPrefix[i2] = maxEnd;
    });
    let out = [];
    return {
      name,
      depth,
      visibleWhenPassing,
      visibleWhenFailing,
      sprites,
      activeAt(t) {
        let lo = 0, hi = starts.length - 1, last = -1;
        for (; lo <= hi; ) {
          let mid = lo + hi >> 1;
          starts[mid] <= t ? (last = mid, lo = mid + 1) : hi = mid - 1;
        }
        out.length = 0;
        for (let i2 = last; i2 >= 0 && maxEndPrefix[i2] > t; i2--) {
          let s = sprites[byStart[i2]];
          s.endTimeForDisplay > t && out.push(s);
        }
        return out.sort((a, b) => a.order - b.order), out;
      }
    };
  }
  function hasTriggerCommands(data) {
    for (let layer of data.layers)
      for (let el of layer.elements)
        if ((el.kind === "sprite" || el.kind === "animation") && el.triggers.some((t) => t.hasCommands)) return !0;
    return !1;
  }
  function playableStoryboardSamples(data) {
    let out = [];
    for (let layer of data.layers)
      if (layer.visibleWhenPassing)
        for (let el of layer.elements) el.kind === "sample" && out.push(el);
    return out.sort((a, b) => a.timeMs - b.timeMs);
  }
  function compileStoryboard(data, triggerEvents = NO_TRIGGER_EVENTS) {
    let layers = [], videos = [], mustAlwaysBePresent = !1;
    for (let layer of data.layers) {
      if (layer.name === "Video") {
        for (let el of layer.elements) el.kind === "video" && videos.push(compileVideo(el));
        continue;
      }
      let sprites = [];
      layer.elements.forEach((el, order) => {
        if (el.kind === "sample") {
          mustAlwaysBePresent = !0;
          return;
        }
        if (el.kind !== "sprite" && el.kind !== "animation") return;
        let compiled = compileSprite(el, order, triggerEvents);
        compiled !== null && sprites.push(compiled);
      }), layer.name === "Overlay" && layer.elements.length > 0 && (mustAlwaysBePresent = !0), layers.push(compileLayer(layer.name, layer.depth, layer.visibleWhenPassing, layer.visibleWhenFailing, sprites));
    }
    return layers.sort((a, b) => b.depth - a.depth), {
      widescreen: data.widescreen,
      replacesBackground: data.replacesBackground,
      layers,
      videos,
      hasSprites: layers.some((l) => l.sprites.length > 0),
      mustAlwaysBePresent,
      passingAt: () => !0
    };
  }

  // replayviewer-reference/src/storyboard/easing.ts
  var PI = Math.PI, elastic_const = 2 * PI / 0.3, elastic_const2 = 0.3 / 4, back_const = 1.70158, back_const2 = back_const * 1.525, bounce_const = 1 / 2.75, expo_offset = 2 ** -10, elastic_offset_full = 2 ** -11, elastic_offset_half = 2 ** -10 * Math.sin((0.5 - elastic_const2) * elastic_const), elastic_offset_quarter = 2 ** -10 * Math.sin((0.25 - elastic_const2) * elastic_const), in_out_elastic_offset = 2 ** -10 * Math.sin((1 - elastic_const2 * 1.5) * elastic_const / 1.5);
  function outBounce(t) {
    return t < bounce_const ? 7.5625 * t * t : t < 2 * bounce_const ? (t -= 1.5 * bounce_const, 7.5625 * t * t + 0.75) : t < 2.5 * bounce_const ? (t -= 2.25 * bounce_const, 7.5625 * t * t + 0.9375) : (t -= 2.625 * bounce_const, 7.5625 * t * t + 0.984375);
  }
  function applyEasing(easing, t) {
    switch (easing) {
      default:
        return t;
      // None / unknown
      case 1:
      case 4:
        return t * (2 - t);
      // Out, OutQuad
      case 2:
      case 3:
        return t * t;
      // In, InQuad
      case 5:
        return t < 0.5 ? t * t * 2 : (t - 1) * (t - 1) * -2 + 1;
      // InOutQuad
      case 6:
        return t * t * t;
      // InCubic
      case 7:
        return t -= 1, t * t * t + 1;
      // OutCubic
      case 8:
        return t < 0.5 ? t * t * t * 4 : (t -= 1, t * t * t * 4 + 1);
      // InOutCubic
      case 9:
        return t * t * t * t;
      // InQuart
      case 10:
        return t -= 1, 1 - t * t * t * t;
      // OutQuart
      case 11:
        return t < 0.5 ? t * t * t * t * 8 : (t -= 1, t * t * t * t * -8 + 1);
      // InOutQuart
      case 12:
        return t * t * t * t * t;
      // InQuint
      case 13:
        return t -= 1, t * t * t * t * t + 1;
      // OutQuint
      case 14:
        return t < 0.5 ? t * t * t * t * t * 16 : (t -= 1, t * t * t * t * t * 16 + 1);
      // InOutQuint
      case 15:
        return 1 - Math.cos(t * PI * 0.5);
      // InSine
      case 16:
        return Math.sin(t * PI * 0.5);
      // OutSine
      case 17:
        return 0.5 - 0.5 * Math.cos(PI * t);
      // InOutSine
      case 18:
        return 2 ** (10 * (t - 1)) + expo_offset * (t - 1);
      // InExpo
      case 19:
        return -(2 ** (-10 * t)) + 1 + expo_offset * t;
      // OutExpo
      case 20:
        return t < 0.5 ? 0.5 * (2 ** (20 * t - 10) + expo_offset * (2 * t - 1)) : 1 - 0.5 * (2 ** (-20 * t + 10) + expo_offset * (-2 * t + 1));
      case 21:
        return 1 - Math.sqrt(1 - t * t);
      // InCirc
      case 22:
        return t -= 1, Math.sqrt(1 - t * t);
      // OutCirc
      case 23:
        return t *= 2, t < 1 ? 0.5 - 0.5 * Math.sqrt(1 - t * t) : (t -= 2, 0.5 * Math.sqrt(1 - t * t) + 0.5);
      // InOutCirc
      case 24:
        return -(2 ** (-10 + 10 * t)) * Math.sin((1 - elastic_const2 - t) * elastic_const) + elastic_offset_full * (1 - t);
      // InElastic
      case 25:
        return 2 ** (-10 * t) * Math.sin((t - elastic_const2) * elastic_const) + 1 - elastic_offset_full * t;
      // OutElastic
      case 26:
        return 2 ** (-10 * t) * Math.sin((0.5 * t - elastic_const2) * elastic_const) + 1 - elastic_offset_half * t;
      // OutElasticHalf
      case 27:
        return 2 ** (-10 * t) * Math.sin((0.25 * t - elastic_const2) * elastic_const) + 1 - elastic_offset_quarter * t;
      // OutElasticQuarter
      case 28:
        return t *= 2, t < 1 ? -0.5 * (2 ** (-10 + 10 * t) * Math.sin((1 - elastic_const2 * 1.5 - t) * elastic_const / 1.5) - in_out_elastic_offset * (1 - t)) : (t -= 1, 0.5 * (2 ** (-10 * t) * Math.sin((t - elastic_const2 * 1.5) * elastic_const / 1.5) - in_out_elastic_offset * t) + 1);
      case 29:
        return t * t * ((back_const + 1) * t - back_const);
      // InBack
      case 30:
        return t -= 1, t * t * ((back_const + 1) * t + back_const) + 1;
      // OutBack
      case 31:
        return t *= 2, t < 1 ? 0.5 * t * t * ((back_const2 + 1) * t - back_const2) : (t -= 2, 0.5 * (t * t * ((back_const2 + 1) * t + back_const2) + 2));
      case 32:
        return 1 - outBounce(1 - t);
      // InBounce
      case 33:
        return outBounce(t);
      // OutBounce
      case 34:
        return t < 0.5 ? 0.5 - 0.5 * outBounce(1 - t * 2) : outBounce((t - 0.5) * 2) * 0.5 + 0.5;
      // InOutBounce
      case 35:
        return t -= 1, t * Math.pow(t, 10) + 1;
    }
  }

  // replayviewer-reference/src/storyboard/evaluate.ts
  var VISIBILITY_CUTOFF = 1e-4, COLOUR_LERP_LINEAR = !0, lerpNumber = (a, b, k) => a + (b - a) * k;
  function toLinearExact(c) {
    return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  }
  function toSRGBExact(c) {
    return c <= 31308e-7 ? c * 12.92 : 1.055 * Math.pow(c, 1 / 2.4) - 0.055;
  }
  var LINEAR_OF_8BIT = new Float64Array(256);
  for (let i2 = 0; i2 < 256; i2++) LINEAR_OF_8BIT[i2] = toLinearExact(i2 / 255);
  var SRGB_STEPS = 1024, SRGB_OF_LINEAR = new Float64Array(SRGB_STEPS + 1);
  for (let i2 = 0; i2 <= SRGB_STEPS; i2++) SRGB_OF_LINEAR[i2] = toSRGBExact(i2 / SRGB_STEPS);
  function toLinear(c) {
    let i2 = c * 255, j = i2 | 0;
    return i2 === j && j >= 0 && j <= 255 ? LINEAR_OF_8BIT[j] : toLinearExact(c);
  }
  function toSRGB(c) {
    if (!(c > 0)) return 0;
    if (c >= 1) return 1;
    let x2 = c * SRGB_STEPS, i2 = x2 | 0, f = x2 - i2;
    return SRGB_OF_LINEAR[i2] + (SRGB_OF_LINEAR[i2 + 1] - SRGB_OF_LINEAR[i2]) * f;
  }
  function lerpChannel(x2, y, k) {
    return x2 === y ? x2 : COLOUR_LERP_LINEAR ? toSRGB(toLinear(x2) + (toLinear(y) - toLinear(x2)) * k) : x2 + (y - x2) * k;
  }
  function findCommand(track, t) {
    let starts = track.starts, n = starts.length, last = track.last;
    if (last >= 0 && last < n && starts[last] <= t) {
      if (last + 1 >= n || starts[last + 1] > t) return last;
      if (last + 2 >= n || starts[last + 2] > t)
        return track.last = last + 1, last + 1;
    } else if (last < 0 && n > 0 && starts[0] > t)
      return -1;
    let lo = 0, hi = n - 1, ans = -1;
    for (; lo <= hi; ) {
      let mid = lo + hi >> 1;
      starts[mid] <= t ? (ans = mid, lo = mid + 1) : hi = mid - 1;
    }
    return track.last = ans, ans;
  }
  function progress(c, t) {
    return t <= c.startTime ? 0 : t >= c.endTime ? 1 : applyEasing(c.easing, (t - c.startTime) / (c.endTime - c.startTime));
  }
  function valueAt(track, t, defaultValue, lerp, isParameter = !1) {
    let cmds = track.cmds;
    if (cmds.length === 0) return defaultValue;
    let i2 = findCommand(track, t);
    if (i2 < 0) {
      let first = cmds[0];
      return isParameter && first.startTime !== first.endTime ? defaultValue : first.startValue;
    }
    return interpolate(cmds[i2], t, lerp);
  }
  function interpolate(c, t, lerp) {
    if (t < c.startTime) return c.startValue;
    if (t >= c.endTime) return c.endValue;
    if (c.startValue === c.endValue) return c.startValue;
    let current = t - c.startTime;
    if (current === 0) return c.startValue;
    let duration = c.endTime - c.startTime;
    return lerp(c.startValue, c.endValue, applyEasing(c.easing, current / duration));
  }
  function numberAt(track, t, defaultValue) {
    let cmds = track.cmds;
    if (cmds.length === 0) return defaultValue;
    let i2 = findCommand(track, t);
    if (i2 < 0) return cmds[0].startValue;
    let c = cmds[i2];
    if (t >= c.endTime) return c.endValue;
    let k = progress(c, t);
    return c.startValue + (c.endValue - c.startValue) * k;
  }
  function parameterAt(track, t, defaultValue) {
    let cmds = track.cmds;
    if (cmds.length === 0) return defaultValue;
    let i2 = findCommand(track, t);
    if (i2 < 0) {
      let first = cmds[0];
      return first.startTime !== first.endTime ? defaultValue : first.startValue;
    }
    let c = cmds[i2];
    return t >= c.endTime ? c.endValue : c.startValue;
  }
  function newSpriteState() {
    return { x: 0, y: 0, scale: 1, vsx: 1, vsy: 1, rotation: 0, r: 1, g: 1, b: 1, alpha: 1, additive: !1, flipH: !1, flipV: !1 };
  }
  function spriteStateInto(s, t, out) {
    if (t < s.startTime || t >= s.endTimeForDisplay) return !1;
    let alpha = numberAt(s.alpha, t, 1);
    if (alpha > 1 && (alpha = alpha % 1), !(alpha > VISIBILITY_CUTOFF)) return !1;
    let x2 = numberAt(s.x, t, s.initialX), y = numberAt(s.y, t, s.initialY);
    if (Number.isNaN(x2) || Number.isNaN(y)) return !1;
    out.alpha = alpha, out.x = x2, out.y = y, out.scale = numberAt(s.scale, t, 1), out.rotation = numberAt(s.rotation, t, 0);
    let vs = s.vectorScale.cmds;
    if (vs.length === 0)
      out.vsx = 1, out.vsy = 1;
    else {
      let i2 = findCommand(s.vectorScale, t);
      if (i2 < 0) {
        let v = vs[0].startValue;
        out.vsx = v[0], out.vsy = v[1];
      } else {
        let c = vs[i2], k = progress(c, t);
        out.vsx = c.startValue[0] + (c.endValue[0] - c.startValue[0]) * k, out.vsy = c.startValue[1] + (c.endValue[1] - c.startValue[1]) * k;
      }
    }
    let cs = s.colour.cmds;
    if (cs.length === 0)
      out.r = 1, out.g = 1, out.b = 1;
    else {
      let i2 = findCommand(s.colour, t);
      if (i2 < 0) {
        let v = cs[0].startValue;
        out.r = v[0], out.g = v[1], out.b = v[2];
      } else {
        let c = cs[i2], k = progress(c, t);
        k < 0 ? k = 0 : k > 1 && (k = 1);
        let a = c.startValue, b = c.endValue;
        out.r = lerpChannel(a[0], b[0], k), out.g = lerpChannel(a[1], b[1], k), out.b = lerpChannel(a[2], b[2], k);
      }
    }
    return out.additive = parameterAt(s.blending, t, "inherit") === "additive", out.flipH = parameterAt(s.flipH, t, !1), out.flipV = parameterAt(s.flipV, t, !1), !0;
  }
  function animationFrameIndex(a, t) {
    let n = a.frameCount, d = a.frameDelay, dur = n * d;
    if (n <= 0) return -1;
    if (!(dur > 0)) return 0;
    let pos = t - a.earliestTransformTime;
    return a.loopType === "LoopForever" && (pos = pos % dur), pos = Math.min(Math.max(pos, 0), dur), Math.min(n - 1, Math.floor(pos / d));
  }
  var VIDEO_FADE_MS = 500;
  function videoAlphaAt(v, t, durationMs) {
    if (durationMs === null) return 0;
    let videoMs = t - v.offsetMs;
    if (videoMs < 0 || videoMs > durationMs) return 0;
    let a = 1;
    return videoMs < VIDEO_FADE_MS && (a = videoMs / VIDEO_FADE_MS), videoMs > durationMs - VIDEO_FADE_MS && (a = Math.min(a, (durationMs - videoMs) / VIDEO_FADE_MS)), a * valueAt(v.alpha, t, 1, lerpNumber);
  }

  // replayviewer-reference/src/storyboard/coords.ts
  function toCanvasX(x2) {
    return 160 + x2 * 1.5;
  }
  function toCanvasY(y) {
    return 0 + y * 1.5;
  }
  function layerMaskRect(widescreen) {
    return widescreen ? null : { x: 160, y: 0, w: 640 * 1.5, h: 480 * 1.5 };
  }
  var ORIGIN_ANCHOR = {
    TopLeft: [0, 0],
    Centre: [0.5, 0.5],
    CentreLeft: [0, 0.5],
    TopRight: [1, 0],
    BottomCentre: [0.5, 1],
    TopCentre: [0.5, 0],
    CentreRight: [1, 0.5],
    BottomLeft: [0, 1],
    BottomRight: [1, 1]
  };
  function originAnchor(origin, flipX, flipY) {
    let [ax, ay] = ORIGIN_ANCHOR[origin];
    return [flipX ? 1 - ax : ax, flipY ? 1 - ay : ay];
  }

  // replayviewer-reference/src/storyboard/StoryboardGL.ts
  function packAtlas(items, pageSize, pad) {
    let placements = /* @__PURE__ */ new Map(), dedicated = [], sorted = [...items].sort((a, b) => b.h - a.h || b.w - a.w || (a.key < b.key ? -1 : 1)), page = -1, shelfY = 0, shelfH = 0, x2 = 0, openPage = () => {
      page++, shelfY = 0, shelfH = 0, x2 = 0;
    };
    for (let it of sorted) {
      let cw = it.w + 2 * pad, ch = it.h + 2 * pad;
      if (cw > pageSize || ch > pageSize) {
        dedicated.push(it.key);
        continue;
      }
      page < 0 && openPage(), x2 + cw > pageSize && (shelfY += shelfH, x2 = 0, shelfH = 0, shelfY + ch > pageSize && openPage()), shelfY + ch > pageSize && openPage(), placements.set(it.key, { page, x: x2 + pad, y: shelfY + pad }), x2 += cw, ch > shelfH && (shelfH = ch);
    }
    return { pages: page + 1, placements, dedicated };
  }
  var VERT = `
attribute vec2 aPos; attribute vec2 aUV; attribute vec4 aCol;
uniform vec2 uInvHalf;
varying vec2 vUV; varying vec4 vCol;
void main() {
  vUV = aUV; vCol = aCol;
  gl_Position = vec4(aPos.x * uInvHalf.x - 1.0, 1.0 - aPos.y * uInvHalf.y, 0.0, 1.0);
}`, FRAG = `
precision mediump float;
uniform sampler2D uTex;
varying vec2 vUV; varying vec4 vCol;
void main() {
  vec4 t = texture2D(uTex, vUV);
  gl_FragColor = vec4(t.rgb * vCol.rgb, t.a * vCol.a);
}`, StoryboardGL = class _StoryboardGL {
    constructor(canvas, gl, images) {
      this.verts = new Float32Array(16383 * 4 * 8);
      this.textures = [];
      this.entries = /* @__PURE__ */ new Map();
      this.quads = 0;
      this.boundTex = null;
      this.lost = !1;
      this.canvas = canvas, this.gl = gl, canvas.addEventListener("webglcontextlost", () => {
        this.lost = !0;
      });
      let compile = (type, src) => {
        let sh = gl.createShader(type);
        if (sh === null) throw new Error("createShader failed");
        if (gl.shaderSource(sh, src), gl.compileShader(sh), !gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(`shader: ${gl.getShaderInfoLog(sh) ?? ""}`);
        return sh;
      }, program = gl.createProgram();
      if (program === null) throw new Error("createProgram failed");
      if (gl.attachShader(program, compile(gl.VERTEX_SHADER, VERT)), gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAG)), gl.bindAttribLocation(program, 0, "aPos"), gl.bindAttribLocation(program, 1, "aUV"), gl.bindAttribLocation(program, 2, "aCol"), gl.linkProgram(program), !gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(`program: ${gl.getProgramInfoLog(program) ?? ""}`);
      this.program = program, gl.useProgram(program), gl.uniform1i(gl.getUniformLocation(program, "uTex"), 0);
      let vbo = gl.createBuffer(), ibo = gl.createBuffer();
      if (vbo === null || ibo === null) throw new Error("createBuffer failed");
      this.vbo = vbo, this.ibo = ibo, gl.bindBuffer(gl.ARRAY_BUFFER, vbo), gl.bufferData(gl.ARRAY_BUFFER, this.verts.byteLength, gl.DYNAMIC_DRAW);
      let stride = 32;
      gl.enableVertexAttribArray(0), gl.vertexAttribPointer(0, 2, gl.FLOAT, !1, stride, 0), gl.enableVertexAttribArray(1), gl.vertexAttribPointer(1, 2, gl.FLOAT, !1, stride, 8), gl.enableVertexAttribArray(2), gl.vertexAttribPointer(2, 4, gl.FLOAT, !1, stride, 16);
      let indices = new Uint16Array(16383 * 6);
      for (let q = 0; q < 16383; q++) {
        let v = q * 4, i2 = q * 6;
        indices[i2] = v, indices[i2 + 1] = v + 1, indices[i2 + 2] = v + 2, indices[i2 + 3] = v + 2, indices[i2 + 4] = v + 1, indices[i2 + 5] = v + 3;
      }
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo), gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW), gl.enable(gl.BLEND), gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA), gl.disable(gl.DEPTH_TEST), gl.disable(gl.CULL_FACE), gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !0), gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE), this.buildAtlas(images);
    }
    /**
     * Build the atlas for `images` (keyed by resolved archive path) on a `width`×`height` buffer.
     * Null when WebGL2 or `OffscreenCanvas` is unavailable, or when the context cannot be created.
     */
    static create(images, width, height) {
      if (typeof OffscreenCanvas != "function") return null;
      try {
        let canvas = new OffscreenCanvas(width, height), gl = canvas.getContext("webgl2", { alpha: !0, premultipliedAlpha: !0, antialias: !1, preserveDrawingBuffer: !1, depth: !1, stencil: !1 });
        return gl === null ? null : new _StoryboardGL(canvas, gl, images);
      } catch {
        return null;
      }
    }
    buildAtlas(images) {
      let gl = this.gl, pageSize = Math.min(4096, gl.getParameter(gl.MAX_TEXTURE_SIZE)), items = [...images].map(([key, img]) => ({ key, w: img.bitmap.width, h: img.bitmap.height })), { pages, placements, dedicated } = packAtlas(items, pageSize, 2), makeTexture = () => {
        let tex = gl.createTexture();
        if (tex === null) throw new Error("createTexture failed");
        return gl.bindTexture(gl.TEXTURE_2D, tex), gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE), gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE), gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR), gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR), this.textures.push(tex), tex;
      };
      if (pages > 0) {
        let scratch = new OffscreenCanvas(pageSize, pageSize), c = scratch.getContext("2d");
        if (c === null) throw new Error("2D scratch context failed");
        c.imageSmoothingEnabled = !1;
        for (let p = 0; p < pages; p++) {
          c.clearRect(0, 0, pageSize, pageSize);
          for (let [key, pl] of placements) {
            if (pl.page !== p) continue;
            let b = images.get(key).bitmap, w = b.width, h = b.height, x2 = pl.x, y = pl.y;
            c.drawImage(b, x2, y), c.drawImage(b, 0, 0, 1, h, x2 - 2, y, 2, h), c.drawImage(b, w - 1, 0, 1, h, x2 + w, y, 2, h), c.drawImage(b, 0, 0, w, 1, x2, y - 2, w, 2), c.drawImage(b, 0, h - 1, w, 1, x2, y + h, w, 2), c.drawImage(b, 0, 0, 1, 1, x2 - 2, y - 2, 2, 2), c.drawImage(b, w - 1, 0, 1, 1, x2 + w, y - 2, 2, 2), c.drawImage(b, 0, h - 1, 1, 1, x2 - 2, y + h, 2, 2), c.drawImage(b, w - 1, h - 1, 1, 1, x2 + w, y + h, 2, 2);
          }
          let tex = makeTexture();
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, scratch), gl.generateMipmap(gl.TEXTURE_2D);
          for (let [key, pl] of placements) {
            if (pl.page !== p) continue;
            let b = images.get(key).bitmap;
            this.entries.set(key, { tex, u0: pl.x / pageSize, v0: pl.y / pageSize, u1: (pl.x + b.width) / pageSize, v1: (pl.y + b.height) / pageSize });
          }
        }
        scratch.width = 0, scratch.height = 0;
      }
      for (let key of dedicated) {
        let b = images.get(key).bitmap, tex = makeTexture();
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, b), gl.generateMipmap(gl.TEXTURE_2D), this.entries.set(key, { tex, u0: 0, v0: 0, u1: 1, v1: 1 });
      }
    }
    /** True once the context was lost; the caller should fall back to 2D drawing. */
    get unusable() {
      return this.lost || this.gl.isContextLost();
    }
    /** Atlas location of a decoded image, by its archive key. */
    entry(key) {
      return this.entries.get(key);
    }
    /**
     * Start a pass: clear the buffer and set the scissor to `mask` (logical px; null = none).
     * `quality` is the backing-store scale of the host canvas (logical px → buffer px).
     */
    begin(mask, quality) {
      let gl = this.gl, W = this.canvas.width, H = this.canvas.height;
      if (gl.viewport(0, 0, W, H), gl.disable(gl.SCISSOR_TEST), gl.clearColor(0, 0, 0, 0), gl.clear(gl.COLOR_BUFFER_BIT), mask !== null) {
        let x0 = Math.round(mask.x * quality), x1 = Math.round((mask.x + mask.w) * quality), yTop = Math.round(mask.y * quality), yBot = Math.round((mask.y + mask.h) * quality);
        gl.enable(gl.SCISSOR_TEST), gl.scissor(x0, H - yBot, x1 - x0, yBot - yTop);
      }
      gl.useProgram(this.program), gl.uniform2f(gl.getUniformLocation(this.program, "uInvHalf"), 2 * quality / W, 2 * quality / H), gl.bindBuffer(gl.ARRAY_BUFFER, this.vbo), gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.ibo), gl.activeTexture(gl.TEXTURE0), this.quads = 0, this.boundTex = null;
    }
    /**
     * Append one sprite. `c` holds its four corners in logical px, in texture order
     * (top-left, top-right, bottom-left, bottom-right). `r g b` are the tint already multiplied
     * by the sprite alpha; `a` is the sprite alpha, or 0 for an additive sprite.
     */
    quad(e, c, r, g, b, a) {
      e.tex !== this.boundTex ? (this.flush(), this.gl.bindTexture(this.gl.TEXTURE_2D, e.tex), this.boundTex = e.tex) : this.quads === 16383 && this.flush();
      let v = this.verts, o = this.quads * 4 * 8;
      for (let i2 = 0; i2 < 4; i2++)
        v[o++] = c[i2 * 2], v[o++] = c[i2 * 2 + 1], v[o++] = i2 & 1 ? e.u1 : e.u0, v[o++] = i2 & 2 ? e.v1 : e.v0, v[o++] = r, v[o++] = g, v[o++] = b, v[o++] = a;
      this.quads++;
    }
    /** Draw whatever is pending. */
    end() {
      this.flush();
    }
    flush() {
      if (this.quads === 0) return;
      let gl = this.gl;
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.verts.subarray(0, this.quads * 4 * 8)), gl.drawElements(gl.TRIANGLES, this.quads * 6, gl.UNSIGNED_SHORT, 0), this.quads = 0;
    }
    /** Release GPU resources and the context (browsers cap live WebGL contexts). */
    dispose() {
      let gl = this.gl;
      for (let t of this.textures) gl.deleteTexture(t);
      gl.deleteBuffer(this.vbo), gl.deleteBuffer(this.ibo), gl.deleteProgram(this.program), gl.getExtension("WEBGL_lose_context")?.loseContext(), this.canvas.width = 0, this.canvas.height = 0;
    }
  };

  // replayviewer-reference/src/storyboard/StoryboardRenderer.ts
  var TINT_CACHE_BYTES = 64 * 1024 * 1024, SMALL_TINT_PX = 16384, TintCache = class {
    constructor() {
      this.entries = /* @__PURE__ */ new Map();
      this.ids = /* @__PURE__ */ new Map();
      this.bytes = 0;
    }
    get(img, r, g, b) {
      let R, G, B;
      if (img.width * img.height <= SMALL_TINT_PX ? (R = Math.round(r * 15) * 17, G = Math.round(g * 15) * 17, B = Math.round(b * 15) * 17) : (R = Math.round(r * 255), G = Math.round(g * 255), B = Math.round(b * 255)), R >= 255 && G >= 255 && B >= 255) return img;
      let id = this.ids.get(img);
      id === void 0 && (id = this.ids.size, this.ids.set(img, id));
      let key = `${id}:${R}:${G}:${B}`, hit = this.entries.get(key);
      if (hit !== void 0)
        return this.entries.delete(key), this.entries.set(key, hit), hit.canvas;
      let w = img.width, h = img.height, canvas = new OffscreenCanvas(w, h), c = canvas.getContext("2d");
      if (c === null) return img;
      c.drawImage(img, 0, 0), c.globalCompositeOperation = "multiply", c.fillStyle = `rgb(${R},${G},${B})`, c.fillRect(0, 0, w, h), c.globalCompositeOperation = "destination-in", c.drawImage(img, 0, 0);
      let bytes = w * h * 4;
      this.entries.set(key, { canvas, bytes }), this.bytes += bytes;
      for (let [k, e] of this.entries) {
        if (this.bytes <= TINT_CACHE_BYTES) break;
        this.entries.delete(k), this.bytes -= e.bytes;
      }
      return canvas;
    }
  }, StoryboardRenderer = class {
    /** `triggerEvents`: the replay's gameplay events trigger groups fire on (none = triggers never fire). */
    constructor(inputs, surface, triggerEvents = NO_TRIGGER_EVENTS) {
      this.frames = /* @__PURE__ */ new Map();
      this.tints = null;
      this.state = newSpriteState();
      this.corners = new Float32Array(8);
      this.compiled = compileStoryboard(inputs.data, triggerEvents), this.mask = layerMaskRect(this.compiled.widescreen), this.quality = surface.quality, this.gl = this.compiled.hasSprites ? StoryboardGL.create(inputs.images, surface.width, surface.height) : null;
      for (let layer of this.compiled.layers)
        for (let s of layer.sprites) {
          let keys2 = (s.kind === "animation" ? Array.from({ length: s.frameCount }, (_, i2) => animationFramePath(s.path, i2)) : [s.path]).map((p) => resolveStoryboardPath(inputs.images, p, "image"));
          this.frames.set(s, {
            images: keys2.map((k) => k === null ? null : inputs.images.get(k) ?? null),
            atlas: keys2.map((k) => k === null ? null : this.gl?.entry(k) ?? null)
          });
        }
      this.underlay = this.compiled.layers.filter((l) => l.name !== "Overlay"), this.overlay = this.compiled.layers.find((l) => l.name === "Overlay" && l.sprites.length > 0) ?? null;
      let video = inputs.video ?? null;
      this.videos = video === null ? [] : this.compiled.videos.filter((v) => normaliseStoryboardPath(v.path) === normaliseStoryboardPath(video.path)), this.videoSource = this.videos.length > 0 ? video.source : null;
    }
    /** Whether any layer has a sprite to draw (a storyboard may carry only a video). */
    get hasSprites() {
      return this.compiled.hasSprites;
    }
    /** Whether a video source is attached to a `Video` event of this storyboard. */
    get hasVideo() {
      return this.videoSource !== null;
    }
    /** The beatmap background is blacked out under a storyboard that draws it itself. */
    get replacesBackground() {
      return this.compiled.replacesBackground;
    }
    /** Overlay-layer sprites or samples keep the storyboard present even at full dim. */
    get mustAlwaysBePresent() {
      return this.compiled.mustAlwaysBePresent;
    }
    /** True while sprites go through the WebGL batcher (false = 2D per-sprite fallback). */
    get usesWebGL() {
      return this.gl !== null;
    }
    /**
     * Keep the video source in step with the map clock; call once per drawn frame whether or not
     * the video is drawn, so a hidden video is paused and a shown one is already near its frame.
     * `rate` is playback speed relative to real time (mod speed × user rate).
     */
    syncVideo(t, playing, rate) {
      let src = this.videoSource;
      if (src === null) return;
      let v = this.videos[0];
      src.sync({ videoMs: t - v.offsetMs, playing, rate });
    }
    /** Decode the video frame for map time `t` ahead of `drawVideo` (sources that support `prepare`). */
    async prepareVideo(t) {
      let src = this.videoSource;
      src === null || src.prepare === void 0 || await src.prepare(t - this.videos[0].offsetMs);
    }
    /**
     * Draw the video frame(s) for map time `t`: cover-fit into the storyboard box (the full
     * canvas for a widescreen storyboard, the centred 4:3 box otherwise), unmasked, with the
     * fade-in/out and the video's own alpha commands.
     */
    drawVideo(ctx, t) {
      let src = this.videoSource;
      if (src === null || src.frameWidth === 0 || src.frameHeight === 0) return;
      let box = this.compiled.widescreen || !this.compiled.hasSprites ? null : this.mask, bx = box === null ? 0 : box.x, by = box === null ? 0 : box.y, bw = box === null ? 1280 : box.w, bh = box === null ? 720 : box.h;
      for (let v of this.videos) {
        let a = videoAlphaAt(v, t, src.durationMs);
        if (a <= 1e-4) continue;
        let frame = src.frameAt(t - v.offsetMs);
        if (frame === null) continue;
        let s = Math.max(bw / src.frameWidth, bh / src.frameHeight), dw = src.frameWidth * s, dh = src.frameHeight * s;
        ctx.save(), ctx.globalAlpha = a, ctx.drawImage(frame, bx + (bw - dw) / 2, by + (bh - dh) / 2, dw, dh), ctx.restore();
      }
    }
    /** Draw every non-Overlay layer visible at `t` (Pass or Fail by the passing state), back to front. */
    drawUnderlay(ctx, t) {
      let passing = this.compiled.passingAt(t);
      this.drawLayers(ctx, t, this.underlay.filter((l) => passing ? l.visibleWhenPassing : l.visibleWhenFailing), 1);
    }
    /**
     * Draw the Overlay layer, which sits above the gameplay but inside lazer's dimmable container:
     * `dimMul` (= 1 − dim) is folded into each sprite's tint.
     */
    drawOverlay(ctx, t, dimMul) {
      this.overlay !== null && this.drawLayers(ctx, t, [this.overlay], dimMul);
    }
    /** Release GPU resources. The renderer is unusable afterwards. */
    dispose() {
      this.gl?.dispose(), this.gl = null, this.tints = null;
    }
    drawLayers(ctx, t, layers, dimMul) {
      this.gl !== null && this.gl.unusable && (this.gl = null), this.gl !== null ? this.drawLayersGL(ctx, this.gl, t, layers, dimMul) : this.drawLayers2D(ctx, t, layers, dimMul);
    }
    /** Frame image index for `s` at `t`, or -1 when it has none to draw. */
    frameIndex(s, t) {
      return s.kind === "animation" ? animationFrameIndex(s, t) : 0;
    }
    drawLayersGL(ctx, gl, t, layers, dimMul) {
      let st = this.state, c = this.corners, drawn = 0;
      gl.begin(this.mask, this.quality);
      for (let layer of layers)
        for (let s of layer.activeAt(t)) {
          if (!spriteStateInto(s, t, st)) continue;
          let f = this.frames.get(s);
          if (f === void 0) continue;
          let i2 = this.frameIndex(s, t), img = f.images[i2], e = f.atlas[i2];
          if (img == null || e === null || e === void 0 || !this.spriteCorners(st, s, img, c)) continue;
          let a = st.alpha;
          gl.quad(e, c, st.r * dimMul * a, st.g * dimMul * a, st.b * dimMul * a, st.additive ? 0 : a), drawn++;
        }
      gl.end(), drawn !== 0 && (ctx.save(), ctx.setTransform(1, 0, 0, 1, 0, 0), ctx.drawImage(gl.canvas, 0, 0), ctx.restore());
    }
    drawLayers2D(ctx, t, layers, dimMul) {
      this.tints === null && (this.tints = new TintCache()), ctx.save(), this.mask !== null && (ctx.beginPath(), ctx.rect(this.mask.x, this.mask.y, this.mask.w, this.mask.h), ctx.clip());
      let base = ctx.getTransform(), st = this.state, c = this.corners, alpha = 1, additive = !1;
      for (let layer of layers)
        for (let s of layer.activeAt(t)) {
          if (!spriteStateInto(s, t, st)) continue;
          let f = this.frames.get(s);
          if (f === void 0) continue;
          let img = f.images[this.frameIndex(s, t)];
          if (img == null || !this.spriteCorners(st, s, img, c)) continue;
          st.alpha !== alpha && (alpha = st.alpha, ctx.globalAlpha = alpha), st.additive !== additive && (additive = st.additive, ctx.globalCompositeOperation = additive ? "lighter" : "source-over");
          let w = img.width, h = img.height, la = (c[2] - c[0]) / w, lb = (c[3] - c[1]) / w, lc = (c[4] - c[0]) / h, ld = (c[5] - c[1]) / h;
          ctx.setTransform(
            base.a * la + base.c * lb,
            base.b * la + base.d * lb,
            base.a * lc + base.c * ld,
            base.b * lc + base.d * ld,
            base.a * c[0] + base.c * c[1] + base.e,
            base.b * c[0] + base.d * c[1] + base.f
          ), ctx.drawImage(this.tints.get(img.bitmap, st.r * dimMul, st.g * dimMul, st.b * dimMul), 0, 0, w, h);
        }
      ctx.restore();
    }
    /**
     * Canvas-px corners of the sprite's texture box (top-left, top-right, bottom-left,
     * bottom-right) into `out`; false when the box misses the canvas / mask or the sprite has a
     * zero scale (lazer draws nothing either, and a singular matrix would be useless anyway).
     */
    spriteCorners(st, s, img, out) {
      let w = img.width, h = img.height, sx = st.scale * (st.flipH ? -1 : 1) * st.vsx, sy = st.scale * (st.flipV ? -1 : 1) * st.vsy;
      if (sx === 0 || sy === 0) return !1;
      let [ax, ay] = originAnchor(s.origin, st.flipH !== st.vsx < 0, st.flipV !== st.vsy < 0), ox = ax * w, oy = ay * h, cx = toCanvasX(st.x), cy = toCanvasY(st.y), kx = 1.5 * sx, ky = 1.5 * sy, cos = Math.cos(st.rotation), sin = Math.sin(st.rotation), minX = 1 / 0, minY = 1 / 0, maxX = -1 / 0, maxY = -1 / 0;
      for (let i2 = 0; i2 < 4; i2++) {
        let lx = ((i2 & 1 ? w : 0) - ox) * kx, ly = ((i2 & 2 ? h : 0) - oy) * ky, px = cx + lx * cos - ly * sin, py = cy + lx * sin + ly * cos;
        out[i2 * 2] = px, out[i2 * 2 + 1] = py, px < minX && (minX = px), px > maxX && (maxX = px), py < minY && (minY = py), py > maxY && (maxY = py);
      }
      let m = this.mask, left = m === null ? 0 : m.x, top = m === null ? 0 : m.y, right = m === null ? 1280 : m.x + m.w, bottom = m === null ? 720 : m.y + m.h;
      return maxX > left && minX < right && maxY > top && minY < bottom;
    }
  };

  // replayviewer-reference/src/renderer/Renderer.ts
  var LOGICAL_W3 = 1280, LOGICAL_H3 = 720, MAX_QUALITY = 3, Renderer = class _Renderer {
    constructor(canvas, player, replay, beatmap, skin, timeMapper, _background = null, modDiff, qualityOverride, pageZoom = 1, lazerModIcons = null, storyboard = null) {
      this.canvas = canvas;
      this.player = player;
      this.replay = replay;
      this.beatmap = beatmap;
      this.skin = skin;
      this.timeMapper = timeMapper;
      this._background = _background;
      this.modDiff = modDiff;
      this.lazerModIcons = lazerModIcons;
      this._rafId = null;
      this._running = !1;
      this._inputFrames = [];
      this.options = {
        showJudgement: !0,
        showKeyOverlay: !0,
        showFollowpoints: !0,
        showURBar: !0,
        showModIcons: !0,
        showStoryboard: !0,
        showVideo: !0,
        userRate: 1,
        scrollSpeed: 1,
        backgroundDim: 0.8,
        audioOffsetMs: 0,
        qualityScale: "auto",
        maniaScrollSpeed: 20,
        maniaUpscroll: !1,
        taikoFlyingHits: !0,
        modHidden: !1,
        modFlashlight: !1,
        modFadeIn: !1,
        modCover: !1
      };
      this._bgDrawX = 0;
      this._bgDrawY = 0;
      this._bgDrawW = 0;
      this._bgDrawH = 0;
      // Background + dim pre-composited at backing resolution, so each frame pays one 1:1 blit
      // instead of a full-canvas clear + filtered scale-blit + dim fill. Rebuilt only when the
      // dim changes (the live dim slider); null until first use / when there is no background.
      this._backdrop = null;
      this._backdropDim = -1;
      this._tick = () => {
        if (!this._running) return;
        let timeMs = this.timeMapper.toMapTime(this.player.currentTimeMs) + this.options.audioOffsetMs * this.timeMapper.speed - this._oldOffsetMs;
        this._draw(timeMs), this._rafId = requestAnimationFrame(this._tick);
      };
      let ctx = canvas.getContext("2d", { alpha: !1 });
      if (ctx === null) throw new Error("Failed to get 2D canvas context");
      this.ctx = ctx, this.options.modHidden = modDiff.isHD, this.options.modFlashlight = modDiff.isFL, this.options.modFadeIn = modDiff.isFadeIn, this.options.modCover = modDiff.isCover, this._modIconRow = buildModIconRow(
        activeModAcronyms(modDiff.mods, replay.scoreInfo?.mods),
        replay.scoreInfo?.mods,
        skin,
        lazerModIcons
      );
      let q = this.options.qualityScale, total = qualityOverride !== void 0 ? qualityOverride : q === "auto" ? Math.max(1, Math.min(((typeof devicePixelRatio == "number" ? devicePixelRatio : 1) || 1) * pageZoom, MAX_QUALITY)) : q;
      if (qualityOverride !== void 0 ? (canvas.width = 2 * Math.round(LOGICAL_W3 * total / 2), canvas.height = 2 * Math.round(LOGICAL_H3 * total / 2)) : (canvas.width = LOGICAL_W3 * total, canvas.height = LOGICAL_H3 * total), ctx.scale(total, total), ctx.imageSmoothingEnabled = !0, ctx.imageSmoothingQuality = "high", this._qualityTotal = total, _background !== null) {
        let scale = Math.max(LOGICAL_W3 / _background.width, LOGICAL_H3 / _background.height);
        this._bgDrawW = _background.width * scale, this._bgDrawH = _background.height * scale, this._bgDrawX = (LOGICAL_W3 - this._bgDrawW) / 2, this._bgDrawY = (LOGICAL_H3 - this._bgDrawH) / 2;
      }
      let ruleset = replay.mode === 3 ? maniaRuleset : replay.mode === 1 ? taikoRuleset : replay.mode === 2 ? catchRuleset : stdRuleset;
      this._ruleset = ruleset, this._session = ruleset.build(beatmap, replay, modDiff, skin, this._qualityTotal), this._hitResults = ruleset.hitResults(this._session), this._accFrames = ruleset.accFrames(this._session), this._comboFrames = ruleset.comboFrames(this._session), this._scoreFrames = ruleset.scoreFrames(this._session), this._urTimeline = ruleset.urTimeline(this._session), this._comboChanges = this._comboFrames.filter((f, i2, frames) => i2 === 0 || f.combo !== frames[i2 - 1].combo), this._sustainIntervals = replay.mode === 0 ? this._session.trackingIntervals.map((i2) => ({ time: i2.start, end: i2.end, column: -1 })) : replay.mode === 3 ? this._session.objects.flatMap((o) => o.kind === "hold" && (this._session.holdStates.get(o.sourceIndex)?.headJudgement ?? 0) > 0 ? [{ time: o.startTime, end: o.endTime, column: o.column }] : []) : [], this._sustainIntervals.sort((a, b) => a.time - b.time), this._maxSustainMs = this._sustainIntervals.reduce((max2, i2) => Math.max(max2, i2.end - i2.time), 0);
      let inputTime = 0, previousMask = 0, presses = 0;
      for (let i2 = 0; i2 < replay.frames.length; i2++) {
        let frame = replay.frames[i2];
        inputTime += frame.timeDelta;
        let mask = frame.keys & 15;
        if (replay.mode === 0) mask = (mask & 5 ? 1 : 0) | (mask & 10 ? 2 : 0);
        else if (replay.mode === 3) mask = (frame.x | 0) & (1 << this._session.totalColumns) - 1;
        else if (replay.mode === 2) {
          let nextX = replay.frames[i2 + 1]?.x ?? frame.x;
          mask = (nextX < frame.x ? 1 : nextX > frame.x ? 2 : 0) | (frame.keys === 1 ? 4 : 0);
        }
        let edges = mask & ~previousMask;
        for (; edges !== 0; )
          presses++, edges &= edges - 1;
        this._inputFrames.push({ time: inputTime, mask, presses }), previousMask = mask;
      }
      replay.mode === 3 && (this.options.maniaUpscroll = this._session.defaultUpscroll), this._oldOffsetMs = beatmap.formatVersion < 5 ? 24 : 0, this._storyboardInputs = storyboard;
      let triggered = storyboard !== null && hasTriggerCommands(storyboard.data);
      this._storyboard = storyboard !== null && (storyboard.data.hasDrawable || triggered || storyboard.video != null) ? new StoryboardRenderer(
        storyboard,
        { width: canvas.width, height: canvas.height, quality: total },
        triggered ? this._storyboardTriggerEvents() : void 0
      ) : null;
    }
    selectEditorObjects(rect) {
      return editorObjectsInRect(this.ctx, rect);
    }
    /**
     * Gameplay events storyboard triggers fire on: the replay's hit samples, from the same
     * schedule the audio plays (in draw time — the pre-v5 hitsound shift is not applied, since
     * `_draw` receives visual time). Pass/fail transitions are empty: the storyboard is always passing.
     */
    _storyboardTriggerEvents() {
      let mode = this.replay.mode === 1 ? 1 : this.replay.mode === 3 ? 3 : this.replay.mode === 2 ? 2 : 0, sounds = computeHitsoundSchedule({
        mode,
        beatmap: this.beatmap,
        hitResults: this._hitResults,
        maniaSamples: this.maniaSamples,
        taikoGhostTaps: this.taikoGhostTaps,
        comboFrames: this._comboFrames,
        oldOffsetMs: 0,
        fromBeatmapMs: -1 / 0
      });
      return { hitSamples: hitSampleEventsFromSchedule(sounds), passing: [] };
    }
    /**
     * Whether the storyboard toggle has anything to act on: sprites attached here, or `Sample`
     * events the session's audio plays (`AudioSync.setStoryboardSamples`). False for a video-only map.
     */
    get hasStoryboard() {
      return this._storyboard?.hasSprites ? !0 : this._storyboardInputs !== null && playableStoryboardSamples(this._storyboardInputs.data).length > 0;
    }
    /** Whether a beatmap video is attached (`showVideo` has no effect otherwise). */
    get hasVideo() {
      return this._storyboard?.hasVideo ?? !1;
    }
    /** Per-object judgement results computed by the ruleset at construction (map-time ms). */
    get hitResults() {
      return this._hitResults;
    }
    /** Displayed combo timeline (lazer/stable-correct per ruleset). AudioSync uses it to gate
     * the combo-break sound on osu!'s "combo was > 20 before the break" rule. */
    get comboFrames() {
      return this._comboFrames;
    }
    get scoreFrames() {
      return this._scoreFrames;
    }
    get accFrames() {
      return this._accFrames;
    }
    get mode() {
      return this.replay.mode;
    }
    /** HUD snapshot at beatmap time. Inputs describe the supplied replay (Auto for previews). */
    stateAt(mapMs) {
      let before = (frames, time) => {
        let lo = 0, hi = frames.length;
        for (; lo < hi; ) {
          let mid = lo + hi >>> 1;
          frames[mid].time <= time ? lo = mid + 1 : hi = mid;
        }
        return lo - 1;
      }, comboIndex = before(this._comboChanges, mapMs), combo = this._comboChanges[comboIndex]?.combo ?? 0, inputIndex = before(this._inputFrames, mapMs), keyMask = this._inputFrames[inputIndex]?.mask ?? 0, windowMs = 1e3 * this.timeMapper.speed * this.options.userRate, displayKeyMask = keyMask, holdMs = (this.options.previewTapHoldMs ?? 0) * windowMs / 1e3;
      if (holdMs > 0 && (this.mode === 1 || this.mode === 3)) {
        let first = before(this._inputFrames, mapMs - holdMs) + 1;
        for (let i2 = first; i2 <= inputIndex; i2++)
          displayKeyMask |= this._inputFrames[i2].mask & ~(this._inputFrames[i2 - 1]?.mask ?? 0);
      }
      let previous = before(this._inputFrames, mapMs - windowMs), kps = (this._inputFrames[inputIndex]?.presses ?? 0) - (this._inputFrames[previous]?.presses ?? 0), activeHolds = [], sustained = !1;
      for (let i2 = before(this._sustainIntervals, mapMs); i2 >= 0; i2--) {
        let interval = this._sustainIntervals[i2];
        if (interval.time < mapMs - this._maxSustainMs) break;
        mapMs >= interval.end || (interval.column < 0 ? sustained = !0 : (keyMask & 1 << interval.column) !== 0 && (sustained = !0, activeHolds.push(interval.column)));
      }
      return {
        mode: this.mode,
        combo,
        comboTime: this._comboChanges[comboIndex]?.time ?? -1 / 0,
        score: this.scoreAt(mapMs),
        accuracy: this._accFrames[before(this._accFrames, mapMs)]?.acc ?? 1,
        keyMask,
        displayKeyMask,
        kps,
        sustained,
        activeHolds
      };
    }
    /** Mania-only: sourceIndex → HitSample lookup, so AudioSync can resolve per-press samples
     * for both Notes and HoldNote heads (holds aren't in beatmap.hitObjects). Null for std/taiko. */
    get maniaSamples() {
      return this.replay.mode !== 3 ? null : this._session.samplesBySource;
    }
    /** Taiko-only: presses that hit no object, so AudioSync can play a bare don/kat
     * for them on top of the note-tied hitsounds (empty-section / warm-up taps are
     * audible in stable). Null for std/mania. */
    get taikoGhostTaps() {
      return this.replay.mode !== 1 ? null : this._session.ghostTaps;
    }
    /** Score at the live player clock, using the same time math as the drawn HUD so
     * external displays stay in lockstep with the canvas. */
    currentScore() {
      let timeMs = this.timeMapper.toMapTime(this.player.currentTimeMs) + this.options.audioOffsetMs * this.timeMapper.speed - this._oldOffsetMs;
      return this.scoreAt(timeMs);
    }
    /**
     * Score at an explicit, already-offset beatmap time (ms). `currentScore` reads the live
     * player clock; callers that drive time explicitly (export clones have a dummy Player)
     * read scores through this with the same map time they draw each frame at.
     */
    scoreAt(mapTimeMs) {
      let frames = this._scoreFrames;
      if (frames.length === 0 || mapTimeMs < frames[0].time) return 0;
      if (mapTimeMs >= frames[frames.length - 1].time) return frames[frames.length - 1].score;
      let lo = 0, hi = frames.length - 2;
      for (; lo < hi; ) {
        let mid = lo + hi + 1 >> 1;
        frames[mid].time <= mapTimeMs ? lo = mid : hi = mid - 1;
      }
      return frames[lo].score;
    }
    /** Pre-v5 visual lag (24ms / 0). Exposed so the export loop reproduces `_tick`'s time math. */
    get oldOffsetMs() {
      return this._oldOffsetMs;
    }
    /**
     * Render a single frame for an absolute beatmap time (ms). Public entry for offline
     * callers (e.g. an export loop) that drive time explicitly instead of via the player
     * clock + rAF. The caller is responsible for applying the same audioOffset/oldOffset
     * math `_tick` does.
     */
    renderFrameAt(mapTimeMs) {
      this._draw(mapTimeMs);
    }
    /**
     * Build a second renderer over the same replay/beatmap/skin, drawing into an offscreen
     * canvas at an explicit export quality (bypasses the MAX_QUALITY clamp). Re-runs
     * ruleset.build sized to `quality` — same cost as a skin-swap rebuild — and copies the
     * current draw options so "what you see is what you export". The live renderer is untouched.
     * `video` attaches a frame source for the beatmap video (the live one is bound to this
     * renderer's clock and is not passed on); see `prepareFrameAt`.
     */
    cloneForExport(canvas, quality, video = null) {
      let clone = new _Renderer(
        canvas,
        new Player(this.timeMapper.presentationDurationMs),
        this.replay,
        this.beatmap,
        this.skin,
        this.timeMapper,
        this._background,
        this.modDiff,
        quality,
        1,
        this.lazerModIcons,
        this._storyboardForExport(video)
      );
      return Object.assign(clone.options, this.options), clone;
    }
    // The video source is a live decoder bound to this renderer's clock (and not clonable);
    // export renderers get the storyboard with the frame-exact source the caller supplies, or none.
    _storyboardForExport(video = null) {
      let sb = this._storyboardInputs;
      return sb === null ? null : { data: sb.data, images: sb.images, video };
    }
    /**
     * Snapshot everything `buildForExport` needs to rebuild this renderer in the export worker.
     * References, not copies — the caller structured-clones them across the worker boundary
     * (stripping skin sounds first) while the live session keeps its own.
     */
    exportBundle() {
      return {
        replay: this.replay,
        beatmap: this.beatmap,
        skin: this.skin,
        background: this._background,
        modDiff: this.modDiff,
        options: this.options,
        presentationDurationMs: this.timeMapper.presentationDurationMs,
        introOffsetMs: this.timeMapper.introOffsetMs,
        outroOffsetMs: this.timeMapper.outroOffsetMs,
        speed: this.timeMapper.speed,
        lazerModIcons: this.lazerModIcons,
        storyboard: this._storyboardForExport()
      };
    }
    /**
     * The worker-side twin of `cloneForExport`: rebuild an export renderer from a transferred
     * bundle where no live renderer exists. Reconstructs the TimeMapper from the replay frames +
     * offsets (cheap, and faithful — same constructor inputs as the live one) and adopts the
     * bundle's options exactly as cloneForExport does.
     */
    static buildForExport(canvas, quality, b) {
      let timeMapper = new TimeMapper(b.replay.frames, b.introOffsetMs, b.outroOffsetMs, b.speed), r = new _Renderer(
        canvas,
        new Player(b.presentationDurationMs),
        b.replay,
        b.beatmap,
        b.skin,
        timeMapper,
        b.background,
        b.modDiff,
        quality,
        1,
        b.lazerModIcons,
        b.storyboard
      );
      return Object.assign(r.options, b.options), r;
    }
    /**
     * Export helper: decode the beatmap video's frame for `mapTimeMs` so the following
     * `renderFrameAt(mapTimeMs)` draws it (no-op without a video source that supports `prepare`).
     */
    prepareFrameAt(mapTimeMs) {
      return this._storyboard?.prepareVideo(mapTimeMs) ?? Promise.resolve();
    }
    /** Begin the live requestAnimationFrame loop (idempotent). */
    start() {
      this._running || (this._running = !0, this._tick());
    }
    /** Halt the live loop and cancel any pending animation frame. */
    stop() {
      this._running = !1, this._rafId !== null && (cancelAnimationFrame(this._rafId), this._rafId = null);
    }
    /** `stop()` plus release of GPU resources (the storyboard's WebGL context). Not reusable afterwards. */
    destroy() {
      this.stop(), this._storyboard?.dispose();
    }
    // Lazily (re)build the pre-composited backdrop; only called when a background exists.
    _ensureBackdrop(bg, dim) {
      if (this._backdrop === null && (this._backdrop = new OffscreenCanvas(this.canvas.width, this.canvas.height)), dim !== this._backdropDim) {
        let octx = this._backdrop.getContext("2d");
        if (octx === null) throw new Error("Failed to get 2D backdrop context");
        octx.setTransform(this._qualityTotal, 0, 0, this._qualityTotal, 0, 0), octx.imageSmoothingEnabled = !0, octx.imageSmoothingQuality = "high", octx.fillStyle = "#1a1a2e", octx.fillRect(0, 0, LOGICAL_W3, LOGICAL_H3), octx.drawImage(bg, this._bgDrawX, this._bgDrawY, this._bgDrawW, this._bgDrawH), octx.fillStyle = `rgba(0, 0, 0, ${dim})`, octx.fillRect(0, 0, LOGICAL_W3, LOGICAL_H3), this._backdropDim = dim;
      }
      return this._backdrop;
    }
    // 1:1 blit at backing resolution (identity transform): no per-frame filtering.
    _blitBackdrop(backdrop) {
      let { ctx } = this;
      ctx.save(), ctx.setTransform(1, 0, 0, 1, 0, 0), ctx.drawImage(backdrop, 0, 0), ctx.restore();
    }
    _draw(timeMs) {
      let { ctx } = this, { options } = this, dim = Math.max(0, Math.min(1, options.backgroundDim)), background = options.showBackground === !1 ? null : this._background, sprites = options.showStoryboard && this._storyboard !== null && this._storyboard.hasSprites, video = options.showVideo && this._storyboard !== null && this._storyboard.hasVideo, sb = sprites || video ? this._storyboard : null;
      this._storyboard?.syncVideo(timeMs, video && this.player.isPlaying, this.timeMapper.speed * options.userRate), sb !== null ? (sprites && sb.replacesBackground || background === null ? (ctx.fillStyle = "#000", ctx.fillRect(0, 0, LOGICAL_W3, LOGICAL_H3)) : this._blitBackdrop(this._ensureBackdrop(background, 0)), video && dim < 1 && sb.drawVideo(ctx, timeMs), sprites && (dim < 1 || sb.mustAlwaysBePresent) && sb.drawUnderlay(ctx, timeMs), dim > 0 && (ctx.fillStyle = `rgba(0, 0, 0, ${dim})`, ctx.fillRect(0, 0, LOGICAL_W3, LOGICAL_H3))) : background !== null ? this._blitBackdrop(this._ensureBackdrop(background, dim)) : (ctx.fillStyle = "#1a1a2e", ctx.fillRect(0, 0, LOGICAL_W3, LOGICAL_H3), ctx.fillStyle = `rgba(0, 0, 0, ${dim})`, ctx.fillRect(0, 0, LOGICAL_W3, LOGICAL_H3)), options.showKiai && drawKiai(ctx, this.beatmap, timeMs, LOGICAL_W3, LOGICAL_H3), this.replay.mode === 0 && options.editorSnapDivisor && drawSpatialGrid(ctx), beginEditorFrame(ctx), setEditorPointer(ctx, options.editorPointer), setEditorSelection(ctx, options.editorSelection), this._ruleset.draw(ctx, this._session, timeMs, options), setEditorPointer(ctx, void 0), setEditorSelection(ctx, void 0), sprites && sb.drawOverlay(ctx, timeMs, 1 - dim), this._ruleset.drawAboveStoryboard?.(ctx, this._session, timeMs, options), options.showJudgement && (drawScore(ctx, this._scoreFrames, timeMs, this.skin), drawHUD(ctx, this._accFrames, timeMs, this.skin), this.replay.mode !== 3 && this.replay.mode !== 2 && drawCombo(ctx, this._comboFrames, timeMs, this.skin)), options.showModIcons && drawModIcons(ctx, this._modIconRow), options.hudOverlay !== void 0 && options.hudOverlay(ctx, timeMs), options.showURBar && drawURBar(ctx, this._urTimeline, timeMs);
    }
  };

  // replayviewer-reference/src/storyboard/videoElementSource.ts
  var UNPLAYABLE_EXTENSIONS = /* @__PURE__ */ new Set([".avi", ".flv", ".wmv", ".mpg"]);
  function extensionOf2(path) {
    let dot = path.lastIndexOf(".");
    return dot < 0 ? "" : path.slice(dot).toLowerCase();
  }
  function probeVideoSupport(data, video) {
    let event = data?.layers.flatMap((l) => l.elements).find((e) => e.kind === "video");
    if (event === void 0) return { kind: "none" };
    let ext = extensionOf2(video?.path ?? event.path);
    return UNPLAYABLE_EXTENSIONS.has(ext) ? { kind: "unsupported", ext } : video === null ? { kind: "not-loaded" } : { kind: "playable" };
  }
  var RESYNC_MS = 100, PAUSED_SEEK_MS = 16, VideoElementSource = class {
    constructor(bytes, mime) {
      this.durationMs = null;
      this.frameWidth = 0;
      this.frameHeight = 0;
      this.failed = !1;
      this.seeking = !1;
      this.pendingSeekMs = null;
      this.rate = 1;
      this.disposed = !1;
      let el = document.createElement("video");
      el.muted = !0, el.playsInline = !0, el.preload = "auto", this.url = URL.createObjectURL(new Blob([bytes.slice()], { type: mime })), el.addEventListener("loadedmetadata", () => {
        this.durationMs = el.duration * 1e3, this.frameWidth = el.videoWidth, this.frameHeight = el.videoHeight;
      }), el.addEventListener("error", () => {
        this.failed = !0;
      }), el.addEventListener("seeked", () => {
        if (this.seeking = !1, this.pendingSeekMs !== null) {
          let t = this.pendingSeekMs;
          this.pendingSeekMs = null, this.seekTo(t);
        }
      }), el.src = this.url, this.el = el;
    }
    frameAt(videoMs) {
      let dur = this.durationMs;
      return this.failed || dur === null || videoMs < 0 || videoMs > dur ? null : this.el.readyState >= 2 ? this.el : null;
    }
    sync({ videoMs, playing, rate }) {
      let el = this.el, dur = this.durationMs;
      if (this.disposed || this.failed || dur === null) return;
      let inRange = videoMs >= 0 && videoMs <= dur, target = Math.max(0, Math.min(dur, videoMs)), drift = el.currentTime * 1e3 - target;
      if (playing && inRange) {
        if (rate !== this.rate) {
          this.rate = rate;
          try {
            el.playbackRate = rate;
          } catch {
          }
        }
        Math.abs(drift) > RESYNC_MS && this.seekTo(target), el.paused && el.play().catch(() => {
        });
      } else
        el.paused || el.pause(), Math.abs(drift) > PAUSED_SEEK_MS && this.seekTo(target);
    }
    dispose() {
      this.disposed || (this.disposed = !0, this.el.pause(), this.el.removeAttribute("src"), this.el.load(), URL.revokeObjectURL(this.url));
    }
    /** One seek in flight at a time; a newer target replaces the queued one. */
    seekTo(ms) {
      if (this.seeking) {
        this.pendingSeekMs = ms;
        return;
      }
      this.seeking = !0, this.el.currentTime = ms / 1e3;
    }
  };
  function mimeFor2(path) {
    return extensionOf2(path) === ".mov" ? "video/quicktime" : "video/mp4";
  }
  function createVideoElementSource(video) {
    return typeof document > "u" || typeof URL > "u" || typeof URL.createObjectURL != "function" ? null : new VideoElementSource(video.bytes, mimeFor2(video.path));
  }

  // replayviewer-reference/src/session.ts
  function resolveTaikoPippidonOwnership(base, selected) {
    let isPippidon = (k) => k.startsWith("pippidon"), stripPippidon = (skin) => {
      let hasPippidon = !1;
      for (let k of skin.images.keys())
        if (isPippidon(k)) {
          hasPippidon = !0;
          break;
        }
      if (!hasPippidon) return skin;
      let images = /* @__PURE__ */ new Map();
      for (let [k, v] of skin.images) isPippidon(k) || images.set(k, v);
      return { ...skin, images };
    }, selectedOwns = !1, selectedHasStub = !1;
    for (let [k, bmp] of selected.images)
      if (isPippidon(k) && (selectedHasStub = !0, !isBlankImage(bmp))) {
        selectedOwns = !0;
        break;
      }
    return selectedOwns ? { base: stripPippidon(base), selected } : selectedHasStub ? { base: stripPippidon(base), selected: stripPippidon(selected) } : { base, selected: stripPippidon(selected) };
  }
  function buildSkin(base, overlay, opts = {}) {
    let skinAssets = base, spinnerSource = base;
    if (overlay !== void 0) {
      let { base: pBase, selected: pSelected } = opts.mode === 1 ? resolveTaikoPippidonOwnership(base, overlay) : { base, selected: overlay };
      skinAssets = mergeSkinAssets(pBase, pSelected), spinnerSource = overlay;
    }
    let spinnerImages = /* @__PURE__ */ new Map();
    for (let [key, val] of spinnerSource.images)
      /^spinner-/i.test(key) && spinnerImages.set(key, val);
    return { ...skinAssets, spinnerImages };
  }
  async function createReplaySession(inputs) {
    let { canvas, audioContext } = inputs, replayData = inputs.replay, assets = inputs.beatmapSet, beatmapData = assets.beatmap, songBuffer = assets.songBuffer, background = assets.background, beatmapSounds = assets.beatmapSounds, modeName = ["osu!std", "taiko", "catch", "mania"];
    if (replayData.mode !== 0 && replayData.mode !== 1 && replayData.mode !== 2 && replayData.mode !== 3) {
      let rm = modeName[replayData.mode] ?? `mode ${replayData.mode}`;
      throw new Error(`This viewer does not support ${rm} replays yet.`);
    }
    if (beatmapData.mode !== 0 && beatmapData.mode !== 1 && beatmapData.mode !== 2 && beatmapData.mode !== 3) {
      let bm = modeName[beatmapData.mode] ?? `mode ${beatmapData.mode}`;
      throw new Error(`This viewer does not support ${bm} beatmaps yet.`);
    }
    if (beatmapData.mode === 1 && replayData.mode === 0)
      throw new Error("Beatmap/replay mode mismatch: a taiko beatmap cannot be played in osu!std.");
    if (beatmapData.mode === 3 && replayData.mode !== 3)
      throw new Error("Beatmap/replay mode mismatch: a mania beatmap requires a mania replay.");
    if (replayData.mode === 3 && beatmapData.mode !== 3)
      throw new Error("Beatmap/replay mode mismatch: mania replays on non-mania maps (converts) are not supported yet.");
    if (beatmapData.mode === 2 && replayData.mode !== 2)
      throw new Error("Beatmap/replay mode mismatch: a catch beatmap requires a catch replay.");
    if (replayData.mode === 2 && beatmapData.mode !== 2 && beatmapData.mode !== 0)
      throw new Error("Beatmap/replay mode mismatch: catch replays are only supported on catch maps or std\u2192catch converts.");
    let modDiff = computeModDifficulty(beatmapData, replayData);
    warmSliderPaths(beatmapData);
    let skinAssets = inputs.skin;
    warmSkinCaches(skinAssets);
    let rawMapDurationMs = 0;
    for (let frame of replayData.frames)
      frame.timeDelta >= 0 && (rawMapDurationMs += frame.timeDelta);
    let videoStatus = probeVideoSupport(assets.storyboard, assets.video), video = inputs.storyboard !== !1 && inputs.video !== !1 && videoStatus.kind === "playable" ? createVideoElementSource(assets.video) : null, storyboardInputs = inputs.storyboard !== !1 && assets.storyboard !== null ? { data: assets.storyboard, images: assets.storyboardImages, video: video === null ? null : { path: assets.video.path, source: video } } : null, introOffsetMs = 0, outroOffsetMs = 0, timeMapper = new TimeMapper(replayData.frames, introOffsetMs, outroOffsetMs, modDiff.speed), player = new Player(timeMapper.presentationDurationMs), lazerDefaultSounds = /* @__PURE__ */ new Map(), lazerModIcons = void 0, renderer = new Renderer(
      canvas,
      player,
      replayData,
      beatmapData,
      skinAssets,
      timeMapper,
      background,
      modDiff,
      void 0,
      inputs.pageZoom ?? 1,
      lazerModIcons,
      storyboardInputs
    );
    renderer.options.userRate = inputs.userRate ?? 1;
    let mode = replayData.mode === 1 ? 1 : replayData.mode === 3 ? 3 : replayData.mode === 2 ? 2 : 0, audioSync = new AudioSync({
      ctx: audioContext,
      songBuffer,
      skinSounds: inputs.skin.sounds,
      beatmapSounds,
      beatmapHitsounds: inputs.beatmapHitsounds ?? !0,
      hitResults: renderer.hitResults,
      beatmap: beatmapData,
      introOffsetMs,
      speed: modDiff.speed,
      isNC: modDiff.isNC,
      userRate: inputs.userRate ?? 1,
      mode,
      maniaSamples: renderer.maniaSamples,
      taikoGhostTaps: renderer.taikoGhostTaps,
      comboFrames: renderer.comboFrames,
      lazerDefaultSounds,
      storyboardSamples: storyboardInputs === null ? null : playableStoryboardSamples(storyboardInputs.data)
    });
    return {
      player,
      renderer,
      audioSync,
      timeMapper,
      beatmap: beatmapData,
      replay: replayData,
      modDiff,
      mode,
      introOffsetMs,
      speed: modDiff.speed,
      background,
      assets,
      videoStatus,
      video,
      destroy() {
        renderer.destroy(), audioSync.destroy(), video?.dispose();
      }
    };
  }

  // replayviewer-reference/src/utils/stacking.ts
  var STACK_DISTANCE = 3;
  function objectEndTime2(beatmap, obj) {
    if (obj.type === "slider") {
      let dur = slideDurationMs(beatmap, obj);
      return obj.time + dur * obj.slides;
    }
    return obj.type === "spinner" ? obj.endTime : obj.time;
  }
  var sliderEndCache = /* @__PURE__ */ new WeakMap();
  function sliderEndPos(slider) {
    if (slider.slides % 2 === 0) return { x: slider.x, y: slider.y };
    let cached = sliderEndCache.get(slider);
    if (cached) return cached;
    let path = sampleSlider(slider), end = path.length > 0 ? { x: path[path.length - 1].x, y: path[path.length - 1].y } : { x: slider.x, y: slider.y };
    return sliderEndCache.set(slider, end), end;
  }
  function applyStacking(beatmap, modDiff) {
    let objs = beatmap.hitObjects;
    if (objs.length !== 0) {
      for (let obj of objs)
        obj.type !== "spinner" && (obj.stackHeight = 0);
      beatmap.formatVersion >= 6 ? applyNewStacking(beatmap, modDiff) : applyOldStacking(beatmap, modDiff);
    }
  }
  function applyNewStacking(beatmap, modDiff) {
    let objs = beatmap.hitObjects, n = objs.length, stackThreshold = modDiff.preemptMs * beatmap.stackLeniency;
    for (let i2 = n - 1; i2 > 0; i2--) {
      let objI = objs[i2];
      if (objI.type !== "spinner" && objI.stackHeight === 0)
        if (objI.type === "circle") {
          let curI = i2;
          for (let j = curI - 1; j >= 0; j--) {
            let objJ = objs[j];
            if (objJ.type === "spinner") continue;
            let endTimeJ = objectEndTime2(beatmap, objJ);
            if (objs[curI].time - endTimeJ > stackThreshold) break;
            if (objJ.type === "slider") {
              let tail = sliderEndPos(objJ), cur2 = objs[curI], dx2 = tail.x - cur2.x, dy2 = tail.y - cur2.y;
              if (dx2 * dx2 + dy2 * dy2 < STACK_DISTANCE * STACK_DISTANCE) {
                let offset = cur2.stackHeight - objJ.stackHeight + 1;
                for (let k = j + 1; k <= i2; k++) {
                  let objK = objs[k];
                  if (objK.type === "spinner") continue;
                  let tdx = tail.x - objK.x, tdy = tail.y - objK.y;
                  tdx * tdx + tdy * tdy < STACK_DISTANCE * STACK_DISTANCE && (objK.stackHeight -= offset);
                }
                break;
              }
            }
            let cur = objs[curI], dx = objJ.x - cur.x, dy = objJ.y - cur.y;
            dx * dx + dy * dy < STACK_DISTANCE * STACK_DISTANCE && (objJ.stackHeight = cur.stackHeight + 1, curI = j);
          }
        } else {
          let curI = i2;
          for (let j = curI - 1; j >= 0; j--) {
            let objJ = objs[j];
            if (objJ.type === "spinner") continue;
            if (objs[curI].time - objJ.time > stackThreshold) break;
            let endPosJ = objJ.type === "slider" ? sliderEndPos(objJ) : { x: objJ.x, y: objJ.y }, cur = objs[curI], dx = endPosJ.x - cur.x, dy = endPosJ.y - cur.y;
            dx * dx + dy * dy < STACK_DISTANCE * STACK_DISTANCE && (objJ.stackHeight = cur.stackHeight + 1, curI = j);
          }
        }
    }
  }
  function applyOldStacking(beatmap, modDiff) {
    let objs = beatmap.hitObjects, n = objs.length, stackThreshold = modDiff.preemptMs * beatmap.stackLeniency;
    for (let i2 = 0; i2 < n; i2++) {
      let objI = objs[i2];
      if (objI.type === "spinner" || objI.stackHeight !== 0 && objI.type !== "slider") continue;
      let startTime = objectEndTime2(beatmap, objI), sliderStack = 0, iEndPos = objI.type === "slider" ? sliderEndPos(objI) : { x: objI.x, y: objI.y };
      for (let j = i2 + 1; j < n; j++) {
        let objJ = objs[j];
        if (objJ.type === "spinner") continue;
        if (objJ.time - startTime > stackThreshold) break;
        let dxStart = objJ.x - objI.x, dyStart = objJ.y - objI.y;
        if (dxStart * dxStart + dyStart * dyStart < STACK_DISTANCE * STACK_DISTANCE) {
          objI.stackHeight++, startTime = objectEndTime2(beatmap, objJ);
          continue;
        }
        if (objI.type === "slider") {
          let dxEnd = objJ.x - iEndPos.x, dyEnd = objJ.y - iEndPos.y;
          dxEnd * dxEnd + dyEnd * dyEnd < STACK_DISTANCE * STACK_DISTANCE && (sliderStack++, objJ.stackHeight -= sliderStack, startTime = objectEndTime2(beatmap, objJ));
        }
      }
    }
  }

  // replayviewer-reference/src/utils/autoReplay.ts
  function synthesizeAutoReplay(beatmap, beatmapHash, autoFrames, mods = 0) {
    let sorted = [...autoFrames].sort((a, b) => a.time - b.time), frames = new Array(sorted.length), prevTime = 0;
    for (let i2 = 0; i2 < sorted.length; i2++) {
      let f = sorted[i2];
      frames[i2] = { timeDelta: f.time - prevTime, x: f.x, y: f.y, keys: f.keys }, prevTime = f.time;
    }
    return {
      mode: beatmap.mode,
      gameVersion: 20240101,
      // stable-era (< 30000000) → stable judge/scoring path
      beatmapHash,
      username: "osu!",
      replayHash: "",
      count300: 0,
      count100: 0,
      count50: 0,
      countGeki: 0,
      countKatu: 0,
      countMiss: 0,
      score: 0,
      maxCombo: 0,
      perfect: !1,
      mods,
      lifebarGraph: "",
      timestamp: 0n,
      frames,
      replayId: 0n
    };
  }

  // replayviewer-reference/src/rulesets/std/autoGenerator.ts
  function seededRandom(seed) {
    let state = seed >>> 0 || 2654435769;
    return () => (state ^= state << 13, state ^= state >>> 17, state ^= state << 5, (state >>> 0) / 4294967296);
  }
  function stdTimingOffsets(beatmap, modDiff, seed) {
    let random = seededRandom(seed ^ 1374496523), cap = Math.max(0, Math.min(8, Math.floor(modDiff.hitWindow300 * 0.2) - 1));
    return beatmap.hitObjects.map((object, i2) => {
      if (object.type !== "circle") return 0;
      let previous = beatmap.hitObjects[i2 - 1], next = beatmap.hitObjects[i2 + 1], previousEnd = previous ? previous.type === "spinner" ? previous.endTime : previous.type === "slider" ? previous.time + slideDurationMs(beatmap, previous) * previous.slides : previous.time : -1 / 0, gap = Math.min(object.time - previousEnd, (next?.time ?? 1 / 0) - object.time), limit = Math.max(0, Math.min(cap, Math.floor(gap / 4)));
      return !limit || random() > 0.7 ? 0 : Math.round((random() * 2 - 1) * limit);
    });
  }
  var FRAME_STEP = 1e3 / 60, REACTION_TIME = 100, KEY_UP_DELAY = 50, MIN_FRAME_SEP_ALTERNATING = 266, SPIN_RADIUS = 50, SPIN_RATE = 0.05, SPINNER_CENTER_X3 = 256, SPINNER_CENTER_Y3 = 192, LEFT = 5, RIGHT = 10;
  function easeOut(t) {
    return t * t * (3 - 2 * t);
  }
  function easeIn(t) {
    return t * t;
  }
  function lastFrame(frames) {
    return frames[frames.length - 1];
  }
  function sliderBallPos2(path, timeMs, startTime, slideDur, slides) {
    let slideF = Math.max(0, Math.min(slides, (timeMs - startTime) / slideDur)), slideIdx = Math.min(Math.floor(slideF), slides - 1), frac = slideF - slideIdx;
    slideIdx % 2 === 1 && (frac = 1 - frac);
    let idx = frac * (path.length - 1), lo = Math.floor(idx), hi = Math.min(lo + 1, path.length - 1), f = idx - lo;
    return {
      x: path[lo].x + (path[hi].x - path[lo].x) * f,
      y: path[lo].y + (path[hi].y - path[lo].y) * f
    };
  }
  function moveToObject(frames, targetX, targetY, startTime, preemptMs, useIn, releaseTime, human = !1, flow, bendDirection = 1) {
    let lf = lastFrame(frames), { x: startX, y: startY } = lf, holdKeys = lf.keys, waitTime = startTime - Math.max(0, preemptMs - REACTION_TIME), fromTime = lf.time;
    if (waitTime > lf.time) {
      holdKeys !== 0 && releaseTime <= waitTime && (frames.push({ time: releaseTime, x: startX, y: startY, keys: 0 }), holdKeys = 0);
      let restStart = Math.max(lf.time, releaseTime);
      if (human && !holdKeys && waitTime - restStart > 1500) {
        let begin = restStart + 220 + 100 * bendDirection, end = Math.min(waitTime - 200, begin + 600 + 150 * bendDirection);
        for (let t = begin; t < end; t += FRAME_STEP) {
          let u = (t - begin) / (end - begin), e = easeOut(u + bendDirection * 0.4 * u * (1 - u));
          frames.push({ time: Math.trunc(t), x: startX + (256 - startX) * e, y: startY + (192 - startY) * e, keys: 0 });
        }
        startX = 256, startY = 192, frames.push({ time: Math.trunc(end), x: startX, y: startY, keys: 0 });
      }
      frames.push({ time: waitTime, x: startX, y: startY, keys: holdKeys }), fromTime = waitTime;
    }
    let dur = startTime - fromTime;
    if (dur <= 0) return;
    let ease = useIn ? easeIn : easeOut;
    for (let t = fromTime + FRAME_STEP; t < startTime; t += FRAME_STEP) {
      holdKeys !== 0 && t >= releaseTime && (holdKeys = 0);
      let sampledTime = human ? Math.trunc(t) : t, u = (sampledTime - fromTime) / dur, e = ease(human ? u + bendDirection * 0.4 * u * (1 - u) : u), arc = Math.sin(Math.PI * e), bend = human ? (bendDirection < 0 ? arc * arc : arc) * Math.min(32, Math.hypot(targetX - startX, targetY - startY) * 0.12) * bendDirection : 0, angle = Math.atan2(targetY - startY, targetX - startX) + Math.PI / 2, x2 = startX + (targetX - startX) * e + Math.cos(angle) * bend, y = startY + (targetY - startY) * e + Math.sin(angle) * bend;
      if (flow && fromTime === lf.time) {
        let u2 = (sampledTime - fromTime) / dur, u22 = u2 * u2, u3 = u22 * u2, a = 2 * u3 - 3 * u22 + 1, b = u3 - 2 * u22 + u2, c = -2 * u3 + 3 * u22, d = u3 - u22;
        x2 = a * startX + b * flow.from.x * dur + c * targetX + d * flow.to.x * dur, y = a * startY + b * flow.from.y * dur + c * targetY + d * flow.to.y * dur;
      }
      frames.push({
        time: Math.trunc(t),
        x: x2,
        y,
        keys: holdKeys
      });
    }
  }
  function followSlider(frames, beatmap, slider, bits2, radius, fx, fy, human = !1, variation = 0) {
    let path = sampleSlider(slider), slideDur = slideDurationMs(beatmap, slider), endTime = slider.time + slideDur * slider.slides, shift = slider.stackHeight * radius / 10, reach = radius * (slider.slides > 1 && slider.length <= radius * 2 && slideDur <= 250 ? 2 : 0.25 + 0.3 * variation), cursor = { x: lastFrame(frames).x, y: lastFrame(frames).y };
    function follow(time, frameTime) {
      let p = sliderBallPos2(path, time, slider.time, slideDur, slider.slides), ball = { x: fx(p.x) - shift, y: fy(p.y) - shift };
      if (human) {
        let dx = ball.x - cursor.x, dy = ball.y - cursor.y, distance = Math.hypot(dx, dy);
        distance > reach && (cursor.x += dx * (distance - reach) / distance, cursor.y += dy * (distance - reach) / distance);
      } else cursor = ball;
      frames.push({ time: frameTime, ...cursor, keys: bits2 });
    }
    for (let t = slider.time + FRAME_STEP; t < endTime; t += FRAME_STEP) {
      let sampledTime = human ? Math.trunc(t) : t;
      follow(sampledTime, Math.trunc(t));
    }
    return follow(endTime, endTime), endTime + KEY_UP_DELAY;
  }
  function spinSpinner(frames, spinner, bits2, startAngle) {
    let angle = startAngle, prevT = spinner.time, at = (a) => ({
      x: SPINNER_CENTER_X3 + Math.cos(a) * SPIN_RADIUS,
      y: SPINNER_CENTER_Y3 + Math.sin(a) * SPIN_RADIUS
    });
    for (let t = spinner.time + FRAME_STEP; t < spinner.endTime; t += FRAME_STEP) {
      angle += (t - prevT) * SPIN_RATE, prevT = t;
      let p = at(angle);
      frames.push({ time: Math.trunc(t), x: p.x, y: p.y, keys: bits2 });
    }
    angle += (spinner.endTime - prevT) * SPIN_RATE;
    let pEnd = at(angle);
    return frames.push({ time: spinner.endTime, x: pEnd.x, y: pEnd.y, keys: bits2 }), spinner.endTime + KEY_UP_DELAY + 1;
  }
  function generateStdAutoReplay(beatmap, modDiff, human = !1, options = {}) {
    let objs = beatmap.hitObjects;
    if (objs.length === 0) return [];
    let radius = modDiff.circleRadiusPx, fx = modDiff.flipX ? (x2) => 512 - x2 : (x2) => x2, fy = modDiff.flipY ? (y) => 384 - y : (y) => y, frames = [], seed = options.seed ?? 2654435769, random = seededRandom(seed), times = objs.map((obj, i2) => obj.time + (obj.type === "circle" ? options.timingOffsets?.[i2] ?? 0 : 0)), humanPoints = human ? objs.map((obj, i2) => {
      if (obj.type === "spinner") return null;
      let shift = obj.stackHeight * radius / 10, previous = objs[i2 - 1], dx = previous && previous.type !== "spinner" ? fx(obj.x) - fx(previous.x) : 1, dy = previous && previous.type !== "spinner" ? fy(obj.y) - fy(previous.y) : 0, distance = Math.hypot(dx, dy), angle = Math.atan2(dy, dx), gap = previous ? Math.max(60, (times[i2] - times[i2 - 1]) / modDiff.speed) : 1e3, stress = Math.min(1, distance / gap / 1.5), reach = radius * (0.12 + 0.16 * stress) * (random() * 2 - 1), side = radius * 0.12 * (random() * 2 - 1);
      return {
        x: fx(obj.x) - shift + Math.cos(angle) * reach - Math.sin(angle) * side,
        y: fy(obj.y) - shift + Math.sin(angle) * reach + Math.cos(angle) * side
      };
    }) : [], flowGap = Math.min(400, Math.max(0, modDiff.preemptMs - REACTION_TIME));
    function circleVelocity(index) {
      let previous = objs[index - 1], current = objs[index], next = objs[index + 1];
      if (previous?.type !== "circle" || current?.type !== "circle" || next?.type !== "circle") return { x: 0, y: 0 };
      let before = times[index] - times[index - 1], after = times[index + 1] - times[index];
      if (before <= 0 || after <= 0 || before > flowGap || after > flowGap) return { x: 0, y: 0 };
      let a = humanPoints[index - 1], b = humanPoints[index], c = humanPoints[index + 1], dx = c.x - a.x, dy = c.y - a.y, length = Math.hypot(dx, dy);
      if (!length) return { x: 0, y: 0 };
      let incoming = Math.hypot(b.x - a.x, b.y - a.y), outgoing = Math.hypot(c.x - b.x, c.y - b.y), alignment = incoming && outgoing ? ((b.x - a.x) * (c.x - b.x) + (b.y - a.y) * (c.y - b.y)) / (incoming * outgoing) : 0, speed = 0.9 * Math.min(incoming / before, outgoing / after) * Math.sqrt(Math.max(0, (1 + alignment) / 2));
      return { x: dx / length * speed, y: dy / length * speed };
    }
    frames.push({ time: times[0] - 1500, x: 256, y: 500, keys: 0 });
    let buttonIndex = 0, prevStartTime = -1 / 0, releaseTime = -1 / 0;
    for (let i2 = 0; i2 < objs.length; i2++) {
      let obj = objs[i2], startTime = times[i2];
      i2 > 0 && startTime - prevStartTime < MIN_FRAME_SEP_ALTERNATING ? buttonIndex++ : buttonIndex = 0, prevStartTime = startTime;
      let targetX, targetY, spinnerStartAngle = 0, isSpinner = obj.type === "spinner";
      if (isSpinner) {
        let lf2 = lastFrame(frames), dx = lf2.x - SPINNER_CENTER_X3, dy = lf2.y - SPINNER_CENTER_Y3;
        spinnerStartAngle = dx === 0 && dy === 0 ? 0 : Math.atan2(dy, dx), targetX = SPINNER_CENTER_X3 + Math.cos(spinnerStartAngle) * SPIN_RADIUS, targetY = SPINNER_CENTER_Y3 + Math.sin(spinnerStartAngle) * SPIN_RADIUS;
      } else {
        let o = obj, shift = o.stackHeight * radius / 10;
        targetX = fx(o.x) - shift, targetY = fy(o.y) - shift, human && (targetX = humanPoints[i2].x, targetY = humanPoints[i2].y);
      }
      let previous = objs[i2 - 1], gap = previous ? startTime - times[i2 - 1] : 1 / 0, flow = human && obj.type === "circle" && previous?.type === "circle" && gap > 0 && gap <= flowGap ? { from: circleVelocity(i2 - 1), to: circleVelocity(i2) } : void 0;
      moveToObject(frames, targetX, targetY, startTime, modDiff.preemptMs, isSpinner, releaseTime, human, flow, human ? random() * 2 - 1 : 1);
      let bits2 = buttonIndex % 2 === 0 ? LEFT : RIGHT;
      (lastFrame(frames).keys & bits2) !== 0 && (bits2 = bits2 === LEFT ? RIGHT : LEFT), frames.push({ time: startTime, x: targetX, y: targetY, keys: bits2 }), obj.type === "circle" ? releaseTime = startTime + KEY_UP_DELAY : obj.type === "slider" ? releaseTime = followSlider(frames, beatmap, obj, bits2, radius, fx, fy, human, human ? random() : 0) : releaseTime = spinSpinner(frames, obj, bits2, spinnerStartAngle);
    }
    let lf = lastFrame(frames);
    return frames.push({ time: releaseTime, x: lf.x, y: lf.y, keys: 0 }), frames;
  }

  // replayviewer-reference/src/rulesets/taiko/autoGenerator.ts
  var LEFT_CENTRE = 1, LEFT_RIM = 2, RIGHT_CENTRE = 4, RIGHT_RIM = 8, KEY_UP_DELAY2 = 50, SWELL_HIT_SPEED = 50, SWELL_CYCLE = [LEFT_CENTRE, LEFT_RIM, RIGHT_CENTRE, RIGHT_RIM];
  function hitBits(hit, hitButton) {
    return hit.isRim ? hit.isStrong ? LEFT_RIM | RIGHT_RIM : hitButton ? LEFT_RIM : RIGHT_RIM : hit.isStrong ? LEFT_CENTRE | RIGHT_CENTRE : hitButton ? LEFT_CENTRE : RIGHT_CENTRE;
  }
  function generateTaikoAutoReplay(beatmap, _modDiff) {
    let objects2 = convertBeatmapToTaiko(beatmap);
    if (objects2.length === 0) return [];
    let frames = [], press = (time, keys2) => {
      frames.push({ time, x: 0, y: 0, keys: keys2 });
    }, hitButton = !0;
    press(objects2[0].time - 1e3, 0);
    for (let i2 = 0; i2 < objects2.length; i2++) {
      let h = objects2[i2], endTime = h.kind === "hit" ? h.time : h.endTime;
      if (h.kind === "hit")
        press(h.time, hitBits(h, hitButton));
      else if (h.kind === "drumroll")
        for (let tickTime of h.tickTimes)
          tickTime > h.endTime || (press(tickTime, hitButton ? LEFT_CENTRE : RIGHT_CENTRE), hitButton = !hitButton);
      else {
        let req = h.requiredHits, hitRate = Math.min(SWELL_HIT_SPEED, (h.endTime - h.time) / req);
        for (let count = 0; count < req; count++)
          press(h.time + count * hitRate, SWELL_CYCLE[count % 4]);
      }
      let next = objects2[i2 + 1], delay = next === void 0 || next.time > endTime + KEY_UP_DELAY2 ? KEY_UP_DELAY2 : (next.time - endTime) * 0.9;
      press(endTime + delay, 0), hitButton = !hitButton;
    }
    return frames;
  }

  // replayviewer-reference/src/rulesets/mania/autoGenerator.ts
  var RELEASE_DELAY = 20, endTimeOf2 = (o) => o.kind === "note" ? o.time : o.endTime, startTimeOf = (o) => o.kind === "note" ? o.time : o.startTime;
  function generateManiaAutoReplay(beatmap, modDiff) {
    let { objects: objects2, totalColumns } = convertBeatmapToMania(beatmap, modDiff);
    if (objects2.length === 0) return [];
    let byColumn = Array.from({ length: totalColumns }, () => []);
    for (let o of objects2) byColumn[o.column]?.push(o);
    let points = [];
    for (let col of byColumn)
      for (let i3 = 0; i3 < col.length; i3++) {
        let obj = col[i3], next = col[i3 + 1], endTime = endTimeOf2(obj), delay = next === void 0 || startTimeOf(next) > endTime + RELEASE_DELAY ? RELEASE_DELAY : (startTimeOf(next) - endTime) * 0.9;
        points.push({ time: startTimeOf(obj), column: obj.column, press: !0 }), points.push({ time: endTime + delay, column: obj.column, press: !1 });
      }
    points.sort((a, b) => a.time - b.time);
    let frames = [], mask = 0, i2 = 0;
    for (; i2 < points.length; ) {
      let t = points[i2].time;
      for (; i2 < points.length && points[i2].time === t; ) {
        let p = points[i2];
        p.press ? mask |= 1 << p.column : mask &= ~(1 << p.column), i2++;
      }
      frames.push({ time: t, x: mask, y: 0, keys: 0 });
    }
    return frames;
  }

  // replayviewer-reference/src/rulesets/catch/autoGenerator.ts
  var CENTER_X = 256, BASE_DASH_SPEED2 = 1, BASE_WALK_SPEED = 0.5;
  function generateCatchAutoReplay(objects2, modDiff) {
    if (objects2.length === 0) return [];
    let frames = [], addFrame = (time, x2, dashing = !1) => {
      frames.push({ time, x: x2, y: 0, keys: dashing ? 1 : 0 });
    }, halfCatcherWidth = Math.fround(calculateCatchWidth(modDiff.cs) * 0.5), lastPosition = CENTER_X, lastTime = 0;
    for (let h of objects2) {
      let effX = h.effectiveX, positionChange = Math.abs(lastPosition - effX), timeAvailable = h.startTime - lastTime;
      if (timeAvailable < 0) continue;
      let speedRequired = positionChange === 0 ? 0 : positionChange / timeAvailable, dashRequired = speedRequired > BASE_WALK_SPEED, impossibleJump = speedRequired > BASE_DASH_SPEED2;
      if (lastPosition - halfCatcherWidth < effX && lastPosition + halfCatcherWidth > effX) {
        lastTime = h.startTime, addFrame(h.startTime, lastPosition);
        continue;
      }
      if (impossibleJump)
        addFrame(h.startTime, effX);
      else if (h.hyperDash)
        addFrame(h.startTime - timeAvailable, lastPosition), addFrame(h.startTime, effX);
      else if (dashRequired) {
        let timeAtDashSpeed = (positionChange / BASE_WALK_SPEED - timeAvailable) / 2, amount = Math.fround(Math.fround(timeAtDashSpeed) / timeAvailable), midPosition = Math.fround(lastPosition + (effX - lastPosition) * amount);
        addFrame(h.startTime - timeAvailable + 1, lastPosition, !0), addFrame(h.startTime - timeAvailable + timeAtDashSpeed, midPosition), addFrame(h.startTime, effX);
      } else {
        let timeBefore = positionChange / BASE_WALK_SPEED;
        addFrame(h.startTime - timeBefore, lastPosition), addFrame(h.startTime, effX);
      }
      lastTime = h.startTime, lastPosition = effX;
    }
    return frames;
  }

  // replayviewer-reference/src/parsers/PreviewSkinLoader.ts
  var previewSkinLimit = 64 * 1024 * 1024, expandedLimit = 96 * 1024 * 1024, pixelLimit = 64 * 1024 * 1024, keys = {
    General: /^(Name|Version|AllowSliderBallTint|AnimationFramerate)$/,
    Colours: /^(Combo[1-9]\d?|SliderBorder|SliderTrackOverride)$/,
    Fonts: /^(HitCirclePrefix|HitCircleOverlap|ScorePrefix|ComboPrefix)$/,
    Mania: /^(Keys|HitPosition|ColumnWidth|ColumnSpacing|ColumnLineWidth|BarlineHeight|JudgementLine|KeysUnderNotes|UpsideDown|LightPosition|ScorePosition|ComboPosition|NoteBodyStyle|WidthForNoteHeightScale|LightFramePerSecond|ColourColumnLine|ColourJudgementLine|Colour[1-9]\d?|ColourLight[1-9]\d?|(?:NoteImage\d+(?:H|L|T)?|KeyImage\d+D?)|Stage(?:Hint|Light|Left|Right)|Lighting[NL])$/
  };
  function safePath(name) {
    let path = name.replace(/\\/g, "/");
    if (/^[a-z][a-z0-9+.-]*:|^\/|[\x00-\x1f]/i.test(path) || path.split("/").some((part) => part === ".." || part === ".")) throw Error("The skin contains an unsafe path.");
    return path.toLowerCase();
  }
  function previewSkinConfig(text) {
    if (text === void 0) return { config: { ...parseSkinIni(""), version: "latest" }, warnings: [] };
    let accepted = [], ignored = /* @__PURE__ */ new Set(), extras = [], extra, section = "";
    for (let raw of text.replace(/^\uFEFF/, "").split(/\r?\n/)) {
      let line = raw.replace(/\s+\/\/.*$/, "").trim();
      if (!line || line.startsWith("//") || line.startsWith(";")) continue;
      if (line.startsWith("[")) {
        section = /^\[([^\]]+)\]$/.exec(line)?.[1] || "", accepted.push(line), extra = section === "Mania" ? { keys: 0, flips: {}, bodies: [] } : void 0, extra && extras.push(extra);
        continue;
      }
      let colon = line.indexOf(":");
      if (colon < 0) continue;
      let key = line.slice(0, colon).trim(), value = line.slice(colon + 1).trim();
      if (extra) {
        let flip = /^(Key|Note)FlipWhenUpsideDown(\d{1,2})?([HLT])?$/.exec(key), body = /^NoteBodyStyle(\d{1,2})$/.exec(key);
        if (flip) {
          if (!/^[01]$/.test(value)) throw Error("Flip settings must be 0 or 1.");
          extra.flips[flip[1].toLowerCase() + (flip[2] ?? "*") + (flip[3] ?? "")] = value === "1";
          continue;
        }
        if (body) {
          if (!/^[012]$/.test(value)) throw Error("NoteBodyStyle must be 0, 1 or 2.");
          extra.bodies[+body[1]] = [0, 2, 3][+value];
          continue;
        }
        key === "Keys" && (extra.keys = +value);
      }
      if (!keys[section]?.test(key)) {
        ignored.add(key);
        continue;
      }
      if (/Prefix$|^(NoteImage|KeyImage|Stage|Lighting)/.test(key) && safePath(value), key === "Keys" && (!/^\d+$/.test(value) || +value < 1 || +value > 18)) throw Error("Preview skins support mania sections from 1K to 18K.");
      if (key === "NoteBodyStyle" && !/^[012]$/.test(value)) throw Error("NoteBodyStyle must be 0, 1 or 2.");
      accepted.push(key + ": " + (key === "NoteBodyStyle" ? ["0", "2", "3"][+value] : value));
    }
    let config = parseSkinIni(accepted.join(`
`));
    for (let section2 of config.maniaSections) {
      if (section2.columnWidth?.some((width) => !Number.isFinite(width) || width < 1 || width > 512)) throw Error("Mania column widths must be between 1 and 512.");
      if (section2.widthForNoteHeightScale !== void 0 && (section2.widthForNoteHeightScale < 1 || section2.widthForNoteHeightScale > 512)) throw Error("Mania note height scaling must be between 1 and 512.");
    }
    if (config.version === "latest" || parseFloat(config.version) >= 2.5) {
      let valid = extras.filter((section2) => section2.keys > 0);
      config.maniaSections.forEach((section2, index) => {
        section2.upscrollFlips = valid[index]?.flips, section2.bodyStyles = valid[index]?.bodies, section2.noteBodyStyle ??= 2;
      });
    } else for (let section2 of config.maniaSections) section2.noteBodyStyle = void 0;
    return { config, warnings: ignored.size ? ["Some skin.ini settings are not used by this preview (" + ignored.size + ")."] : [] };
  }
  function legacyHoldStrip(data) {
    let view = new DataView(data.buffer, data.byteOffset, data.byteLength);
    if (data.length < 10 || view.getUint32(0) !== 1229531648) return;
    let dir = view.getUint32(4, !0);
    if (dir > data.length - 2) return;
    let count = view.getUint16(dir, !0);
    if (count > 128 || dir + 2 + count * 12 + 4 > data.length) return;
    let tags = /* @__PURE__ */ new Map(), rgba8 = !1;
    for (let i2 = 0; i2 < count; i2++) {
      let pos = dir + 2 + 12 * i2, tag = view.getUint16(pos, !0), type = view.getUint16(pos + 2, !0), length = view.getUint32(pos + 4, !0), value = view.getUint32(pos + 8, !0);
      tag === 258 && type === 3 && length === 4 && value <= data.length - 8 ? rgba8 = [0, 2, 4, 6].every((offset2) => view.getUint16(value + offset2, !0) === 8) : length === 1 && (type === 3 || type === 4) && tags.set(tag, type === 3 ? view.getUint16(pos + 8, !0) : value);
    }
    let width = tags.get(256), height = tags.get(257), offset = tags.get(273), alpha = tags.get(338);
    if (!(!width || !height || offset === void 0 || !rgba8 || alpha !== 1 && alpha !== 2 || tags.get(259) !== 1 || tags.get(262) !== 2 || tags.get(277) !== 4 || (tags.get(274) ?? 1) !== 1 || (tags.get(284) ?? 1) !== 1 || (tags.get(278) ?? height) < height || tags.get(279) !== width * height * 4 || offset + width * height * 4 > data.length))
      return { width, height, offset, associatedAlpha: alpha === 1 };
  }
  async function loadPreviewSkin(buffer) {
    let bytes = new Uint8Array(buffer);
    if (bytes.length > previewSkinLimit || bytes[0] !== 80 || bytes[1] !== 75) throw Error("Choose a readable .osk up to 64 MB.");
    let count = 0, expanded = 0, seen = /* @__PURE__ */ new Set(), files = {}, unzip = new Unzip((file) => {
      let name = safePath(file.name);
      if (++count > 4096) throw Error("This skin contains too many files (limit 4,096).");
      if (seen.has(name)) throw Error("This skin has conflicting file paths.");
      if (seen.add(name), !/\.png$/.test(name) && name !== "skin.ini") return;
      let limit = name === "skin.ini" ? 256 * 1024 : 32 * 1024 * 1024;
      if ((file.originalSize ?? 0) > limit) throw Error("The expanded skin is too large.");
      let length = 0, chunks = [];
      file.ondata = (error, data, final) => {
        if (error) throw error;
        if (length += data.length, expanded += data.length, length > limit || expanded > expandedLimit) throw Error("The expanded skin is too large.");
        if (chunks.push(data), final) {
          if (file.originalSize !== void 0 && length !== file.originalSize) throw Error("The skin archive has inconsistent file sizes.");
          let bytes2 = new Uint8Array(length), offset = 0;
          for (let chunk of chunks)
            bytes2.set(chunk, offset), offset += chunk.length;
          files[name] = bytes2;
        }
      }, file.start();
    });
    unzip.register(UnzipInflate);
    for (let offset = 0; offset < bytes.length; offset += 4096)
      unzip.push(bytes.subarray(offset, offset + 4096), offset + 4096 >= bytes.length), offset && offset % (256 * 1024) === 0 && await new Promise((resolve) => setTimeout(resolve, 0));
    if (!seen.has("skin.ini") && [...seen].some((name) => name.endsWith("/skin.ini"))) throw Error("The skin.ini must be at the archive root. Export the skin as .osk first.");
    let normalized = Object.entries(files).map(([name, data]) => [safePath(name), data]);
    if (normalized.reduce((total, [, data]) => total + data.byteLength, 0) > expandedLimit) throw Error("The expanded skin is too large.");
    let ini = normalized.find(([name]) => name === "skin.ini"), { config, warnings } = previewSkinConfig(ini ? new TextDecoder().decode(ini[1]) : void 0), referenced = /* @__PURE__ */ new Set([config.hitCirclePrefix, config.scorePrefix, config.comboPrefix]), holdPieces = /* @__PURE__ */ new Set();
    for (let section of config.maniaSections)
      for (let [key, value] of Object.entries(section.imageLookups)) {
        let stem = value.toLowerCase().replace(/\.png$/, "").replace(/@2x$/, "");
        section.imageLookups[key] = stem, referenced.add(stem), /^noteimage\d+[hlt]$/.test(key) && holdPieces.add(stem);
      }
    let used = (name) => {
      let stem = name.replace(/(?:@2x)?\.png$/, "");
      return /^(?:hitcircle|approachcircle|cursor|slider|reversearrow|followpoint|spinner-|default-|score-|combo-|hit(?:0|50|100|300)|pippidon|taiko|fruit-|mania-|lighting[ln])/.test(stem) || [...referenced].some((prefix) => stem === prefix || stem.startsWith(prefix + "-"));
    }, images = /* @__PURE__ */ new Map(), pixels = 0;
    try {
      for (let [name, data] of [...normalized].sort(([a], [b]) => Number(b.endsWith("@2x.png")) - Number(a.endsWith("@2x.png")))) {
        if (!name.endsWith(".png") || !used(name) || !name.endsWith("@2x.png") && images.has(name.replace(/\.png$/, "@2x.png"))) continue;
        let stem = name.replace(/(?:@2x)?\.png$/, "").replace(/-\d+$/, ""), holdPiece = holdPieces.has(stem) || /^mania-note[12s][hlt]$/.test(stem), view = new DataView(data.buffer, data.byteOffset, data.byteLength), png = data.length >= 24 && view.getBigUint64(0) === 0x89504e470d0a1a0an, strip = !png && holdPiece ? legacyHoldStrip(data) : void 0;
        if (!png && !strip) {
          warnings.push("An unsupported or malformed image was skipped.");
          continue;
        }
        let w = strip?.width ?? view.getUint32(16), h = strip?.height ?? view.getUint32(20);
        if (!w || !h || w > 32768 || h > (holdPiece && w <= 512 ? 65535 : 32768) || (pixels += w * h) > pixelLimit) throw Error("Skin gameplay images exceed the 256 MB decoded-image budget.");
        let image;
        try {
          if (strip) {
            let rgba = new Uint8ClampedArray(w * h * 4);
            if (rgba.set(data.subarray(strip.offset, strip.offset + rgba.length)), strip.associatedAlpha)
              for (let i2 = 0; i2 < rgba.length; i2 += 4) {
                let alpha = rgba[i2 + 3];
                if (alpha > 0 && alpha < 255)
                  for (let c = 0; c < 3; c++) rgba[i2 + c] = rgba[i2 + c] * 255 / alpha;
              }
            image = await createImageBitmap(new ImageData(rgba, w, h));
          } else image = await createImageBitmap(new Blob([data], { type: "image/png" }));
        } catch {
          warnings.push("An unreadable image was skipped.");
          continue;
        }
        if (image.width !== w || image.height !== h)
          throw image.close(), Error("The skin image dimensions are inconsistent.");
        images.set(name, image);
      }
      if (!images.size) throw Error("No usable PNG skin images were found.");
      return { skin: { images, sounds: /* @__PURE__ */ new Map(), spinnerImages: /* @__PURE__ */ new Map(), config }, warnings: [...new Set(warnings)] };
    } catch (error) {
      for (let image of images.values()) image.close();
      throw error;
    }
  }

  // replayviewer-reference/src/modding-preview.ts
  function buildSkin2(base, overlay, options = {}) {
    let skin = buildSkin(base, overlay, options);
    return { ...skin, spinnerImages: new Map([...skin.images].filter(([name]) => /^spinner-/i.test(name))) };
  }
  var archiveLimit = 160 * 1024 * 1024;
  function openArchive(buffer) {
    let bytes = new Uint8Array(buffer);
    if (bytes.length > archiveLimit || bytes[0] !== 80 || bytes[1] !== 75)
      throw Error("Choose a readable beatmap archive (.osz, up to 160 MB).");
    let expanded = 0, entries = 0, files = unzipSync(bytes, { filter: (entry) => {
      if (++entries > 2e4) throw Error("This archive contains too many files.");
      if (!/\.(osu|osb|png|jpe?g|bmp|gif|webp|wav|mp3|ogg|opus|m4a|mp4|webm|avi|mpg|mpeg|mkv|mov)$/i.test(entry.name)) return !1;
      let limit = /\.(osu|osb)$/i.test(entry.name) ? 4 * 1024 * 1024 : archiveLimit;
      if (entry.originalSize > limit || (expanded += entry.originalSize) > 320 * 1024 * 1024)
        throw Error("The expanded beatmap archive is too large.");
      return !0;
    } });
    if (!Object.keys(files).some((name) => /\.osu$/i.test(name))) throw Error("The archive has no .osu difficulties.");
    return files;
  }
  async function loadPreviewMedia(files, mapBytes, audioContext) {
    if (!files) return {
      songBuffer: null,
      background: null,
      beatmapSounds: /* @__PURE__ */ new Map(),
      storyboard: null,
      storyboardImages: /* @__PURE__ */ new Map(),
      video: null
    };
    let assets = await loadBeatmapSet(files, md5(mapBytes), audioContext, void 0, {
      storyboard: !0,
      video: !0,
      storyboardBitmapBudgetBytes: 100 * 1024 * 1024
    }), { audioBuffer: songBuffer, background, beatmapSounds, storyboard, storyboardImages, video } = assets;
    return { songBuffer, background, beatmapSounds, storyboard, storyboardImages, video };
  }
  async function createPreview(canvas, audioContext, media, mapBytes, skin, mods, options = {}) {
    let hash = md5(mapBytes), beatmap = parseBeatmap(new TextDecoder().decode(mapBytes));
    beatmap.rawOsu = mapBytes;
    let length = beatmap.hitObjects.length + beatmap.maniaHolds.length;
    if (!length) throw Error("This difficulty has no objects to preview.");
    if (length > 8e4) throw Error("This difficulty is too large to animate in the browser.");
    let replay = synthesizeAutoReplay(beatmap, hash, [], mods), difficulty = computeModDifficulty(beatmap, replay), frames, visualFrames;
    switch (beatmap.mode) {
      case 0:
        if (applyStacking(beatmap, difficulty), options.humanAutoplay === !0) {
          let seed = parseInt(hash.slice(0, 8), 16), timingOffsets = stdTimingOffsets(beatmap, difficulty, seed);
          frames = generateStdAutoReplay(beatmap, difficulty, !1, { seed, timingOffsets }), visualFrames = generateStdAutoReplay(beatmap, difficulty, !0, { seed, timingOffsets });
        } else frames = generateStdAutoReplay(beatmap, difficulty);
        break;
      case 1:
        frames = generateTaikoAutoReplay(beatmap, difficulty);
        break;
      case 2: {
        let objects2 = convertBeatmapToCatch(beatmap, difficulty);
        applyPositionOffsets(objects2, beatmap, difficulty), frames = generateCatchAutoReplay(objects2, difficulty);
        break;
      }
      case 3:
        frames = generateManiaAutoReplay(beatmap, difficulty);
        break;
      default:
        throw Error("This .osu file has an unsupported game mode.");
    }
    let last = frames.at(-1);
    last && frames.push({ ...last, time: Math.max(last.time + 1200, (media.songBuffer?.duration ?? 0) * 1e3), keys: 0 });
    let session = await createReplaySession({
      canvas,
      audioContext,
      replay: synthesizeAutoReplay(beatmap, hash, frames, mods),
      skin,
      beatmapSet: { ...media, beatmap }
    });
    return visualFrames && (session.renderer.options.previewCursorReplay = synthesizeAutoReplay(beatmap, hash, visualFrames, mods)), session.renderer.options.showJudgement = !1, session.renderer.options.showKiai = !globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches, session.renderer.options.showKeyOverlay = !1, session.renderer.options.previewTapHoldMs = 80, session.renderer.options.showURBar = !1, session.renderer.options.showModIcons = !1, session.renderer.options.backgroundDim = 0.53, session.renderer.options.modHidden = difficulty.isHD, session.audioSync.setSongVolume(0.7), session.audioSync.setEffectsVolume(0.38), session;
  }
  return __toCommonJS(modding_preview_exports);
})();
window.KmhPreviewEngine = KmhPreviewEngine;
