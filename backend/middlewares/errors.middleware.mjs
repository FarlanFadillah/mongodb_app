import { ExpressError } from "../utils/ExpressError.mjs";

/**
 *
 * @param {ExpressError} err
 * @param {*} req
 * @param {*} res
 * @param {*} next
 */
export async function globalErrorHandler(err, req, res, next) {
    console.log("GLOBAL ERROR HANDLER");
    console.log(err.message);
    console.log(err.stack);
    res.status(err.http_status || 400).json({
        status: false,
        msg: err.message,
    });
}
