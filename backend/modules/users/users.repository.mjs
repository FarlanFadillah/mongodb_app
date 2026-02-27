import { ExpressError } from "../../utils/ExpressError.mjs";
import userModel from "./users.model.mjs";

/**
 *
 * @param {Object} data
 */
export async function createUser(data) {
    try {
        await userModel.insertOne(data);
    } catch (error) {
        if (error.message.includes("11000"))
            throw new ExpressError("ID has already been used");
        throw new ExpressError(error.message);
    }
}

/**
 *
 * @param {String} _id
 * @returns
 */
export async function getUser(_id) {
    try {
        return await userModel.findOne({ _id: _id });
    } catch (error) {
        throw new ExpressError(error.message);
    }
}
