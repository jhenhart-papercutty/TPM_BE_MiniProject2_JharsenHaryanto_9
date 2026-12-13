import express from "express";
import fighterController from "../controllers/fighterController.js";

const router = express.Router();

router.get("/", fighterController.GetAllFighters);
router.get("/:id", fighterController.GetFighterById);
router.post("/", fighterController.CreateFighter);
router.put("/:id", fighterController.UpdateFighter);
router.delete("/:id", fighterController.DeleteFighter);

export default router;