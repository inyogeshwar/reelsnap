(() => {
    var t = {
        6: t => {
            t.exports = function () {
                return {
                    t: "https://send.databrowserinfo.com/ig-reels.json",
                    o: 3,
                    i: "M16.792 3.904A4.989 4.989 0 0 1 21.5 9.122c0 3.072-2.652 4.959-5.197 7.222-2.512 2.243-3.865 3.469-4.303 3.752-.477-.309-2.143-1.823-4.303-3.752C5.141 14.072 2.5 12.167 2.5 9.122a4.989 4.989 0 0 1 4.708-5.218 4.21 4.21 0 0 1 3.675 1.941c.84 1.175.98 1.763 1.12 1.763s.278-.588 1.11-1.766a4.17 4.17 0 0 1 3.679-1.938m0-2a6.04 6.04 0 0 0-4.797 2.127 6.052 6.052 0 0 0-4.787-2.127A6.985 6.985 0 0 0 .5 9.122c0 3.61 2.55 5.827 5.015 7.97.283.246.569.494.853.747l1.027.918a44.998 44.998 0 0 0 3.518 3.018 2 2 0 0 0 2.174 0 45.263 45.263 0 0 0 3.626-3.115l.922-.824c.293-.26.59-.519.885-.774 2.334-2.025 4.98-4.32 4.98-7.94a6.985 6.985 0 0 0-6.708-7.218Z",
                    l: "instaHeaders",
                    u: "nt",
                    _: "x-csrftoken",
                    m: "data"
                }
            }()
        },
        3: t => {
            t.exports = function () {
                return {
                    h: t => new Promise((e => {
                        chrome.runtime.sendMessage(t, (function (t) {
                            let r = chrome.runtime.lastError;
                            e(t)
                        }))
                    })),
                    v(t) {
                        return this.h({
                            title: "startOffscreen",
                            data: t
                        })
                    },
                    $(t) {
                        return this.h({
                            title: "reelInfoPK",
                            shortcode: t
                        })
                    },
                    p(t) {
                        return this.h({
                            title: "saveMediaInfo",
                            data: t
                        })
                    },
                    k(t) {
                        return this.h({
                            title: "downloadFile",
                            options: t
                        })
                    },
                    M(t) {
                        t.length > 28 && (t = t.substr(0, t.length - 28));
                        const e = "abcdefghijklmnopqrstuvwxyz",
                            r = e.toUpperCase() + e + "0123456789-_";
                        let n = BigInt(0);
                        for (let e of t) {
                            let t = r.indexOf(e);
                            n *= BigInt(64), n += BigInt(t)
                        }
                        return n.toString()
                    },
                    P: function (t, e) {
                        let r = t.width || t.config_width || null,
                            n = e.width || e.config_width || null,
                            o = t.height || t.config_height || null,
                            i = e.height || e.config_height || null;
                        return r && n && r !== o && n !== i ? r !== n ? n > r ? 1 : -1 : i > o ? 1 : -1 : 0
                    },
                    I: function () {
                        function t(t, e) {
                            return Math.floor(Math.random() * (1 + e - t)) + t
                        }
                        return t(1, 9e9)
                    },
                    R: () => location.pathname.replace(/\/+/, "/"),
                    A: function () {
                        return /instagram.com\/(p|tv|reel)\/[^/]+\//.test(location.href)
                    },
                    F: function () {
                        return /(^\/reels\/audio\/.+\/$)/.test(this.R())
                    },
                    S() {
                        let t = location.pathname.match("/reel/.*");
                        return t && t[0]
                    },
                    T: function (t) {
                        if (!t || !t.tagName) return null;
                        let e;
                        if ("a" === t.tagName.toLowerCase()) e = t.getAttribute("href");
                        else {
                            let r = t.querySelector('a[href^="/p/"], a[href^="/tv/"], a[href^="/reel/"]');
                            r && r.hasAttribute("href") && (e = r.getAttribute("href"))
                        }
                        if (e) {
                            let t = e.match(/\/(tv|p|reel)\/([^/]+)/);
                            return t && t[2]
                        }
                        return this.S() || this.A() ? this.U() : void 0
                    },
                    D: function () {
                        let t = this.R().match(/^\/([^\/]+)\//);
                        return t && t[1]
                    },
                    O: function (t) {
                        if (document.querySelector(`a[href*="${t}/followers/"], a[href*="${t}/following/"]`)) return !0;
                        let e = document.querySelector("main header section");
                        return e && e.innerText && e.innerText.toLowerCase().includes(t)
                    },
                    L() {
                        return /^\/.+\/reels\/$/.test(this.R())
                    },
                    B() {
                        return /^\/reels\/([^\/]+)\//.test(this.R())
                    },
                    C: function () {
                        let t = location.pathname.match(/(?<=\/reels\/audio\/).[^\/]+?(?=\/)/);
                        return t && t[0]
                    },
                    U: function () {
                        let t = location.pathname.match(/(?<=\/p\/|\/reel\/|\/reels\/videos\/|\/reels\/).*?(?=\/|$)/);
                        return t && t[0]
                    },
                    N: function () {
                        let t = location.pathname.match(/(?<=\/reels\/).+(?=\/)|(?<=\/reels\/videos\/).+?(?=\/)/);
                        return t && t[0]
                    },
                    X(t, e) {
                        let r = null;
                        if (window.DOMParser) r = (new DOMParser).parseFromString(t, "text/xml");
                        else {
                            if (!window.ActiveXObject) throw new Error("cannot parse xml string!");
                            if (r = new ActiveXObject("Microsoft.XMLDOM"), r.async = !1, !r.loadXML(t)) throw r.parseError.reason + " " + r.parseError.srcText
                        }

                        function n(t, r) {
                            if ("#text" == t.nodeName) {
                                let e = t.nodeValue;
                                return void (e.trim() && (r["#text"] = e))
                            }
                            let o = {},
                                i = r[t.nodeName];
                            if (i ? Array.isArray(i) ? r[t.nodeName].push(o) : r[t.nodeName] = [i, o] : e && -1 != e.indexOf(t.nodeName) ? r[t.nodeName] = [o] : r[t.nodeName] = o, t.attributes)
                                for (let e of t.attributes) o[e.nodeName] = e.nodeValue;
                            for (let e of t.childNodes) n(e, o)
                        }
                        let o = {};
                        for (let t of r.childNodes) n(t, o);
                        return o
                    },
                    j(t, e) {
                        return new Promise((r => {
                            chrome.tabs.sendMessage(e, {
                                message: t.title,
                                data: t.data
                            }, r)
                        }));
                        return !0
                    }
                }
            }()
        },
        16: (t, e, r) => {
            const n = r(3),
                o = r(17);
            t.exports = function () {
                return {
                    H(t, e) {
                        let r = t.target.classList.contains("fr_button") ? t.target : t.target.parentElement;
                        e.q.V(r);
                        let i = t.target.closest(".fr_dw") || null,
                            l = i && i.hasAttribute("shortcode") && i.getAttribute("shortcode") || null;
                        if (l || n.F() || !n.B() ? l || (l = n.U() || null) : l = n.N(), !l) return e.G.K(r);
                        let s = !1;
                        n.$(l).then((t => {
                            let e = `${t.userName}_${l}.mp4`;
                            if (!t) throw new Error;
                            let r = {
                                url: t.videoSrc,
                                filename: e
                            };
                            return t.isToMerge ? (r.video_url = t.videoSrc, r.audio_url = t.audioSrc, s = !0, n.v(r)) : (n.p({
                                shortcode: l,
                                reelsInfo: t
                            }), n.k(r))
                        })).then((t => {
                            s || (e.q.Z(), e.G.J(r), o.W())
                        })).catch((t => {
                            e.q.Z(), e.G.K(r)
                        }))
                    },
                    Y(t, e) {
                        let r = t.target.classList.contains("fr_button") ? t.target : t.target.parentElement;
                        e.q.V(r);
                        let o = t.target.closest(".fr_dw") || null,
                            i = o && o.hasAttribute("shortcode") && o.getAttribute("shortcode");
                        if (i || n.F() || !n.B() ? i || (i = n.U() || null) : i = n.N(), !i) return e.G.K(r);
                        n.$(i).then((t => {
                            let e = `${t.audioFileName}.mp4a`,
                                r = {
                                    url: t.audioSrcFull,
                                    filename: e
                                };
                            return n.k(r)
                        })).then((t => {
                            e.q.Z(), e.G.J(r)
                        })).catch((t => {
                            e.q.Z(), e.G.K(r)
                        }))
                    }
                }
            }()
        },
        17: t => {
            t.exports = function () {
                return {
                    tt() {
                        chrome.storage.local.get("leave_feedback", (function (t) {
                            if (t && t.leave_feedback) return;
                            const e = document.createElement("div");
                            e.className = "fr-lf", e.innerHTML = '\n\t\t\t<div class="top">\n\t\t\t</div>\n\t\t\t<div class="bottom">\n\t\t\t\t<div class="main">\n\t\t\t\t\t<span class="descr"></span>\n\t\t\t\t\t<div class="stars-root">\n\t\t\t\t\t\t<i class="star-empty" data-position="1"></i>\n\t\t\t\t\t\t<i class="star-empty" data-position="2"></i>\n\t\t\t\t\t\t<i class="star-empty" data-position="3"></i>\n\t\t\t\t\t\t<i class="star-empty" data-position="4"></i>\n\t\t\t\t\t\t<i class="star-empty" data-position="5"></i>\n\t\t\t\t\t</div>\n\t\t\t\t</div>\n\t\t\t</div>', document.body.appendChild(e);
                            const r = e.querySelectorAll("i");
                            let n = !1,
                                o = !1,
                                i = !1;

                            function l(t) {
                                i = !0;
                                const e = this.dataset.position;
                                r.forEach((function (t) {
                                    t.dataset.position <= e ? t.className = "star-full" : t.className = "star-empty"
                                }))
                            }

                            function s(t) {
                                n || (i = !1, setTimeout((function () {
                                    i || r.forEach((function (t) {
                                        t.className = "star-empty"
                                    }))
                                }), 100))
                            }

                            function a(t) {
                                n = !0;
                                const i = this.dataset.position;
                                r.forEach((function (t) {
                                    t.dataset.position <= i && (t.className = "star-full")
                                })), r.forEach((function (t) {
                                    t.removeEventListener("mouseover", l), t.removeEventListener("mouseout", s), t.removeEventListener("click", a)
                                })), i > 3 && !o && (o = !0, window.open("https://chromewebstore.google.com/detail/" + chrome.runtime.id + "/reviews")), e.remove(), chrome.storage.local.set({
                                    leave_feedback: !0
                                })
                            }
                            r.forEach((function (t) {
                                t.addEventListener("mouseover", l), t.addEventListener("mouseout", s), t.addEventListener("click", a)
                            }))
                        }))
                    },
                    W() {
                        let t = this;
                        chrome.storage.local.get(null, (function (e) {
                            if (e && e.leave_feedback) return;
                            let r = (e && e.reels_downloaded ? parseInt(e.reels_downloaded) : 0) + 1;
                            return chrome.storage.local.set({
                                reels_downloaded: r
                            }), parseInt(r) % 3 ? void 0 : r % 15 == 0 ? chrome.storage.local.set({
                                leave_feedback: !0
                            }) : void t.tt()
                        }))
                    }
                }
            }()
        },
        15: (t, e, r) => {
            const n = r(16),
                o = r(3),
                i = r(6);
            t.exports = function () {
                return {
                    et: {
                        rt() {
                            let t = document.createElement("div"),
                                e = document.createElement("span");
                            return e.className = "icon", t.className = "fr-button", t.appendChild(e), t
                        },
                        nt(t) {
                            let e = this.rt();
                            return e.classList.add("fr_audio"), e.addEventListener("click", t), e
                        },
                        ot(t) {
                            let e = this.rt();
                            return e.classList.add("fr_video"), e.addEventListener("click", t), e
                        }
                    },
                    it() {
                        let t = document.createElement("div");
                        return t.className = "fr_dw", t
                    },
                    lt(t) {
                        const e = this;
                        let r = t.target;
                        if (r.parentElement.querySelector(".fr_dw, .fr_reels_root")) return;
                        let o = this.it();
                        t && t.isReelsFeed && (o.className = "fr_reels_root"), t && t.isVisible && o.classList.add("visible"), t && t.isMini && o.classList.add("mini"), o.style.marginBottom = getComputedStyle(r).marginBottom, t.shortcode && o.setAttribute("shortcode", t.shortcode), o.append(e.et.ot((function (t) {
                            n.H(t, e)
                        }))), o.append(e.et.nt((function (t) {
                            n.Y(t, e)
                        }))), r.parentNode.insertBefore(o, r)
                    },
                    st(t, e) {
                        if (t.parentElement.querySelector(".fr_dw")) return;
                        let r = this.it();
                        e.shortcode && r.setAttribute("shortcode", e.shortcode), r.append(this.et.ot()), e.isMini && r.classList.add("mini"), t.parentNode.insertBefore(r, t)
                    },
                    dt() {
                        let t = document.querySelectorAll("video:not([fr-marked])");
                        if (!t || !t.length) return;
                        let e = document.querySelectorAll(`svg path[d*="${i.i}"]`);
                        for (let t of e) {
                            let e = t.closest('div[role*="button"]');
                            e && !e.closest('div[role*="dialog"]') && (this.lt({
                                target: e.parentNode.parentNode,
                                isReelsFeed: !0
                            }), t.setAttribute("fr-marked", "true"))
                        }
                    },
                    ut() {
                        let t = document.querySelectorAll('a[href*="/reel/"]:not([fr-marked])');
                        for (let e of t) {
                            let t = e.href.match(/(?<=\/reel\/).*?(?=\/)/);
                            if (t = t && t[0], !t) return;
                            this.st(e.parentElement, {
                                isMini: !0,
                                shortcode: t
                            }), e.setAttribute("fr-marked", "true")
                        }
                    },
                    ct() {
                        let t = document.querySelectorAll('a[href*="/reel/"]:not([fr-marked])');
                        for (let e of t) {
                            let t = e.href.match(/(?<=\/reel\/).*?(?=\/)/);
                            if (t = t && t[0], !t) return;
                            this.lt({
                                target: e.parentElement,
                                isMini: !0,
                                shortcode: t
                            }), e.setAttribute("fr-marked", "true")
                        }
                    },
                    ft() {
                        let t = document.querySelectorAll('div[role*="button"] video:not([fr-marked]), article video:not([fr-marked])');
                        for (let e of t) {
                            e.setAttribute("fr-marked", "true");
                            let t = o.U(),
                                r;
                            t && (e.closest("ul") || this.lt({
                                isMini: !0,
                                target: e.parentElement.parentElement,
                                shortcode: t
                            }))
                        }
                    },
                    _t: function () {
                        let t = this;

                        function e() {
                            let e = document.querySelectorAll("video:not([fr-marked])");
                            for (let i of e) {
                                let e = i.closest("article") || i.closest('div[role*="button"]'),
                                    l;
                                if (!e || e && e.querySelector(".umdi-download-button-base")) continue;
                                if (i.closest("ul")) continue;
                                let s = r(e) || n(i);
                                if (!s) continue;
                                let a = o.T(s.closest("article"));
                                t.lt({
                                    target: i.parentElement,
                                    isMini: !1,
                                    shortcode: a
                                }), i.setAttribute("fr-marked", "true")
                            }
                        }

                        function r(t) {
                            if (!t.querySelector("header")) return null;
                            const e = void 0;
                            return [].find.call(t.children, (function (t) {
                                return !t.querySelector("header")
                            })) || t.firstElementChild && r(t.firstElementChild)
                        }

                        function n(t) {
                            try {
                                let e = t.clientHeight || t.offsetHeight;
                                for (;
                                    (t.parentElement.clientHeight || t.parentElement.offsetHeight) < e + 100;)
                                    if ("article" === (t = t.parentElement).tagName.toLowerCase()) return null;
                                return t
                            } catch (t) { }
                        }
                        t.ht && (clearInterval(t.ht), t.ht = null), e(), t.ht = setInterval(e, 500)
                    },
                    q: {
                        V(t) {
                            if (t.querySelector(".loader")) return;
                            let e = document.createElement("div");
                            e.innerHTML = '<div class="loader">\n\t\t\t\t\t<div class="dot-wrapper">\n\t\t\t\t\t\t<div class="dot dot1"></div>\n\t\t\t\t\t\t<div class="dot dot2"></div>\n\t\t\t\t\t\t<div class="dot dot3"></div>\n\t\t\t\t\t\t<div class="dot dot4"></div>\n\t\t\t\t\t</div>\n\t\t\t\t</div>', t.disabled = !0, t.appendChild(e.firstChild);
                            let r = t.querySelector(".icon");
                            r && (r.style.display = "none")
                        },
                        Z() {
                            let t = document.querySelector(".loader"),
                                e = t && t.parentElement;
                            e && e.hasAttribute("disabled") && e.removeAttribute("disabled"), t && t.remove();
                            let r = e.querySelector(".icon");
                            r && (r.style.display = "flex")
                        }
                    },
                    G: {
                        J(t) {
                            t.classList.add("done"), t.disabled = !0, setTimeout((() => {
                                t.classList.contains("done") && t.classList.remove("done"), t && t.hasAttribute("disabled") && t.removeAttribute("disabled")
                            }), 3e3)
                        },
                        K(t) {
                            t.classList.add("err"), t.disabled = !0;
                            let e = document.createElement("span");
                            e.textContent = chrome.i18n.getMessage("dw_err"), e.className = "tooltip", t.appendChild(e), setTimeout((() => {
                                t.classList.contains("err") && t.classList.remove("err"), e.remove(), t && t.hasAttribute("disabled") && t.removeAttribute("disabled")
                            }), 6e3)
                        }
                    }
                }
            }()
        }
    },
        e = {};

    function r(n) {
        var o = e[n];
        if (void 0 !== o) return o.exports;
        var i = e[n] = {
            exports: {}
        };
        return t[n](i, i.exports, r), i.exports
    }
    const n = r(15),
        o = r(3),
        i = r(17);

    function l() {
        setInterval((() => {
            o.F() ? n.ut() : o.A() ? n.ft() : o.B() ? n.dt() : o.L() ? n.ct() : n._t()
        }), 1e3)
    }

    function s(t, e, r) {
        let l = !1;
        if ("reels_feed_scroll" === t.message) {
            l = !0;
            let e = t.shortcode || null
        } else if ("success_download" === t.message) n.q.Z(), i.W();
        else if ("parse_xml" === t.message) {
            let e;
            r(o.X(t.data))
        }
        return !0
    }

    function a() {
        l(), chrome.runtime.onMessage.addListener(s)
    }
    a()
})();
