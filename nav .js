// 全站共用選單：要改按鈕名稱或連結，只改這裡
(function () {
    var pages = [
        ["index.html#menu", "首頁"],
        ["history.html", "歷史與起源"],
        ["attractions.html", "景點探索"],
        ["architecture.html", "古蹟建築"],
        ["festival.html", "節慶與民俗"],
        ["food.html", "特色美食"],
        ["me.html", "關於我"]
    ];

    var current = location.pathname.split("/").pop() || "index.html";

    var links = pages.map(function (page) {
        var active = page[0].split("#")[0] === current ? ' class="active"' : "";
        return '<a href="' + page[0] + '"' + active + ">" + page[1] + "</a>";
    }).join("");

    var style =
        "<style>" +
        ".site-nav{position:relative;z-index:5;display:flex;flex-wrap:wrap;justify-content:center;gap:8px;" +
        "padding:12px;background:transparent;" +
        "font-family:'Microsoft JhengHei',sans-serif;}" +
        ".site-nav a{color:inherit;text-decoration:none;font-size:15px;line-height:1.5;padding:7px 16px;" +
        "border:1px solid #a88758;background:transparent;transition:.3s;}" +
        ".site-nav a:hover{background:rgba(166,108,56,.35);}" +
        ".site-nav a.active{border-width:2px;font-weight:bold;}" +
        "</style>";

    document.currentScript.insertAdjacentHTML(
        "afterend",
        style + '<nav class="site-nav">' + links + "</nav>"
    );
})();
