const jwt = require('jsonwebtoken');
const secret = 'dharamdan@#$%^!@$#$';

function setUser(user) {
  // const payload = {
  //   ...user,
  // }
  
  return jwt.sign({
    id: user._id,
    email: user.email,
    name: user.name,
    role: user.role,
    loginTime: new Date().toLocaleString().split(",").join(""),
    loginHistory: user.loginHistory || [],
    usertasks: user.usertasks || [],
  }, secret);
}

function getUser(token) {
  try{
    if(!token) return null;
    return jwt.verify(token, secret);
  }
  catch(err)
  {
    return null;
  }
}

module.exports = {
  setUser,
  getUser,
};
