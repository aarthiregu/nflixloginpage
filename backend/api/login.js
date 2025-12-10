export default function handler(req, res) {
  if (req.method === "POST") {
    const { email, password } = req.body;

    // simple mock login
    if (email === "test@netflix.com" && password === "123456") {
      res.status(200).json({ message: "Login successful" });
    } else {
      res.status(401).json({ message: "Invalid credentials" });
    }
  } else {
    res.status(405).json({ message: "Method not allowed" });
  }
}
