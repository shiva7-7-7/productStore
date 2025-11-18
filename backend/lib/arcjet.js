import arcjet,{tokenBucket,shield,detectBot} from "@arcjet/node";
import dotenv from 'dotenv'

dotenv.config();

export const aj=arcjet({
    key:process.env.ARCJET_KEY,
    characteristics:["ip.src"],
    rules:[
        // Shield protects your app from common attacks e.g. SQL injection,XSS,CSRF
        shield({mode:"LIVE"}),
        // Create a bot detection rule
        detectBot({
            mode:"LIVE",
            allow:[
                "CATEGORY:SEARCH_ENGINE", // Google, Bing, etc
            ],
        }),
        // Create a token bucket rate limit. Other algorithms are supported.
        tokenBucket({
           mode:"LIVE",
           // Tracked by IP address by default, but this can be customized
           refillRate:5,
           interval:5,
           capacity:10 
        })
    ],
}) 