// returns true if mobile device, false otherwise
export const detectDevice = (ctx) => {
  let isMobileViewServer = (ctx.req
    ? ctx.req.headers["user-agent"] || ""
    : navigator.userAgent || ""
  ).match(/Android|BlackBerry|iPhone|iPad|iPod|Opera Mini|IEMobile|WPDesktop/i);

  return Boolean(isMobileViewServer);
};
