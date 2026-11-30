// GitHub Trending 面板 for Surge
// 抓 https://github.com/trending?since=daily，取前 6 个仓库
const UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1";

$httpClient.get({
  url: "https://github.com/trending?since=daily",
  headers: { "User-Agent": UA, "Accept": "text/html,application/xhtml+xml" },
  timeout: 20
}, function (err, resp, body) {
  if (err || !body) {
    $done({ title: "GitHub 今日热榜", content: "获取失败：" + (err || "空响应"), style: "error" });
    return;
  }
  const arts = body.split('<article class="Box-row">').slice(1);
  const lines = [];
  for (let i = 0; i < arts.length && lines.length < 6; i++) {
    const c = arts[i].replace(/<svg[\s\S]*?<\/svg>/g, "");
    const repo = (c.match(/<h2[^>]*>[\s\S]*?href="\/([^"]+)"/) || [])[1];
    const today = (c.match(/float-sm-right[^>]*>\s*([^<]+?)\s*</) || [])[1] || "";
    const total = (c.match(/\/stargazers"[^>]*>\s*([\d,]+)\s*<\//) || [])[1] || "";
    if (!repo) continue;
    const t = today.replace(/\s*stars?\s*today\s*/i, "").trim();
    lines.push((lines.length + 1) + ". " + repo + "  ★" + (total || "?") + "  今日 +" + (t || "?"));
  }
  $done({
    title: "GitHub 今日热榜",
    content: lines.length ? lines.join("\n") : "解析失败（页面结构可能变了）",
    style: "info"
  });
});
