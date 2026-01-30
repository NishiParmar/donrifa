import crypto from "crypto";

// export const generateTranKey = (seed, nonce,secret) =>{
//     console.log("seed, nonce,secret", seed, nonce,secret);
//     const tranKey = sha1(`${nonce}${seed}${secret}`);
//     return tranKey;
// }


export const generateTranKey = (seed,nonceRaw,secret) => {
  if (!Buffer.isBuffer(nonceRaw)) {
    throw new Error("nonceRaw must be a Buffer");
  }

  const buffer = Buffer.concat([
    nonceRaw,                            
    Buffer.from(seed, "utf8"),
    Buffer.from(secret, "utf8"), 
  ]);

  const hash = crypto.createHash("sha1").update(buffer).digest("base64");
  return hash;
};


const sha1 =(data) => {

    const hash = crypto.createHash("sha1");
    const tranKey = hash.update(data).digest("base64");
    return tranKey;
  }

// return seed
export const generateSeed =() =>{
    const currentDate = new Date();
    const seed = currentDate.toISOString();
    return seed;
  }

 export const  generateExpiration =(paymentDurationMin) => {
    const currentDate = new Date();
    currentDate.setMinutes(currentDate.getMinutes() + paymentDurationMin);
    const expiration = currentDate.toISOString();
    return expiration;
  }

// return nounce
 export const generateNonce =() => {
    const nonce = crypto.randomBytes(16);
    return nonce
  }
 export const generateNonceBase64 =(nonce) => {
    return Buffer.from(nonce).toString("base64");
  }


