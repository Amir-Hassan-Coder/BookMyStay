import jwt from "jsonwebtoken"

const isAuth = (req,res,next)=>{
    try {
        const token = req.cookies.token;

        if (!token) {
            return res.status(401).json({
                message:"No token is provided"
            });
        }

        const decoded = jwt.verify(token , process.env.SE_KEY);

        req.userId = decoded.id;

        next();
    } catch (error) {
        res.status(401).json({ message: "Invalid token" });
    }
}

export default isAuth;

// mai apko eik picture donga jis mai coch Q hongi ok ap muja isko google sa solved karo ok Ai sa nahi ok. is mai coch Q pehli muja ka difenition osky bad iska or details leko ok per isky bad role or iska resources jaga sa apni ye search kia ho like article ya book jis book sa apni ye sub solved kia hai iska refrence link is ka author name or kaab ye leka hai ok . muja ye sub coch chaheye ok taki sir ko pata na chali ky Ai sa kia hai ok Q k agar pata chalgaya hai to marks 0 hai mere per ok. sir nai boola hai online search karo book read karo waha ye solve karo ok bas jisa mai nai bola hai wasa solved karo ok.