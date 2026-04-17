const express = require("express");
const router = express.Router();
const { getNotifications, markAllRead, dismissNotification, getAdminNotifications, resolveBorrowRequest } = require("../controllers/notificationController");
const { protect, adminOnly } = require("../middleware/authMiddleware");

router.use(protect);
router.get("/", getNotifications);
router.put("/readAll", markAllRead);
router.delete("/:id", dismissNotification);

// Admin routes
router.get("/admin", adminOnly, getAdminNotifications);
router.post("/admin/resolve/:id", adminOnly, resolveBorrowRequest);

module.exports = router;
