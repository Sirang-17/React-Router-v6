export const loginUser = async (email, password) => {
  // Fake server delay
  await new Promise((resolve) => setTimeout(resolve, 800));

  if (email === "user@gmail.com" && password === "123456") {
    return {
      success: true,
      token: "FAKE_JWT_TOKEN_123456789",
    };
  }

  return {
    success: false,
    message: "Invalid Credentials",
  };
};