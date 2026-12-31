import express from "express";
// import { UserController  } from "../../controllers/index.js";
import * as UserController from "../../controllers/user.controller.js"


const router = express.Router();

router.get("/:id", UserController.getUser)
router.get("/", UserController.getUsers)
router.get("/", UserController.createtUser)
router.get("/:id", UserController.deleteUser)
router.get("/:id", UserController.blocktUser)

export default router;