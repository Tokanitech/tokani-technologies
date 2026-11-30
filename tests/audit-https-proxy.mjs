// Test-only TLS proxy. Keep the application's production CSP intact.
import https from "node:https";
import http from "node:http";
import { readFileSync } from "node:fs";
const key=readFileSync(process.env.AUDIT_TLS_KEY);
const cert=readFileSync(process.env.AUDIT_TLS_CERT);
https.createServer({key,cert},(req,res)=>{
 const upstream=http.request({hostname:"127.0.0.1",port:3000,path:req.url,method:req.method,headers:{...req.headers,"x-forwarded-proto":"https"}},response=>{
  res.writeHead(response.statusCode,response.headers);response.pipe(res);
 });
 upstream.on("error",()=>{if(!res.headersSent)res.writeHead(502);res.end("Audit upstream unavailable");});
 req.pipe(upstream);
}).listen(3443,"127.0.0.1");
