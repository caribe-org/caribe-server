import { Files } from "files-sdk"; 
import { r2 } from "files-sdk/r2"; 

const adapter = r2({
    accountId: process.env.CLOUDFLARE_ACCOUNT_ID!,
})

const storage = new Files({
   adapter, 
})