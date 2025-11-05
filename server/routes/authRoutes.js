import express from "express";
import passport from "passport";

const router = express.Router();

console.log("✅ authRoutes loaded");

// ✅ Test route
router.get("/", (req, res) => {
  res.send("✅ Auth route is working!");
});

// ✅ Start Google login
router.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

// ✅ Google callback
router.get(
  "/google/callback",
  passport.authenticate("google", {
    failureRedirect: "http://localhost:5173/login",
    successRedirect: "http://localhost:5173/search",
  })
);

// ✅ Start GitHub login
router.get(
  "/github",
  passport.authenticate("github", { scope: ["user:email"] })
);

// ✅ GitHub callback
router.get(
  "/github/callback",
  passport.authenticate("github", {
    failureRedirect: "http://localhost:5173/login",
    successRedirect: "http://localhost:5173/search",
  })
);

// ✅ Logout
router.get("/logout", (req, res, next) => {
  req.logout(err => {
    if (err) return next(err);
    res.redirect("http://localhost:5173/login");
  });
});

// ✅ Get current user
router.get("/user", (req, res) => {
  if (!req.user) return res.status(401).json({ message: "Unauthorized" });

  const { _id, displayName, email, profilePhoto, provider } = req.user;
  res.json({ _id, displayName, email, profilePhoto, provider });
});

export default router;
