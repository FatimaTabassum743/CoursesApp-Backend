// @desc    Validate teacher password
// @route   POST /api/auth/teacher-login
// @access  Public (password checked server-side)
export const teacherLogin = async (req, res, next) => {
  try {
    const { password } = req.body;

    if (!password) {
      return res.status(400).json({ message: "Password is required" });
    }

    const expected = process.env.TEACHER_PASSWORD || "1234";

    if (password !== expected) {
      return res.status(401).json({ message: "Invalid teacher password" });
    }

    // Future-ready: could issue JWT here
    res.json({
      message: "Teacher authenticated",
      token: null
    });
  } catch (error) {
    next(error);
  }
};