const express = require("express");
const axios = require("axios");
const cors = require("cors");
const { setSecureCookie } = require("./services/index");
const cookieParser = require("cookie-parser");
const { verifyAccessToken } = require("./middleware/index");
require("dotenv").config();

const app = express();
const port = process.env.PORT || 4000;

app.use(express.json());
app.use(
  cors({
    origin: "*",
    credentials: true,
  }),
);
app.use(cookieParser());

app.get("/", (req, res) => {
  res.send(`<h1>Welcome to oAuth api service.</h1>`);
});

app.get("/user/profile/github", verifyAccessToken, async (req, res) => {
  try {
    const { access_token } = req.cookies;
    const githubUserDataResponse = await axios.get(
      `https://api.github.com/user`,
      {
        headers: {
          Authorization: `Bearer ${access_token}`,
        },
      },
    );

    res.json({ user: githubUserDataResponse.data });
  } catch (error) {
    res.status(500).json({ error: "could not fetch user github profile" });
  }
});

app.get("/user/profile/google", verifyAccessToken, async (req, res) => {
  try {
    const { access_token } = req.cookies;
    const googleUserDataResponse = await axios.get(
      `https://www.googleapis.com/oauth2/v2/userinfo`,
      {
        headers: {
          Authorization: `Bearer ${access_token}`,
        },
      },
    );

    res.json({ user: googleUserDataResponse.data });
  } catch (error) {
    res.status(500).json({ error: "could not fetch user google profile" });
  }
});

app.get("/auth/github", (req, res) => {
  const githubAuthURL = `https://github.com/login/oauth/authorize?client_id=${
    process.env.GITHUB_CLIENT_ID
  }&scope=user,repo,security_events`;
  res.redirect(githubAuthURL);
});

app.get("/auth/github/callback", async (req, res) => {
  const { code } = req.query;
  try {
    const tokenResponse = await axios.post(
      `https://github.com/login/oauth/access_token`,
      {
        client_id: process.env.GITHUB_CLIENT_ID,
        client_secret: process.env.GITHUB_CLIENT_SECRET,
        code,
      },
      { headers: { Accept: "application/json" } },
    );

    const accessToken = tokenResponse.data.access_token;
    // res.cookie("access_token", accessToken);
    setSecureCookie(res, accessToken);

    return res.redirect(`${process.env.FRONTEND_URL}/v2/profile/github`);
  } catch (error) {
    res.status(500).json(error);
  }
});

app.get("/auth/google", (req, res) => {
  const googleAuthUrl = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${
    process.env.GOOGLE_CLIENT_ID
  }&redirect_uri=http://localhost:${port}/auth/google/callback&response_type=code&scope=openid%20profile%20email`;

  res.redirect(googleAuthUrl);
});

app.get("/auth/google/callback", async (req, res) => {
  const { code } = req.query;
  if (!code) {
    return res.status(400).send("Authorization code not provided");
  }

  let accessToken;

  try {
    const params = new URLSearchParams({
      client_id: process.env.GOOGLE_CLIENT_ID,
      client_secret: process.env.GOOGLE_CLIENT_SECRET,
      code,
      grant_type: "authorization_code",
      redirect_uri: `http://localhost:${port}/auth/google/callback`,
    });

    console.log(params.toString());

    const tokenResponse = await axios.post(
      `https://oauth2.googleapis.com/token`,
      params,
      {
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
      },
    );

    accessToken = tokenResponse.data.access_token;
    // res.cookie("access_token", accessToken);
    setSecureCookie(res, accessToken);
    return res.redirect(`${process.env.FRONTEND_URL}/v2/profile/google`);
  } catch (error) {
    console.log(error);
    //console.log(error.response?.headers);
  }
});

app.listen(port, () => {
  console.log(`app backend is runing on port ${port} `);
});
