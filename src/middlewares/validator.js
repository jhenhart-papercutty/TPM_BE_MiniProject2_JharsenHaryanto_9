const ALLOWED_ELEMENTS = ["Fire", "Water", "Earth"];

const CreateValidationError = (message) => {
    const err = new Error(message);
    err.statusCode = 400;
    return err;
};

export const ValidateFighter = (req, res, next) => {
    const { name, hp, atk, sp_atk, typeId } = req.body ?? {};
    const cleanName = String(name ?? "").trim();
    const numericHp = Number(hp);
    const numericAtk = Number(atk);
    const numericTypeId = Number(typeId);

    if (!cleanName) {
        return next(CreateValidationError("Fighter name is required."));
    }
    if (!Number.isFinite(numericHp) || numericHp < 10 || numericHp > 999) {
        return next(CreateValidationError("HP must be between 10 and 999."));
    }
    if (!Number.isFinite(numericAtk) || numericAtk < 5 || numericAtk > 200) {
        return next(CreateValidationError("Attack must be between 5 and 200."));
    }
    if (!ALLOWED_ELEMENTS.includes(sp_atk)) {
        return next(CreateValidationError("sp_atk must be Fire, Water, or Earth."));
    }
    if (!Number.isInteger(numericTypeId) || numericTypeId <= 0) {
        return next(CreateValidationError("Valid typeId is required."));
    }

    return next();
};

export const ValidateFighterType = (req, res, next) => {
    const cleanName = String(req.body?.name ?? "").trim();
    if (!cleanName) {
        return next(CreateValidationError("Type name is required."));
    }
    return next();
};