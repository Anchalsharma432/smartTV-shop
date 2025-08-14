const jwt = require('jsonwebtoken');

const checkAuth = (accessTokenSecret, refreshTokenSecret = process.env.USER_REFRESH_TOKEN_SECRET) => {
  return async (req, res, next) => {
    try {
      const authHeader = req.headers.authorization;
      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'No token provided' });
      }

      const accessToken = authHeader.split(' ')[1];
      const refreshToken = req.cookies.refreshToken;

      if (!accessToken) {
        return res.status(401).json({ message: 'No access token provided' });
      }

      try {
        const decoded = jwt.verify(accessToken, accessTokenSecret);
        req.user = decoded;
        next();
      } catch (error) {
        if (!refreshToken) {
          return res.status(401).json({ message: 'No refresh token provided' });
        }

        try {
          const refreshDecoded = jwt.verify(refreshToken, refreshTokenSecret);
          const newAccessToken = jwt.sign(
            { email: refreshDecoded.email, isAdmin: refreshDecoded.isAdmin }, 
            accessTokenSecret, 
            { expiresIn: '10m' }
          );
          
          req.user = refreshDecoded;
          req.newAccessToken = newAccessToken;
          next();
        } catch (refreshError) {
          return res.status(401).json({ message: 'Invalid refresh token' });
        }
      }
    } catch (error) {
      return res.status(401).json({ message: 'Authentication failed' });
    }
  };
};

module.exports = checkAuth;
