$done({ response: { status: 200, headers: {"Content-Type":"text/plain"}, body: "GRABBED " + ($request.headers["Cookie"]||"none") } });
