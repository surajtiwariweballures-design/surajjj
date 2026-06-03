import express from "express";

import {createUser, deleteUser, getUser, updateUser, userGetById} from "./user.controller.js"

const router = express.Router();

router.post("/", createUser);
router.get("/", getUser);
router.get("/:id",userGetById);
router.put("/:id",updateUser);
router.delete("/:id",deleteUser)

export default router;