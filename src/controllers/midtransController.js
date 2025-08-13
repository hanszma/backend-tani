const midtransClient = require("midtrans-client");
const { db } = require("../config/firebase");

// Inisialisasi Snap Midtrans
const snap = new midtransClient.Snap({
  isProduction: false,
  serverKey: process.env.MIDTRANS_SERVER_KEY,
});

// CREATE TRANSACTION
const createTransaction = async (req, res) => {
  const { userId, cartItems, total, name, email, phone, address } = req.body;

  if (!userId || !cartItems?.length || !total || !name || !email) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const orderId = `ORDER-${Date.now()}-${Math.random()
    .toString(36)
    .substring(2, 8)}`;

  const parameter = {
    transaction_details: {
      order_id: orderId,
      gross_amount: Number(total),
    },
    customer_details: {
      first_name: name,
      email,
      phone,
      address,
    },
    item_details: cartItems.map((item) => ({
      id: item.id,
      name: item.name,
      price: Number(item.price),
      quantity: Number(item.quantity),
    })),
  };

  try {
    const transaction = await snap.createTransaction(parameter);

    // Simpan transaksi ke Firestore
    await db.collection("transactions").doc(orderId).set({
      userId,
      cartItems,
      total,
      name,
      email,
      phone,
      address,
      status: "pending",
      createdAt: new Date().toISOString(),
    });

    res.json({ token: transaction.token, orderId });
  } catch (error) {
    console.error("❌ Midtrans Error:", error);
    res.status(500).json({ error: "Failed to create transaction" });
  }
};

// MIDTRANS WEBHOOK NOTIFICATION
const midtransNotification = async (req, res) => {
  const notification = req.body;
  const orderId = notification.order_id;
  const transactionStatus = notification.transaction_status;

  console.log("📩 Midtrans notification received:", orderId);

  try {
    const transaksiRef = db.collection("transactions").doc(orderId);
    const transaksiSnap = await transaksiRef.get();

    if (!transaksiSnap.exists) {
      console.error("❌ Transaksi tidak ditemukan:", orderId);
      return res.status(404).send("Transaction not found");
    }

    const transaksiData = transaksiSnap.data();
    const userId = transaksiData.userId;

    // Ambil data user dari Firestore (opsional, jika mau update)
    let userInfo = {};
    if (userId) {
      const userRef = db.collection("users").doc(userId);
      const userSnap = await userRef.get();
      if (userSnap.exists) {
        const userData = userSnap.data();
        userInfo.name = userData.name || transaksiData.name || null;
        userInfo.email = userData.email || transaksiData.email || null;
        userInfo.phone || userData.phone || null,
        userInfo.address || userData.address || null
      }
    }

    // Update data transaksi
    await transaksiRef.update({
      status: transactionStatus,
      updatedAt: new Date().toISOString(),
      midtransData: notification,
      name: userInfo.name || transaksiData.name || null,
      email: userInfo.email || transaksiData.email || null,
      phone: userInfo.phone || transaksiData.phone || null,
      address: userInfo.address || transaksiData.address || null,
    });

    console.log("✅ Transaksi berhasil diperbarui:", orderId);

    // Kurangi stok jika berhasil
    if (
      transactionStatus === "settlement" ||
      transactionStatus === "capture" ||
      transactionStatus === "success"
    ) {
      const { cartItems } = transaksiData;
      const batch = db.batch();

      for (const item of cartItems) {
        const productRef = db.collection("products").doc(item.id);
        const productSnap = await productRef.get();

        if (productSnap.exists) {
          const currentStock = productSnap.data().stock || 0;
          const newStock = Math.max(currentStock - item.quantity, 0);
          batch.update(productRef, { stock: newStock });

          console.log(
            `🛒 Stok dikurangi: ${item.name} → ${currentStock} → ${newStock}`
          );
        } else {
          console.warn("⚠️ Produk tidak ditemukan:", item.id);
        }
      }

      await batch.commit();
      console.log("✅ Stok berhasil diperbarui untuk transaksi:", orderId);
    }

    return res.status(200).send("OK");
  } catch (err) {
    console.error("❌ Webhook Error:", err);
    return res.status(500).send("Internal Server Error");
  }
};

// OPTIONAL: MANUAL UPDATE STATUS
const updateTransactionStatus = async (req, res) => {
  const { orderId, status } = req.body;

  if (!orderId || !status) {
    return res.status(400).json({ error: "orderId dan status wajib diisi" });
  }

  try {
    const transaksiRef = db.collection("transactions").doc(orderId);
    const transaksiSnap = await transaksiRef.get();

    if (!transaksiSnap.exists) {
      return res.status(404).json({ error: "Transaksi tidak ditemukan" });
    }

    const transaksiData = transaksiSnap.data();

    await transaksiRef.update({
      status,
      updatedAt: new Date().toISOString(),
    });

    if (["paid", "settlement", "success"].includes(status)) {
      const { cartItems } = transaksiData;
      const batch = db.batch();

      for (const item of cartItems) {
        const productRef = db.collection("products").doc(item.id);
        const productSnap = await productRef.get();

        if (productSnap.exists) {
          const currentStock = productSnap.data().stock || 0;
          const newStock = Math.max(currentStock - item.quantity, 0);
          batch.update(productRef, { stock: newStock });
        }
      }

      await batch.commit();
      console.log("✅ Stok diperbarui manual untuk:", orderId);
    }

    res.status(200).json({ message: "Status berhasil diperbarui" });
  } catch (err) {
    console.error("❌ Error update status:", err);
    res.status(500).json({ error: "Gagal update status transaksi" });
  }
};

module.exports = {
  createTransaction,
  midtransNotification,
  updateTransactionStatus,
}; 