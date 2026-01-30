import Router from "next/router";

export default (target, ctx = {}) => {
  if (ctx && ctx.res) {
    // server
    // 303: "See other"
    ctx && ctx.res && ctx.res.writeHead(303, { Location: target });
    ctx && ctx.res && ctx.res.end();
  } else {
    // In the browser, we just pretend like this never even happened ;)
    Router.replace(target);
  }
};
