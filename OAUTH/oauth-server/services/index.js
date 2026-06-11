//helper function to secure out token

function setSecureCookie(res, token) {
  res.cookie("access_token", token, {
    httpOnly: true,
    maxAge: 60 * 1000,
  });
  return res;
}

module.exports = { setSecureCookie };
