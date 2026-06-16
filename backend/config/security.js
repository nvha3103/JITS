module.exports.security = {
  cors: {
    allRoutes: true,
    allowOrigins: '*',
    allowRequestMethods: 'GET, POST, OPTIONS, HEAD',
    allowRequestHeaders: 'content-type, authorization',
  },
};
