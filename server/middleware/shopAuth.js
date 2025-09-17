const getShopIdFromToken = (token) => {
  // Implement your logic to extract shop ID from JWT token
  // This will depend on how you structure your tokens
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    return decoded.shopId || decoded.shop?.id;
  } catch (error) {
    return null;
  }
};

const shopAuth = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ message: 'Access denied. No token provided.' });
    }
    
    const shopId = getShopIdFromToken(token);
    
    if (!shopId) {
      return res.status(401).json({ message: 'Invalid token. Shop information not found.' });
    }
    
    // You might want to verify the shop exists in the database
    // const shop = await Shop.findById(shopId);
    // if (!shop) {
    //   return res.status(404).json({ message: 'Shop not found' });
    // }
    
    req.shop = { id: shopId };
    next();
  } catch (error) {
    console.error('Shop auth middleware error:', error);
    res.status(401).json({ message: 'Token is not valid' });
  }
};

module.exports = shopAuth;