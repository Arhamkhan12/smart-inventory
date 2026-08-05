import express from "express";

import {
  getNotifications,
  markAsRead,
  deleteNotification,
} from "../controllers/notificationController.js";

const router = express.Router();

// Get All Notifications
router.get("/", getNotifications);

// Mark as Read
router.put("/:id", markAsRead);

// Delete Notification
router.delete("/:id", deleteNotification);

export default router;