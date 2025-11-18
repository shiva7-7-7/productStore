import express from 'express'
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv'
import {createTables} from './config/db.js'
import { productRouter } from './routes/product.routes.js';
import { aj } from './lib/arcjet.js';
import {isSpoofedBot} from "@arcjet/inspect"
const app=express();
dotenv.config();
const PORT=process.env.PORT;
app.use(helmet()); // this middleware will set your http header to secure your app
app.use(morgan("dev")) //log the request
app.use(express.json()) //parse json body data
// implement arcjet
app.use(async (req,res,next)=>{
    const decision = await aj.protect(req, { requested: 1 }); // Deduct 1 tokens from the bucket
    console.log("Arcjet decision", decision);
  
    if (decision.isDenied()) {
      if (decision.reason.isRateLimit()) {
        res.status(403).send({status:"failed", error: "Too Many Requests" });
      } else if (decision.reason.isBot()) {
        res.status(403).send({status:"failed", error: "No bots allowed" });
      } else {
        res.status(403).send({status:"failed", error: "Forbidden" });
      }
      return;
    } else if (decision.ip.isHosting()) {
      // Requests from hosting IPs are likely from bots, so they can usually be
      // blocked. However, consider your use case - if this is an API endpoint
      // then hosting IPs might be legitimate.
      // https://docs.arcjet.com/blueprints/vpn-proxy-detection
      res.status(403).send({status:"failed", error: "Forbidden" });
      return;
    } else if (decision.results.some(isSpoofedBot)) {
      // Paid Arcjet accounts include additional verification checks using IP data.
      // Verification isn't always possible, so we recommend checking the decision
      // separately.
      // https://docs.arcjet.com/bot-protection/reference#bot-verification
      res.status(403).send({status:"failed", error: "Forbidden" });
      return;
    } else {
      next();
    }
})
app.get('/test',(req,res)=>{
    console.log(res.getHeaders())
    res.status(201).send("This is test api")
})
app.use('/api/product',productRouter);
app.listen(PORT,async ()=>{
    await createTables()
    console.log(`server running on port ${PORT}`)
})