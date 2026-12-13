import express from "express";
import fighterRoutes from "./fighterRoutes.js";
import fighterTypeRoutes from "../routes/fighterTypeRoutes.js";

const router = express.Router();

router.use("/fighters", fighterRoutes);
router.use("/types", fighterTypeRoutes);

export default router;