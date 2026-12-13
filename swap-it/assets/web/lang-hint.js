// 沒帶 ?lang= 的網址固定顯示中文（避免搜尋引擎把中文頁收錄成其他語言）。
// 非中文瀏覽器的訪客只顯示一條切換提示，由訪客自己決定要不要切換。
(function () {
    var STORE_KEY = "swapit-site-lang";
    var DISMISS_KEY = "swapit-lang-hint-dismissed";
    var COPY = {
        en: { text: "View this page in English?", yes: "English", close: "Close" },
        ja: { text: "日本語で表示しますか？", yes: "日本語", close: "閉じる" },
        ko: { text: "한국어로 볼까요?", yes: "한국어", close: "닫기" }
    };

    function read(key) {
        try { return localStorage.getItem(key); } catch (_) { return null; }
    }

    function browserLang() {
        var list = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || ""];
        var raw = String(list[0] || "").toLowerCase();
        if (raw.indexOf("zh") === 0) return "zh";
        if (raw.indexOf("ja") === 0) return "ja";
        if (raw.indexOf("ko") === 0) return "ko";
        return "en";
    }

    function show() {
        if (new URLSearchParams(location.search).get("lang")) return;
        if (read(STORE_KEY) || read(DISMISS_KEY)) return;
        var root = document.documentElement;
        // 外語子目錄頁（data-lang 為 en／ja／ko）不提示；news.html 沒有 data-lang，照舊提示。
        var pageLang = root.getAttribute("data-lang");
        if (pageLang && pageLang !== "zh") return;
        var lang = browserLang();
        var copy = COPY[lang];
        if (!copy) return;

        var bar = document.createElement("div");
        bar.setAttribute("role", "region");
        bar.setAttribute("aria-label", "Language");
        bar.setAttribute("lang", lang);
        bar.setAttribute("data-nosnippet", "");
        bar.style.cssText = [
            "position:fixed", "left:0", "right:0", "margin:0 auto", "width:max-content",
            "bottom:calc(16px + env(safe-area-inset-bottom))",
            "z-index:1000", "display:flex", "align-items:center",
            "gap:10px", "max-width:calc(100% - 24px)", "box-sizing:border-box",
            "padding:8px 8px 8px 16px", "border-radius:999px", "background:#241d18", "color:#fff",
            "font:600 13.5px/1.4 -apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif",
            "box-shadow:0 12px 32px rgba(36,29,24,.28)"
        ].join(";");

        var text = document.createElement("span");
        text.textContent = copy.text;

        var yes = document.createElement("a");
        var pageFile = root.getAttribute("data-page-file");
        if (pageFile) {
            // 已拆成語系子目錄的頁面（首頁、food-expiry）直接連到 en/、ja/、ko/。
            yes.href = (root.getAttribute("data-site-root") || "") + lang + "/" + pageFile + location.hash;
        } else {
            var url = new URL(location.href);
            url.searchParams.set("lang", lang);
            yes.href = url.pathname + url.search + url.hash;
        }
        yes.textContent = copy.yes;
        yes.style.cssText = "flex:0 0 auto;padding:7px 14px;border-radius:999px;background:#df6338;color:#fff;text-decoration:none;font-weight:800;white-space:nowrap";

        var close = document.createElement("button");
        close.type = "button";
        close.setAttribute("aria-label", copy.close);
        close.textContent = "×";
        close.style.cssText = "flex:0 0 auto;width:30px;height:30px;border:0;border-radius:50%;background:rgba(255,255,255,.14);color:#fff;font-size:18px;line-height:1;cursor:pointer";
        close.addEventListener("click", function () {
            try { localStorage.setItem(DISMISS_KEY, "1"); } catch (_) {}
            bar.remove();
        });

        bar.appendChild(text);
        bar.appendChild(yes);
        bar.appendChild(close);
        document.body.appendChild(bar);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", show);
    } else {
        show();
    }
})();
