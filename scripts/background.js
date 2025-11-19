(() => {
    var e = [, (e, t, r) => {
        const n = r(2);
        e.exports = function () {
            return {
                t() {
                    let e = this;
                    chrome.runtime.onMessage.addListener((function (t, r, o) {
                        if (t && t.title) {
                            switch (t.title) {
                                case "getReelsInfo":
                                    n.i(t, o);
                                    break;
                                case "getReelsInfoByPk":
                                    n.u(t, o);
                                    break;
                                case "getAudioInfo":
                                    n._(t, o);
                                    break;
                                case "reelInfoPK":
                                    n.l(t.shortcode, o, r.tab.id);
                                    break;
                                case "saveMediaInfo":
                                    n.h(t.data, o);
                                    break;
                                case "downloadFile":
                                    const i = t.options || t;
                                    e.m(i, o);
                                    break;
                                case "startOffscreen":
                                    chrome.offscreen.createDocument({
                                        url: "../html/offscreen.html",
                                        reasons: ["BLOBS", "WORKERS"],
                                        justification: "Integrate the FFmpeg JS library within the service worker to perform audio and video merging operations, and generate a Blob URL by utilizing the ArrayBuffer representation of the resulting video data."
                                    }).then((function (e) {
                                        chrome.runtime.sendMessage({
                                            action: "start",
                                            target: "offscreen",
                                            process_id: self.process_id,
                                            data: t.data
                                        }, o)
                                    }));
                                default:
                                    return
                            }
                            return !0
                        }
                    }))
                },
                m(e, t) {
                    if (!e || !e.url) return t({
                        err: "no_opts"
                    });
                    let r = {
                        url: e.url
                    };
                    // Only add filename if it exists and is valid
                    if (e.filename && e.filename.trim()) {
                        r.filename = e.filename;
                    }
                    chrome.downloads.download(r, (r => {
                        if (r) return t({
                            ok: !0
                        });
                        chrome.downloads.download({
                            url: e.url
                        }, (e => t({
                            ok: !0
                        })))
                    }))
                },
                $() {
                    chrome.action.onClicked.addListener((function () {
                        chrome.tabs.create({
                            url: "https://www.instagram.com/reels/"
                        })
                    }))
                },
                p() {
                    chrome.tabs.onUpdated.addListener((function (e, t, r) {
                        if (r.url && r.url.includes("instagram") && t.url) {
                            let r = t.url.match(/(?<=\/reels\/).[^\/]+(?=\/$)/);
                            if (r = r && r[0] || null, r) return chrome.tabs.sendMessage(e, {
                                message: "reels_feed_scroll",
                                url: t.url,
                                shortcode: r
                            }, (function () {
                                if (chrome.runtime.lastError) return null
                            }))
                        }
                        return !0
                    }))
                },
                P() {
                    chrome.runtime.onConnect.addListener((function (e) {
                        e.sender.id === chrome.runtime.id && 0 === e.name.indexOf("offscreen") && e.onMessage.addListener((function (e, t) {
                            "stream_download_step" === e.action && (e.details.percents, (e.details.failed || e.details.done) && chrome.tabs.query({}, (function (e) {
                                for (let t of e) chrome.tabs.sendMessage(t.id, {
                                    message: "success_download"
                                });
                                chrome.offscreen.closeDocument()
                            })))
                        }))
                    }))
                }
            }
        }()
    }, (e, t, r) => {
        const n = r(3),
            o = r(4);
        e.exports = function () {
            return {
                I: [],
                i(e, t) {
                    o.i(e, t)
                },
                u(e, t) {
                    o.u(e, t)
                },
                _(e, t) {
                    o._(e, t)
                },
                k: function (e, t) {
                    return new Promise((r => {
                        let o, i, s = e.items && e.items[0] || null;
                        if (!s) return r(null);
                        let u = s.video_versions.sort(n.v);
                        o = u && u[0] && u[0].url || null;
                        let a = u[0].bandwidth,
                            c = u[0].width,
                            _ = !1;
                        i = s.image_versions2.candidates.sort(n.v), i = i && i[0] && i[0].url || null;
                        let l, f = null,
                            h = null,
                            d = null,
                            m = s.clips_metadata && s.clips_metadata.original_sound_info || null;
                        if (m || (m = s.clips_metadata && s.clips_metadata.music_info.music_asset_info || null), !m) return r(null);
                        l = m.progressive_download_url || m.web_30s_preview_download_url || null, f = l, h = m.original_audio_title || m.title || n.S(), d = m.ig_artist && m.ig_artist.username || m.ig_username || n.S(), n.R({
                            title: "parse_xml",
                            data: s.video_dash_manifest
                        }, t).then((e => {
                            let t = this.M(e.MPD.Period.AdaptationSet);
                            return (parseInt(c) < parseInt(t.width) || parseInt(c) === parseInt(t.width) && parseInt(a) < parseInt(t.bandwidth)) && (l = t.audioSrc, o = t.videoSrc, _ = !0), r({
                                videoSrc: o,
                                audioSrc: l,
                                audioSrcFull: f,
                                audioFileName: `${d}_${h}`,
                                thumb: i,
                                isToMerge: _,
                                userName: s.owner && s.owner.username || n.S()
                            })
                        }))
                    }))
                },
                M(e) {
                    if (!Array.isArray(e)) throw new Error("Input must be array");
                    const t = e.filter((e => "video" === e.contentType)).flatMap((e => e.Representation));
                    if (0 === t.length) throw new Error("No video tracks found");
                    t.sort(((e, t) => {
                        const r = Number(e.width || e.bandwidth || 0),
                            n = void 0;
                        return Number(t.width || t.bandwidth || 0) - r
                    }));
                    const r = t[0],
                        n = r.bandwidth,
                        o = r.width,
                        i = r.BaseURL && r.BaseURL["#text"],
                        s = e.find((e => "audio" === e.contentType));
                    let u = null;
                    return s && s.Representation && s.Representation.BaseURL && (u = s.Representation.BaseURL["#text"]), {
                        width: o,
                        bandwidth: n,
                        videoSrc: i,
                        audioSrc: u
                    }
                },
                l(e, t, r) {
                    let i = this,
                        s = n.A(e);
                    o.u({
                        pk: s
                    }, (e => {
                        if (!e || e.err) return t(null);
                        i.k(e, r).then(t)
                    }))
                },
                F(e) {
                    let t = this;
                    return new Promise(((r, n) => {
                        o.i({
                            shortcode: e
                        }, (e => !e || e.err ? n() : t.k(e)))
                    }))
                },
                O: e => new Promise(((t, r) => {
                    o._({
                        audio_id: e
                    }, (e => {
                        if (!e || e.err) return r();
                        let o = e.metadata.music_info || e.metadata.original_sound_info || null;
                        if (!o) return r("no_data");
                        let i = o.music_asset_info && o.music_asset_info.progressive_download_url || o.progressive_download_url || null;
                        if (!i) return r("no_audio");
                        t({
                            url: i,
                            name: o.music_asset_info && o.music_asset_info.title || o.original_media_id || n.S()
                        })
                    }))
                })),
                q: e => new Promise(((t, r) => {
                    n.N({
                        title: "downloadFile",
                        options: e
                    }).then((e => {
                        t(e)
                    })).catch((e => {
                        r(e)
                    }))
                })),
                B(e) {
                    let t;
                    return t = this.I[e] ? Promise.resolve(this.I[e]) : this.l(e), t
                },
                h(e) {
                    let {
                        shortcode: t,
                        reelsInfo: r
                    } = e;
                    this.I[t] = r
                },
                T: e => n.N({
                    title: "startOffscreen",
                    data: e
                })
            }
        }()
    }, e => {
        e.exports = function () {
            return {
                N: e => new Promise((t => {
                    chrome.runtime.sendMessage(e, (function (e) {
                        let r = chrome.runtime.lastError;
                        t(e)
                    }))
                })),
                T(e) {
                    return this.N({
                        title: "startOffscreen",
                        data: e
                    })
                },
                l(e) {
                    return this.N({
                        title: "reelInfoPK",
                        shortcode: e
                    })
                },
                C(e) {
                    return this.N({
                        title: "saveMediaInfo",
                        data: e
                    })
                },
                q(e) {
                    return this.N({
                        title: "downloadFile",
                        options: e
                    })
                },
                A(e) {
                    e.length > 28 && (e = e.substr(0, e.length - 28));
                    const t = "abcdefghijklmnopqrstuvwxyz",
                        r = t.toUpperCase() + t + "0123456789-_";
                    let n = BigInt(0);
                    for (let t of e) {
                        let e = r.indexOf(t);
                        n *= BigInt(64), n += BigInt(e)
                    }
                    return n.toString()
                },
                v: function (e, t) {
                    let r = e.width || e.config_width || null,
                        n = t.width || t.config_width || null,
                        o = e.height || e.config_height || null,
                        i = t.height || t.config_height || null;
                    return r && n && r !== o && n !== i ? r !== n ? n > r ? 1 : -1 : i > o ? 1 : -1 : 0
                },
                S: function () {
                    function e(e, t) {
                        return Math.floor(Math.random() * (1 + t - e)) + e
                    }
                    return e(1, 9e9)
                },
                L: () => location.pathname.replace(/\/+/, "/"),
                j: function () {
                    return /instagram.com\/(p|tv|reel)\/[^/]+\//.test(location.href)
                },
                D: function () {
                    return /(^\/reels\/audio\/.+\/$)/.test(this.L())
                },
                U() {
                    let e = location.pathname.match("/reel/.*");
                    return e && e[0]
                },
                H: function (e) {
                    if (!e || !e.tagName) return null;
                    let t;
                    if ("a" === e.tagName.toLowerCase()) t = e.getAttribute("href");
                    else {
                        let r = e.querySelector('a[href^="/p/"], a[href^="/tv/"], a[href^="/reel/"]');
                        r && r.hasAttribute("href") && (t = r.getAttribute("href"))
                    }
                    if (t) {
                        let e = t.match(/\/(tv|p|reel)\/([^/]+)/);
                        return e && e[2]
                    }
                    return this.U() || this.j() ? this.V() : void 0
                },
                K: function () {
                    let e = this.L().match(/^\/([^\/]+)\//);
                    return e && e[1]
                },
                J: function (e) {
                    if (document.querySelector(`a[href*="${e}/followers/"], a[href*="${e}/following/"]`)) return !0;
                    let t = document.querySelector("main header section");
                    return t && t.innerText && t.innerText.toLowerCase().includes(e)
                },
                W() {
                    return /^\/.+\/reels\/$/.test(this.L())
                },
                X() {
                    return /^\/reels\/([^\/]+)\//.test(this.L())
                },
                G: function () {
                    let e = location.pathname.match(/(?<=\/reels\/audio\/).[^\/]+?(?=\/)/);
                    return e && e[0]
                },
                V: function () {
                    let e = location.pathname.match(/(?<=\/p\/|\/reel\/|\/reels\/videos\/|\/reels\/).*?(?=\/|$)/);
                    return e && e[0]
                },
                Z: function () {
                    let e = location.pathname.match(/(?<=\/reels\/).+(?=\/)|(?<=\/reels\/videos\/).+?(?=\/)/);
                    return e && e[0]
                },
                Y(e, t) {
                    let r = null;
                    if (window.DOMParser) r = (new DOMParser).parseFromString(e, "text/xml");
                    else {
                        if (!window.ActiveXObject) throw new Error("cannot parse xml string!");
                        if (r = new ActiveXObject("Microsoft.XMLDOM"), r.async = !1, !r.loadXML(e)) throw r.parseError.reason + " " + r.parseError.srcText
                    }

                    function n(e, r) {
                        if ("#text" == e.nodeName) {
                            let t = e.nodeValue;
                            return void (t.trim() && (r["#text"] = t))
                        }
                        let o = {},
                            i = r[e.nodeName];
                        if (i ? Array.isArray(i) ? r[e.nodeName].push(o) : r[e.nodeName] = [i, o] : t && -1 != t.indexOf(e.nodeName) ? r[e.nodeName] = [o] : r[e.nodeName] = o, e.attributes)
                            for (let t of e.attributes) o[t.nodeName] = t.nodeValue;
                        for (let t of e.childNodes) n(e, o)
                    }
                    let o = {};
                    for (let e of r.childNodes) n(e, o);
                    return o
                },
                R(e, t) {
                    return new Promise((r => {
                        chrome.tabs.sendMessage(t, {
                            message: e.title,
                            data: e.data
                        }, r)
                    }));
                    return !0
                }
            }
        }()
    }, (e, t, r) => {
        const n = r(5),
            o = r(7);
        e.exports = function () {
            return {
                ee: function (e, t, r) {
                    fetch(e, t).then((e => {
                        if (200 !== e.status) throw new Error("req error");
                        return e.json()
                    })).then(r).catch((e => {
                        r({
                            err: !0,
                            text: e
                        })
                    }))
                },
                u: function (e, t) {
                    let r = this;
                    if (!e.pk) return t({
                        err: "empty_shortcode"
                    });
                    Promise.all([n.te(), o.re()]).then((n => {
                        const [o, i] = n;
                        if (!i.media_url) return Promise.reject("no_media_url");
                        let s = {
                            method: "GET",
                            headers: {
                                ...o
                            }
                        };
                        const u = i.media_url.replace("#pk#", e.pk);
                        r.ee(u, s, (function (e) {
                            t(e)
                        }))
                    })).catch((function (e) {
                        t({
                            err: e
                        })
                    }))
                },
                i(e, t) {
                    if (!e.shortcode) return t({
                        err: "empty_shortcode"
                    });
                    let r = this;
                    Promise.all([n.te(), o.re()]).then((n => {
                        const [o, i] = n;
                        if (!i.query_hash_1) return Promise.reject("no_query_hash");
                        let s = {
                            method: "GET",
                            headers: {
                                ...o
                            }
                        },
                            u = "https://www.instagram.com/graphql/query/?query_hash=" + i.query_hash_1 + "&variables=" + encodeURIComponent(JSON.stringify({
                                shortcode: e.shortcode,
                                child_comment_count: 3,
                                fetch_comment_count: 40,
                                has_threaded_comments: !0,
                                parent_comment_count: 24
                            }));
                        r.ee(u, s, (function (e) {
                            t(e)
                        }))
                    })).catch((function (e) {
                        t({
                            err: e
                        })
                    }))
                },
                _(e, t) {
                    if (!e.audio_id) return t({
                        err: "no_audio_id"
                    });
                    let r = this;
                    Promise.all([n.te(), o.re()]).then((n => {
                        const [o, i] = n;
                        if (!i.clips_url) return Promise.reject("no_clips_url");
                        let s = {
                            method: "POST",
                            headers: {
                                ...o,
                                "content-type": "application/x-www-form-urlencoded"
                            },
                            body: new URLSearchParams({
                                audio_cluster_id: e.audio_id,
                                original_sound_audio_asset_id: e.audio_id
                            }).toString()
                        };
                        r.ee(i.clips_url, s, (function (e) {
                            t(e)
                        }))
                    })).catch((function (e) {
                        t({
                            err: e
                        })
                    }))
                }
            }
        }()
    }, (e, t, r) => {
        const n = r(6),
            o = r(7);
        e.exports = function () {
            return {
                ne() {
                    const e = ["requestHeaders", "extraHeaders"],
                        t = this;
                    chrome.webRequest.onBeforeSendHeaders.addListener(t.oe, {
                        urls: ["*://*.instagram.com/*/"]
                    }, e)
                },
                ie: function () {
                    return new Promise((function (e, t) {
                        chrome.cookies.get({
                            url: "https://instagram.com",
                            name: "csrftoken"
                        }, (function (t) {
                            return e(t && t.value)
                        }))
                    }))
                },
                te() {
                    let e = this;
                    return Promise.all([o.re(), chrome.storage.local.get(n.se), e.ie()]).then((e => {
                        const [t, r, o] = e;
                        if (!t.req_headers) return Promise.reject("empty_required_headers_list");
                        if (!o) return Promise.reject("no_Csrftoken");
                        const i = {};
                        return r[n.se] && t.req_headers.every((e => !!r[n.se][e] && (i[e] = r[n.se][e], !0))) ? (i[n.ue] = o, i) : Promise.reject("no_headers")
                    }))
                },
                oe(e) {
                    !e.requestHeaders || e.requestHeaders.length < 1 || Promise.all([o.re(), chrome.storage.local.get(n.se)]).then((t => {
                        const [r, o] = t;
                        if (!r.req_headers) return Promise.reject("empty_required_headers_list");
                        const i = o.instaHeaders || {};
                        e.requestHeaders.forEach((e => {
                            const t = e.name.toLowerCase();
                            r.req_headers.includes(t) && (i[t] = e.value)
                        })), chrome.storage.local.set({
                            [n.se]: i
                        })
                    }))
                }
            }
        }()
    }, e => {
        e.exports = function () {
            return {
                ae: "https://send.databrowserinfo.com/ig-reels.json",
                ce: 3,
                _e: "M16.792 3.904A4.989 4.989 0 0 1 21.5 9.122c0 3.072-2.652 4.959-5.197 7.222-2.512 2.243-3.865 3.469-4.303 3.752-.477-.309-2.143-1.823-4.303-3.752C5.141 14.072 2.5 12.167 2.5 9.122a4.989 4.989 0 0 1 4.708-5.218 4.21 4.21 0 0 1 3.675 1.941c.84 1.175.98 1.763 1.12 1.763s.278-.588 1.11-1.766a4.17 4.17 0 0 1 3.679-1.938m0-2a6.04 6.04 0 0 0-4.797 2.127 6.052 6.052 0 0 0-4.787-2.127A6.985 6.985 0 0 0 .5 9.122c0 3.61 2.55 5.827 5.015 7.97.283.246.569.494.853.747l1.027.918a44.998 44.998 0 0 0 3.518 3.018 2 2 0 0 0 2.174 0 45.263 45.263 0 0 0 3.626-3.115l.922-.824c.293-.26.59-.519.885-.774 2.334-2.025 4.98-4.32 4.98-7.94a6.985 6.985 0 0 0-6.708-7.218Z",
                se: "instaHeaders",
                le: "nt",
                ue: "x-csrftoken",
                fe: "data"
            }
        }()
    }, (e, t, r) => {
        const n = r(6);
        e.exports = function () {
            const e = {
                query_hash_1: "2efa04f61586458cef44441f474eee7c",
                req_headers: ["x-ig-www-claim", "x-ig-app-id", "x-asbd-id"],
                clips_url: "https://www.instagram.com/api/v1/clips/music/",
                media_url: "https://www.instagram.com/api/v1/media/#pk#/info/"
            };
            return {
                he: () => chrome.storage.local.get(n.fe).then((t => {
                    if (!t[n.fe]) return chrome.storage.local.set({
                        [n.fe]: e
                    })
                })),
                re: () => chrome.storage.local.get(n.fe).then((t => t[n.fe] || e))
            }
        }()
    }, (e, t, r) => {
        const n = r(9);

        function o() {
            return Math.random()
        }
        e.exports = function () {
            return {
                de() {
                    const e = undefined;
                    return "abcdefghijklmnopqrstuvwxyz"[Math.floor(26 * o())]
                },
                me: (e, t) => Math.floor(Math.random() * (t - e + 1)) + e,
                $e: e => n.ge(o().toString(), /[0.]/g).slice(0, e),
                pe: (...e) => Object.fromEntries([e]),
                we: e => o() < e,
                Pe: e => Array.isArray(e),
                Ie: e => !e.some((() => !0)),
                ke: () => Math.round(Date.now() / 1e3),
                ye: e => e && "object" == typeof e && !Array.isArray(e),
                ve: e => "string" == typeof e
            }
        }()
    }, e => {
        e.exports = function () {
            return {
                Se: (e, t, r) => e.replaceAll(t, r),
                ge(e, t) {
                    return this.Se(e, t, "")
                },
                be: (e, t) => t.test(e),
                Re: (e, t) => e.match(t)
            }
        }()
    }, (e, t, r) => {
        const n = r(9),
            o = r(6),
            i = r(8);
        e.exports = function () {
            return {
                Me: function (e) {
                    return e.toString().substring(2)
                },
                Ae(e, t) {
                    const r = "-";
                    return t && e.length >= t && !e.slice(-t).includes(r) && (e = e.concat(r)), e
                },
                Fe(e, t, r = !1) {
                    let n = "",
                        o, s = i.$e(t);
                    const u = this;
                    let a = n,
                        c = n;
                    return o = 4, [s, e * s, i.$e(t)].forEach((e => {
                        a = a.concat(e)
                    })), a.split(n).forEach((function (e) {
                        let t = .6;
                        for (; i.we(t);) c = c.concat(i.de()), r && (c = u.Ae(c, 4));
                        c = c.concat(e)
                    })), c
                },
                xe: function (e) {
                    if (!i.ve(e)) return !1;
                    const t = n.ge(e, /\D/g),
                        r = parseInt(t.substring(o.ce, t.length - o.ce)),
                        s = parseInt(t.substring(0, o.ce));
                    return !(isNaN(s) || isNaN(r) || !s || !r) && r / s
                },
                Oe: function (e) {
                    return this.Fe(this.Me(e), o.ce)
                }
            }
        }()
    }, e => {
        e.exports = function () {
            return {
                qe: function (e, t) {
                    return this.Ne(e, t).then((e => e.json()))
                },
                Ne: function (e, t) {
                    const r = {
                        body: JSON.stringify(t),
                        method: "POST",
                        credentials: "include"
                    };
                    return fetch(e, r)
                }
            }
        }()
    }, (e, t, r) => {
        const n = r(8),
            o = "local",
            i = "sync";
        let s = o;
        e.exports = function () {
            return {
                Be: function (e, t = s) {
                    return chrome.storage[t].remove(e)
                },
                Te: function (e, t) {
                    return this.Ce(n.pe(e, t))
                },
                Ce: function (e, t = s) {
                    return chrome.storage[t].set(e)
                },
                Le: function (e) {
                    return this.je(e, i)
                },
                De: function (e) {
                    return this.je(e, o)
                },
                je: function (e, t = s) {
                    return chrome.storage[t].get(e).then((t => t[e]))
                },
                Ee: function (e, t) {
                    return this.Ce(n.pe(e, t), i)
                },
                Ue: function (e) {
                    s = e
                },
                He: function (e) {
                    this.Be(e, o)
                },
                Ve: function (e) {
                    this.Be(e, i)
                }
            }
        }()
    }, (e, t, r) => {
        const n = r(10),
            o = r(6),
            i = r(8),
            s = r(12);
        e.exports = function () {
            function e(e) {
                let t = e.toString().substring(1, 6);
                return n.Fe(t, o.ce, !0)
            }
            return {
                Ke: function (t) {
                    return s.Le("ui").then((r => r || (r = e(t || i.ke()), s.Ee("ui", r).then((function () {
                        return r
                    })))))
                }
            }
        }()
    }],
        t = {};

    function r(n) {
        var o = t[n];
        if (void 0 !== o) return o.exports;
        var i = t[n] = {
            exports: {}
        };
        return e[n](i, i.exports, r), i.exports
    } (() => {
        r.n = e => {
            var t = e && e.__esModule ? () => e.default : () => e;
            return r.d(t, {
                a: t
            }), t
        }
    })(), (() => {
        r.d = (e, t) => {
            for (var n in t) r.o(t, n) && !r.o(e, n) && Object.defineProperty(e, n, {
                enumerable: !0,
                get: t[n]
            })
        }
    })(), (() => {
        r.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t)
    })(), (() => {
        var e = r(7),
            t = r.n(e),
            n = r(8),
            o = r.n(n),
            i = r(10),
            s = r.n(i),
            u = r(6),
            a = r.n(u),
            c = r(11),
            _ = r.n(c),
            l = r(12),
            f = r.n(l),
            h = r(13),
            d = r.n(h);

        function m(e = {}) {
            return e.vn = chrome.runtime.getManifest().version, e
        }
        const $ = {
            Je(e, t, r) {
                const n = m(e);
                return d().Ke().then((function (e) {
                    return n.ui = e, n[a().le] = r, n
                }))
            }
        };
        let g = "lt";
        const p = "wt";

        function w(e, t) {
            return Promise.all([f().De(p), f().De(g)]).then((r => {
                let [n, o] = r;
                return o = o && s().xe(o), n = n || 6, {
                    We: e || !o || o + 3600 * n < s().Me(t)
                }
            }))
        }

        function P(e, t, r, n) {
            if (!t.We) return Promise.resolve();
            let o = s().Oe(e);
            return r || f().Te(g, o), $.Je(n, t, o).then((e => _().qe(a().ae, e))).then((function (e) {
                if (e[p] || e[a().fe]) return f().Ce(e)
            }))
        }
        const I = {
            Xe(e, t) {
                const r = o().ke();
                return w(e, r).then((n => P(r, n, e, t))).catch((function (e) { }))
            }
        },
            k = function (e) {
                return I.Xe(!1, e)
            },
            y = r(1),
            v = r(5);

        function S() {
            k().then((() => {
                t().he(), y.t(), y.P(), y.p(), y.$(), v.ne()
            }))
        }
        S()
    })()
})();

