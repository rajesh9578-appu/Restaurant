const authMiddleware = (req, res, next) => {
    const token = req.header('Authorization');
    
    if (!token) {
        return res.status(401).json({ message: "No token, authorization denied" });
    }

    // Temporary Secret Token for Testing
    if (token === "SecretToken123") {
        next();
    } else {
        res.status(403).json({ message: "Invalid Token. Access Denied!" });
    }
};

module.exports = authMiddleware;