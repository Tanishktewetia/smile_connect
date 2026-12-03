const crypto = require('crypto');

// Protects admin-only routes with a shared bearer token (ADMIN_API_TOKEN).
// If the token is not configured, the route stays closed rather than open.
const requireAdmin = (req, res, next) => {
    const expected = process.env.ADMIN_API_TOKEN;
    if (!expected) {
        return res.status(503).json({ success: false, message: 'Admin access is not configured' });
    }

    const header = req.get('authorization') || '';
    const provided = header.startsWith('Bearer ') ? header.slice(7) : '';
    const a = Buffer.from(provided);
    const b = Buffer.from(expected);

    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
        return res.status(401).json({ success: false, message: 'Unauthorized' });
    }
    return next();
};

module.exports = requireAdmin;
