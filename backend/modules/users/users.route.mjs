import express from "express";
import { login, register } from "./users.controller.mjs";
import {
    loginUserValidationRules,
    registerUserValidationRules,
} from "./users.validator.mjs";
import { validate } from "../../middlewares/validator.middleware.mjs";

const router = express.Router();

router.post("/register", ...registerUserValidationRules, validate, register);
router.post("/login", ...loginUserValidationRules, validate, login);

export default router;
