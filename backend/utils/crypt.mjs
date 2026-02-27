import bcrypt from "bcrypt";
import { ExpressError } from "./ExpressError.mjs";

export async function genHash(data) {
    return new Promise((resolve, reject) => {
        bcrypt.hash(data, 10, (err, hash) => {
            if (err) reject(new ExpressError(err.message));
            else resolve(hash);
        });
    });
}

export async function validateHash(data, hash) {
    return new Promise((resolve, reject) => {
        bcrypt.compare(data, hash, (err, res) => {
            if (err) reject(new ExpressError(err.message));
            else resolve(res);
        });
    });
}
