import * as validator from "../../utils/validator.mjs";

export const registerUserValidationRules = [
    ["_id", "first_name", "password"].map(validator.stringRequired),
    ["last_name", "email"].map(validator.stringOptional),
];

export const loginUserValidationRules = [
    ["_id", "password"].map(validator.stringRequired),
];
