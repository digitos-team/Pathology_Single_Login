// user.controller.js
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import * as userService from "../services/user.service.js";
import * as authService from "../services/auth.service.js";
import { validateLoginRequest } from "../validations/user.validation.js";

export const registerUserController = asyncHandler(async (req, res) => {
  const user = await userService.registerUserService(req.body);

  res
    .status(201)
    .json(new ApiResponse(201, user, "User registered successfully"));
});

export const loginController = asyncHandler(async (req, res) => {
  validateLoginRequest(req.body);
  const { email, password } = req.body;
  const result = await authService.loginUser(email, password);

  const options = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    sameSite: process.env.NODE_ENV === "production" ? "None" : "Lax"
  };

  res
    .status(200)
    .cookie("accessToken", result.token, options)
    .json(new ApiResponse(200, result, "Login successful"));
});

export const updateUserController = asyncHandler(async (req, res) => {
  const userId = req.user.userId;
  const updated = await userService.updateUserService(userId, req.body);
  res.json(new ApiResponse(200, updated, "User profile updated"));
});

export const getLabDetailsController = asyncHandler(async (req, res) => {
  const adminId = req.user.userId;
  const lab = await userService.getLabDetailsService(adminId);
  res.json(new ApiResponse(200, lab, "Lab details fetched successfully"));
});

export const createOrupdateLabDetailsController = asyncHandler(async (req, res) => {
  const adminId = req.user.userId;
  const updatedLab = await userService.createOrupdateLabDetailsService(adminId, req.body);
  res.json(new ApiResponse(200, updatedLab, "Lab details updated successfully"));
});
