const jwt = require("jsonwebtoken");
const fetchUser = ((req, res, next) => {
    let token = req.header("auth-token");
    if (!token) {
        return res.status(401).send("Access Denid must login")
    }

    try {

        let JWT_Secret = "@RajDanish@";
        let data = jwt.verify(token, JWT_Secret);
        req.user = data;

    } catch (err) {
        if (err) {
            return res.status(401).send("Token Denied Login Again")
        }
    }

    next()
});

module.exports = fetchUser;