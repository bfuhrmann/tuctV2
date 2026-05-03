import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware";
import { authorize } from "../middlewares/role.middleware";

const router = Router();

//router.get("/", authMiddleware, authorize("ADMIN"), controller.list);