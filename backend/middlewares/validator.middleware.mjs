import { validationResult, matchedData } from "express-validator";
import { asyncHandler } from "../utils/asynchandler.mjs";
import { ExpressError } from "../utils/ExpressError.mjs";

export const validate = asyncHandler(async (req, res, next) => {
    const result = validationResult(req);
    // console.log(result);
    if (result.errors.length > 0) {
        // TODO
        const errors = [];
        result.errors.forEach((val) => {
            errors.push({ field: val.path, msg: val.msg });
        });

        return res
            .status(400)
            .json({ success: false, msg: "Validation failed", errors });
    }
    req.matchedData = matchedData(req);
    next();
});
