const express = require("express");
const {
  createTransaction,
  midtransNotification,
  updateTransactionStatus,
} = require("../controllers/midtransController");

const router = express.Router();

// CREATE TRANSACTION
router.post("/create-transaction", createTransaction);

// MIDTRANS WEBHOOK NOTIFICATION
router.post("/midtrans-notification", midtransNotification);

// OPTIONAL: MANUAL UPDATE STATUS
router.post("/update-transaction-status", updateTransactionStatus);

module.exports = router;
