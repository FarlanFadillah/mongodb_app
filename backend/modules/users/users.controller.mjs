import { asyncHandler } from "../../utils/asynchandler.mjs";
import { ExpressError } from "../../utils/ExpressError.mjs";
import * as userService from "./users.service.mjs";

export const register = asyncHandler(async (req, res, next) => {
    await userService.registerUser(req.matchedData);
    res.status(200).json({ success: true, msg: "User created successfully" });
});

export const login = asyncHandler(async (req, res, next) => {
    const body = req.matchedData;
    const token = await userService.login(body._id, body.password);
    res.status(200).json({ status: true, token });
});
