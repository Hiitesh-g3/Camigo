// middleware/auth0.middleware.js
const { expressjwt: jwt } = require("express-jwt");
const jwks = require("jwks-rsa");

const checkJwt = jwt({
  secret: jwks.expressJwtSecret({
    cache: true,
    rateLimit: true,
    jwksRequestsPerMinute: 5,
    jwksUri: `https://${process.env.AUTH0_DOMAIN}/.well-known/jwks.json`,
  }),
  audience: process.env.AUTH0_AUDIENCE,
  issuer: `https://${process.env.AUTH0_DOMAIN}/`,
  algorithms: ["RS256"],
});

// Wrap it so req.user is set
const checkAuth0 = [
  checkJwt,
  (req, res, next) => {
    req.user = req.auth; // normalize to match your own JWT middleware
    next();
  }
];

module.exports = checkAuth0;
