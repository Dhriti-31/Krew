const signup = (req, res) => {
  const { name, email, password, collegeId, rollNumber } = req.body;

  if (!name || !email || !password || !collegeId || !rollNumber) {
    return res.status(400).json({
      success: false,
      message: "All fields are required.",
    });
  }

  res.status(201).json({
    success: true,
    message: "Signup API is working!",
    user: {
      name,
      email,
      collegeId,
      rollNumber,
    },
  });
};

const login = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Email and password are required.",
    });
  }

  res.status(200).json({
    success: true,
    message: "Login API is working!",
  });
};

module.exports = { signup, login };