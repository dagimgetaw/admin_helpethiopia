import bcrypt from "bcryptjs";
import AdminModel from "../models/admin.model.js";
import ConnectDB from "../database/mongodb.js";

const createAdmin = async () => {
  try {
    await ConnectDB(); // ✅ CONNECT FIRST

    const hashedPassword = await bcrypt.hash("@#help&ethiopia2026_", 12);

    await AdminModel.create({
      email: "superhelpethiopia@gmail.com",
      password: hashedPassword,
      isSuperAdmin: true,
    });

    console.log("✅ Admin created successfully");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error creating admin:", error);
    process.exit(1);
  }
};

createAdmin();
