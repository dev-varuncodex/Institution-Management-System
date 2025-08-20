import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./Courses.css";
import courseImage from "../assets/COURSE.png";
import chooseImg from "../assets/choose.jpeg";
import learnImg from "../assets/learn.jpeg";
import placedImg from "../assets/placed.jpeg";

const courseDetails = {
  python: {
    en: {
      title: "Python Django Training",
      subtitle: "Accredited by ASAP Kerala",
      duration: "6 months hands-on offline & online training available",
      syllabusLink: "#",
      features: [
        "✅ Real-Time Experts as Trainers",
        "✅ LIVE Project",
        "✅ Certification",
        "✅ Affordable Fees",
        "✅ Flexibility",
        "✅ Placement Support",
        "✅ ASAP Accredited Certification"
      ]
    },
    hi: {
      title: "पायथन दजंगो प्रशिक्षण",
      subtitle: "एएसएपी केरल द्वारा मान्यता प्राप्त",
      duration: "6 महीने का प्रायोगिक ऑफलाइन और ऑनलाइन प्रशिक्षण",
      syllabusLink: "#",
      features: [
        "✅ वास्तविक समय विशेषज्ञ प्रशिक्षक",
        "✅ लाइव प्रोजेक्ट",
        "✅ प्रमाणन",
        "✅ किफायती शुल्क",
        "✅ लचीलापन",
        "✅ प्लेसमेंट सहायता",
        "✅ एएसएपी मान्यता प्राप्त प्रमाणपत्र"
      ]
    }
  },
  mern: {
    en: {
      title: "MERN Stack Development",
      subtitle: "Become a Full-Stack Developer",
      duration: "5 months practical offline & online training available",
      syllabusLink: "#",
      features: [
        "✅ React, Node, MongoDB & Express",
        "✅ Build Real-World Projects",
        "✅ Certification Included",
        "✅ Placement Assistance"
      ]
    },
    hi: {
      title: "MERN स्टैक विकास",
      subtitle: "फुल-स्टैक डेवलपर बनें",
      duration: "5 महीने का प्रायोगिक ऑफलाइन और ऑनलाइन प्रशिक्षण",
      syllabusLink: "#",
      features: [
        "✅ React, Node, MongoDB और Express",
        "✅ वास्तविक प्रोजेक्ट बनाएं",
        "✅ प्रमाणन शामिल",
        "✅ प्लेसमेंट सहायता"
      ]
    }
  },
  "digital-marketing": {
    en: {
      title: "Digital Marketing Training",
      subtitle: "Master SEO, Ads & Analytics",
      duration: "4 months advanced offline & online training",
      syllabusLink: "#",
      features: [
        "✅ SEO + SEM + PPC + Social Media Marketing",
        "✅ Hands-On Projects",
        "✅ Certification Included",
        "✅ Placement Support"
      ]
    },
    hi: {
      title: "डिजिटल मार्केटिंग प्रशिक्षण",
      subtitle: "SEO, विज्ञापन और एनालिटिक्स में महारत हासिल करें",
      duration: "4 महीने का उन्नत ऑफलाइन और ऑनलाइन प्रशिक्षण",
      syllabusLink: "#",
      features: [
        "✅ SEO + SEM + PPC + सोशल मीडिया मार्केटिंग",
        "✅ हैंड्स-ऑन प्रोजेक्ट्स",
        "✅ प्रमाणन शामिल",
        "✅ प्लेसमेंट सहायता"
      ]
    }
  },
  flutter: {
    en: {
      title: "Flutter App Development",
      subtitle: "Build Cross-Platform Mobile Apps",
      duration: "5 months intensive training available",
      syllabusLink: "#",
      features: [
        "✅ Learn Dart & Flutter",
        "✅ Build Android + iOS Apps",
        "✅ Live Project",
        "✅ Certification Included"
      ]
    },
    hi: {
      title: "फ्लटर ऐप विकास",
      subtitle: "क्रॉस-प्लेटफ़ॉर्म मोबाइल ऐप्स बनाएं",
      duration: "5 महीने का गहन प्रशिक्षण उपलब्ध",
      syllabusLink: "#",
      features: [
        "✅ डार्ट और फ्लटर सीखें",
        "✅ एंड्रॉइड + iOS ऐप्स बनाएं",
        "✅ लाइव प्रोजेक्ट",
        "✅ प्रमाणन शामिल"
      ]
    }
  },
  cybersecurity: {
    en: {
      title: "Cybersecurity & Ethical Hacking",
      subtitle: "Secure the Digital World",
      duration: "6 months advanced training available",
      syllabusLink: "#",
      features: [
        "✅ Learn Cybersecurity & Networking",
        "✅ Hands-On Ethical Hacking",
        "✅ Certification Included",
        "✅ Placement Assistance"
      ]
    },
    hi: {
      title: "साइबर सुरक्षा और एथिकल हैकिंग",
      subtitle: "डिजिटल दुनिया को सुरक्षित बनाएं",
      duration: "6 महीने का उन्नत प्रशिक्षण उपलब्ध",
      syllabusLink: "#",
      features: [
        "✅ साइबर सुरक्षा और नेटवर्किंग सीखें",
        "✅ हैंड्स-ऑन एथिकल हैकिंग",
        "✅ प्रमाणन शामिल",
        "✅ प्लेसमेंट सहायता"
      ]
    }
  }
};

const Courses = ({ selectedLanguage }) => {
  const { courseId } = useParams();
  const course = courseDetails[courseId] || courseDetails["python"];
  const langData = course[selectedLanguage] || course["en"];
  const navigate = useNavigate();

  return (
    <div className="courses-container">
      <div className="courses-content">
        {/* LEFT CONTENT */}
        <div className="course-text">
          <h1 className="course-title">{langData.title}</h1>
          <h3 className="course-subtitle">{langData.subtitle}</h3>

          <ul className="features-list">
            {langData.features.map((feature, index) => (
              <li key={index}>{feature}</li>
            ))}
          </ul>

          <button className="contact-btn" onClick={() => navigate("/contact")}>
            {selectedLanguage === "hi" ? "संपर्क करें" : "CONTACT US"}
          </button>
        </div>

        {/* RIGHT IMAGE */}
        <div className="course-image-container">
          <img src={courseImage} alt={langData.title} className="course-image" />
        </div>
      </div>

      {/* BLUE COURSE INFO BAR */}
      <div className="course-info">
        <p>
          <strong>
            {selectedLanguage === "hi" ? "कोर्स की अवधि:" : "COURSE DURATION:"}
          </strong>{" "}
          {langData.duration}
        </p>
        <p>
          <strong>
            {selectedLanguage === "hi" ? "सिलेबस:" : "SYLLABUS:"}
          </strong>{" "}
          <a href={langData.syllabusLink}>
            {selectedLanguage === "hi"
              ? "डाउनलोड करने के लिए यहां क्लिक करें"
              : "click here to download"}
          </a>
        </p>
      </div>

      {/* PLACEMENT SECTION */}
      <div className="placement-section">
        <p className="section-subtitle">
          {selectedLanguage === "hi" ? "📘 हम क्या पेशकश करते हैं" : "📘 WHAT WE OFFER"}
        </p>
        <h2 className="section-title">
          {selectedLanguage === "hi"
            ? "हम आपको प्लेसमेंट में कैसे मदद करते हैं?"
            : "How can we help you get placed?"}
        </h2>

        <div className="placement-steps">
          <div className="step">
            <img src={chooseImg} alt="Choose Your Course" />
            <h3>{selectedLanguage === "hi" ? "अपना कोर्स चुनें" : "Choose Your Course"}</h3>
            <p>
              {selectedLanguage === "hi"
                ? "अपने लक्ष्यों को समझें और सही कोर्स चुनें।"
                : "Understand your goals to select the right programming language and course."}
            </p>
          </div>
          <div className="step">
            <img src={learnImg} alt="Start Learn" />
            <h3>{selectedLanguage === "hi" ? "सीखना शुरू करें" : "Start Learn"}</h3>
            <p>
              {selectedLanguage === "hi"
                ? "सफलता के लिए आवश्यक ज्ञान और कौशल प्राप्त करें।"
                : "Gain the knowledge, skills, and expertise you need to succeed."}
            </p>
          </div>
          <div className="step">
            <img src={placedImg} alt="We Help You Get Placed" />
            <h3>
              {selectedLanguage === "hi"
                ? "हम आपको प्लेसमेंट में मदद करते हैं"
                : "We Help You to Get Placed"}
            </h3>
            <p>
              {selectedLanguage === "hi"
                ? "कोर्स पूरा करने के बाद, हम आपको सही नौकरी दिलाने में मदद करते हैं।"
                : "After completing the program, we assist you in securing a job in your field."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Courses;
