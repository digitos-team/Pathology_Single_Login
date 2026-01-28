// src/routes/test.routes.js

import { Router } from "express";
import { authMiddleware } from "../middleware/user.middleware.js";
import { validate } from "../middleware/validate.middleware.js";
import * as testValidation from "../validations/labtest.validation.js";
import * as testController from "../controllers/labtest.controller.js";



const router = Router();

// All routes require authentication
router.use(authMiddleware);

/**
 * @route   POST /api/tests
 * @desc    Create new test
 * @access  Authenticated
 */
router.post(
    "/createtest",
    validate(testValidation.createTest),
    testController.createTest
);

/**
 * @route   GET /api/tests
 * @desc    Get all active tests
 * @access  Authenticated
 */
router.get(
    "/gettests",
    testController.getAllTests
);

/**
 * @route   GET /api/tests/:id
 * @desc    Get test by ID
 * @access  Authenticated
 */
router.get(
    "/gettestbyid/:id",
    testController.getTestById
);

/**
 * @route   PUT /api/tests/:id
 * @desc    Update test
 * @access  Authenticated
 */
router.put(
    "/updatetest/:id",
    validate(testValidation.updateTest),
    testController.updateTest
);

/**
 * @route   DELETE /api/tests/:id
 * @desc    Soft delete test
 * @access  Authenticated
 */
router.delete(
    "/:id",
    testController.deleteTest
);

export default router;