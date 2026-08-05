import Notification from "../models/Notification.js";

// =============================
// Get All Notifications
// =============================
export const getNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find()
      .sort({ createdAt: -1 })
      .limit(20);

    res.status(200).json(notifications);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// =============================
// Mark As Read
// =============================
export const markAsRead = async (req, res) => {
  try {

    const notification =
      await Notification.findByIdAndUpdate(
        req.params.id,
        {
          isRead: true,
        },
        {
          new: true,
        }
      );

    res.status(200).json(notification);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// =============================
// Delete Notification
// =============================
export const deleteNotification = async (req, res) => {
  try {

    await Notification.findByIdAndDelete(
      req.params.id
    );

    res.status(200).json({
      message: "Notification Deleted",
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};