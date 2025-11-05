import passport from "passport";
import GoogleStrategy from "passport-google-oauth20";
import GitHubStrategy from "passport-github2";
import FacebookStrategy from "passport-facebook";
import User from "../models/User.js";
import dotenv from "dotenv";

dotenv.config();

passport.serializeUser((user, done) => done(null, user._id));
passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id);
    done(null, user);
  } catch (err) {
    done(err, null);
  }
});

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: "http://localhost:5000/auth/google/callback",
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        let existingUser = await User.findOne({ providerId: profile.id });
        if (existingUser) return done(null, existingUser);

        const newUser = await User.create({
          providerId: profile.id,
          provider: "google",
          name: profile.displayName,
          email: profile.emails[0].value,
          profilePhoto: profile.photos[0].value,
        });
        done(null, newUser);
      } catch (err) {
        done(err, null);
      }
    }
  )
);

// ✅ GitHub Strategy
passport.use(
  new GitHubStrategy.Strategy(
    {
      clientID: process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,
      callbackURL: "/auth/github/callback",
    },
    async (accessToken, refreshToken, profile, done) => {
      const existingUser = await User.findOne({ providerId: profile.id });
      if (existingUser) return done(null, existingUser);
      const newUser = await User.create({
        providerId: profile.id,
        provider: "github",
        name: profile.displayName || profile.username,
        profilePhoto: profile.photos[0].value,
      });
      done(null, newUser);
    }
  )
);

// ✅ Facebook Strategy
// passport.use(
//   new FacebookStrategy.Strategy(
//     {
//       clientID: process.env.FACEBOOK_CLIENT_ID,
//       clientSecret: process.env.FACEBOOK_CLIENT_SECRET,
//       callbackURL: "/auth/facebook/callback",
//       profileFields: ["id", "displayName", "photos", "email"],
//     },
//     async (accessToken, refreshToken, profile, done) => {
//       const existingUser = await User.findOne({ providerId: profile.id });
//       if (existingUser) return done(null, existingUser);
//       const newUser = await User.create({
//         providerId: profile.id,
//         provider: "facebook",
//         name: profile.displayName,
//         profilePhoto: profile.photos[0].value,
//       });
//       done(null, newUser);
//     }
//   )
// );

export default passport;
