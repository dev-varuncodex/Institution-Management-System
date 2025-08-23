import React from "react";
import "./Contact.css";

const Contact = ({ selectedLanguage }) => {
  // Translation content for both English & Hindi
  const translations = {
    en: {
      mapTitle: "MAP WITH LOCATION",
      phone: "PHONE : 9999999999",
      email: "EMAIL : eagle@gmail.com",
      subtitle: "CONTACT WITH US!",
      title: "Get in Touch",
      placeholders: {
        name: "Your Name *",
        email: "Email Address *",
        phone: "Phone Number *",
        message: "Write your message *",
      },
      courses: [
        "Python Django Training",
        "MERN Stack Development",
        "Digital Marketing Training",
        "Flutter App Development",
        "Cybersecurity & Ethical Hacking"
      ],
      selectCourse: "Select Interested Course *",
      submit: "SUBMIT",
    },
    hi: {
      mapTitle: "स्थान के साथ नक्शा",
      phone: "PHONE : 9999999999",
      email: "EMAIL : eagle@gmail.com",
      subtitle: "हमसे संपर्क करें!",
      title: "संपर्क में रहें",
      placeholders: {
        name: "आपका नाम *",
        email: "ईमेल पता *",
        phone: "फ़ोन नंबर *",
        message: "अपना संदेश लिखें *",
      },
      courses: [
        "पायथन दजंगो प्रशिक्षण",
        "MERN स्टैक विकास",
        "डिजिटल मार्केटिंग प्रशिक्षण",
        "फ्लटर ऐप विकास",
        "साइबर सुरक्षा और एथिकल हैकिंग"
      ],
      selectCourse: "रुचिकर कोर्स चुनें *",
      submit: "जमा करें",
    },
  };

  // Select language content based on user's choice
  const lang = translations[selectedLanguage] || translations.en;

  return (
    <div className="contact-container">
      {/* MAP SECTION */}
      <div className="map-section">
        <iframe
          title="Eagle Academy Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3930.027116297499!2d76.30620517502918!3d9.981635173143156!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080c3a0e438f45%3A0xf22a4b8f99e7b1b3!2sEagle%20Academy!5e0!3m2!1sen!2sin!4v1695658481234!5m2!1sen!2sin"
          width="100%"
          height="400"
          style={{ border: "0" }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>

      {/* CONTACT CARDS */}
      <div className="contact-cards">
        <div className="contact-card">{lang.phone}</div>
        <div className="contact-card">{lang.email}</div>
      </div>

      {/* CONTACT FORM */}
      <div className="contact-form-section">
        <p className="contact-subtitle">{lang.subtitle}</p>
        <h2 className="contact-title">{lang.title}</h2>

        <form className="contact-form">
          <div className="form-row">
            <input type="text" placeholder={lang.placeholders.name} required />
            <input type="email" placeholder={lang.placeholders.email} required />
          </div>

          <div className="form-row">
            {/* DROPDOWN FOR COURSES */}
            <select className="select-course" required >
              <option value="">{lang.selectCourse}</option>
              {lang.courses.map((course, index) => (
                <option key={index} value={course}>
                  {course}
                </option>
              ))}
            </select>

            <input type="text" placeholder={lang.placeholders.phone} required />
          </div>

          <textarea placeholder={lang.placeholders.message} required></textarea>

          <button type="submit" className="submit-btn">
            {lang.submit}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
