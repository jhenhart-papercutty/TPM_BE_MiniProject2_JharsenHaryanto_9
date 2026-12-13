import express from "express";
import FighterTypeController from "../controllers/fighterTypeController.js";
import { ValidateFighterType } from "../middlewares/validator.js";

const router = express.Router();

router.get("/", FighterTypeController.GetAll);
router.get("/:id", FighterTypeController.GetById);
router.post("/", ValidateFighterType, FighterTypeController.Create);
router.put("/:id", ValidateFighterType, FighterTypeController.Update);
router.delete("/:id", FighterTypeController.Delete);

export default router;