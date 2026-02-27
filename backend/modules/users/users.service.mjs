import * as userRepo from "./users.repository.mjs";
import * as crypt from "../../utils/crypt.mjs";
import * as jwt from "../../utils/jwt.mjs";
import { ExpressError } from "../../utils/ExpressError.mjs";

/**
 *
 * @param {Object} data
 */
export async function registerUser(data) {
    try {
        const hash = await crypt.genHash(data.password);
        delete data.password;
        await userRepo.createUser({ ...data, hash });
    } catch (error) {
        throw error;
    }
}

/**
 *
 * @param {String} _id
 * @param {String} password
 */
export async function login(_id, password) {
    try {
        const user = await userRepo.getUser(_id);
        const valid = await crypt.validateHash(password, user.hash);
        if (!valid) throw new ExpressError("Password mismatch");

        return await jwt.signUser({ username: user._id });
    } catch (error) {
        throw error;
    }
}
