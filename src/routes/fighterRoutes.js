import express from "express";
import fighterController from "../controllers/fighterController.js";
import { ValidateFighter } from "../middlewares/validator.js";

const router = express.Router();

router.get("/", fighterController.GetAll);
router.get("/:id", fighterController.GetById);
router.post("/", ValidateFighter, fighterController.Create);
router.put("/:id", ValidateFighter, fighterController.Update);
router.delete("/:id", fighterController.Delete);

export default router;