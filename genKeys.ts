import {
  ApplicationServerKeys,
  setWebCrypto,
} from "./webpush-webcrypto/webpush.js";

setWebCrypto(crypto);

const keys = await ApplicationServerKeys.generate();
const jsonKeys = await keys.toJSON();

console.log("Generated VAPID Keys:");
console.log(jsonKeys);

await Deno.writeTextFile(
  "./.env",
  `PUBLIC_KEY=${jsonKeys.publicKey}\nPRIVATE_KEY=${jsonKeys.privateKey}`,
);

console.log("\nKeys saved to .env file");
