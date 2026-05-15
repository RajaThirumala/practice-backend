import {Router} from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import { createNewCourse } from "../controllers/courseController.js";

const courseRouter = Router();

courseRouter.post("/", asyncHandler(createNewCourse))

export default courseRouter;