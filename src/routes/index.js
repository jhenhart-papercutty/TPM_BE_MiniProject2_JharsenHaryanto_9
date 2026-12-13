import express from "express";
import fighterRoutes from "./fighterRoutes.js";

const router = express.Router();

router.use("/fighters", fighterRoutes);
// Nanti saat model ke-2 siap: router.use("/elements", elementRoutes);

export default router;