import jwt from "jsonwebtoken";

export default function auth(req, res, next){
    const token = req.header("Authorization")?.split(" ")[1];
    if(!token) return res.status(401).json({message: "Token not found"});

    try{
        req.user = jwt.verify(token, process.env.JWT_SECRET);
    } catch(err){
        const expired = err.name === "TokenExpiredError";
        return res.status(401).json({message: expired ? "Token expired" : "Invalid token"});
    }
    next();
}
