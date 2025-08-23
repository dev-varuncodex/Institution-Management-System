import React, { useState } from "react";
import "./Login.css";
import backgroundVideo from "../assets/background1.mp4"; // <-- Import your video

const Login = ({ selectedLanguage }) => {
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  // English & Hindi translations
  const translations = {
    en: {
      title: "Login",
      phone: "Phone Number",
      password: "Password",
      remember: "Remember me",
      login: "Login",
      registerText: "Don't have an account?",
      registerLink: "Register",
      invalidPhone: "Please enter a valid 10-digit phone number!",
      emptyFields: "Please fill all fields!"
    },
    hi: {
      title: "लॉगिन",
      phone: "फ़ोन नंबर",
      password: "पासवर्ड",
      remember: "मुझे याद रखें",
      login: "लॉगिन",
      registerText: "खाता नहीं है?",
      registerLink: "रजिस्टर करें",
      invalidPhone: "कृपया 10 अंकों का सही फ़ोन नंबर दर्ज करें!",
      emptyFields: "कृपया सभी विवरण भरें!"
    }
  };

  const lang = translations[selectedLanguage] || translations.en;

  // ✅ FIX: Properly define handlePhoneChange
  const handlePhoneChange = (e) => {
    const value = e.target.value;
    // Allow only numbers & restrict to 10 digits
    if (/^\d{0,10}$/.test(value)) {
      setPhone(value);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!phone || !password) {
      alert(lang.emptyFields);
      return;
    }

    if (phone.length !== 10) {
      alert(lang.invalidPhone);
      return;
    }

    alert(`${lang.phone}: ${phone}\n${lang.password}: ${password}`);
  };

  return (
    <div className="login-container">
      {/* Background Video */}
      <video autoPlay loop muted playsInline className="background-video">
        <source src={backgroundVideo} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Dark Overlay */}
      <div className="login-overlay">
        <div className="login-box">
          <h2 className="login-title">{lang.title}</h2>

          <form onSubmit={handleSubmit} className="login-form">
            {/* Phone Number */}
            <div className="input-group">
              <input
                type="text"
                placeholder={lang.phone}
                value={phone}
                onChange={handlePhoneChange}
                minLength={10}
                maxLength={10}
                required
              />
            </div>

            {/* Password */}
            <div className="input-group">
              <input
                type="password"
                placeholder={lang.password}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {/* Remember Me */}
            <div className="remember-me">
              <input type="checkbox" id="remember" />
              <label htmlFor="remember">{lang.remember}</label>
            </div>

            {/* Login Button */}
            <button type="submit" className="login-btn">
              {lang.login}
            </button>

          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
