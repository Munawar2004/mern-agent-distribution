const Admin = require("../models/Admin");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.login = async (req, res) => {
  const { email, password } = req.body;

  // 🔹 Auto-create admin (ONLY for machine test)
  let admin = await Admin.findOne({ email });

  if (!admin) {
    const hashedPassword = await bcrypt.hash(password, 10);

    admin = new Admin({
      email,
      password: hashedPassword
    });

    await admin.save();
  }

  const isMatch = await bcrypt.compare(password, admin.password);
  if (!isMatch) {
    return res.status(400).json({ message: "Invalid credentials" });
  }

  const token = jwt.sign(
    { id: admin._id },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  res.json({ token });
};
