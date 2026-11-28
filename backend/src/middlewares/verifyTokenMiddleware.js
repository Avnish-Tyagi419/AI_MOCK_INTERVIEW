import jwt from "jsonwebtoken";

const verifyToken = (req, res, next) => {
    console.log("middleware");
    try {

        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            console.log("token not verified");
            return res.status(400).json({ message: "Please Login again !!" })
        }

        const token = authHeader.split(' ')[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;

        console.log("verified");

        next();

    } catch (e) {
        console.log(e.message);
        return res.status(401).json({ message: "Please Login again !!" });
    }
}

export default verifyToken;