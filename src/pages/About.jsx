import React from "react";
import "./About.css";
import aboutImage from "../assets/About.jpeg";
import { useNavigate } from "react-router-dom";

const About = ({ selectedLanguage }) => {
  const navigate = useNavigate();

  const content = {
    en: {
      title: "EAGLE ACADEMY",
      button: "CONTACT US ➝",
      paragraph1:
        "At Eagle Academy, we provide a personalized one-to-one learning environment where students interact closely with mentors, allowing them to freely ask questions, seek clarifications, and build a deeper understanding of concepts. By resolving doubts instantly, learners gain confidence and strengthen their subject knowledge.",
      paragraph2:
        "Our hands-on training focuses on learning by doing. Instead of just giving instructions, trainers guide students through practical tasks, helping them develop real-world skills.",
      paragraph3:
        "Recognized as one of the best software training institutes in Ernakulam, Eagle Academy offers an ideal mix of technical training and soft skills development. We conduct activities to prepare students for Group Discussions (GD) and Just a Minute (JAM), organize mock interviews, and provide detailed feedback. Additionally, our daily aptitude tests sharpen problem-solving skills and enhance students’ confidence for competitive assessments and job interviews.",
      trainersTitle: "OUR TRAINERS",
      trainers: [
        "✅ Use simple, yet industry-relevant examples",
        "✅ Explain concepts in simple terms",
        "✅ Conduct review tests once in two weeks",
        "✅ Adjust the training plan based on student performance",
      ],
    },
    hi: {
      title: "ईगल अकादमी",
      button: "संपर्क करें ➝",
      paragraph1:
        "ईगल अकादमी में, हम एक व्यक्तिगत एक-से-एक सीखने का वातावरण प्रदान करते हैं जहाँ छात्र मेंटर्स के साथ निकटता से बातचीत करते हैं, प्रश्न पूछ सकते हैं, संदेह दूर कर सकते हैं और अवधारणाओं की गहरी समझ विकसित कर सकते हैं। तुरंत संदेह दूर करने से, छात्र आत्मविश्वास प्राप्त करते हैं और अपनी विषय ज्ञान को मजबूत करते हैं।",
      paragraph2:
        "हमारा हैंड्स-ऑन प्रशिक्षण सीखते हुए करने पर केंद्रित है। सिर्फ निर्देश देने के बजाय, प्रशिक्षक छात्रों को व्यावहारिक कार्यों के माध्यम से मार्गदर्शन करते हैं, जिससे वे वास्तविक दुनिया के कौशल विकसित कर सकें।",
      paragraph3:
        "ईगल अकादमी, एर्नाकुलम में सर्वश्रेष्ठ सॉफ्टवेयर प्रशिक्षण संस्थानों में से एक के रूप में मान्यता प्राप्त है। हम तकनीकी प्रशिक्षण और सॉफ्ट स्किल विकास का आदर्श मिश्रण प्रदान करते हैं। हम छात्रों को ग्रुप डिस्कशन (GD) और जस्ट ए मिनट (JAM) की तैयारी कराते हैं, मॉक इंटरव्यू आयोजित करते हैं और विस्तृत फीडबैक प्रदान करते हैं। इसके अलावा, हमारी दैनिक एप्टीट्यूड टेस्ट समस्या-समाधान कौशल को तेज करती हैं और छात्रों के आत्मविश्वास को बढ़ाती हैं।",
      trainersTitle: "हमारे प्रशिक्षक",
      trainers: [
        "✅ सरल और उद्योग-संबंधित उदाहरणों का उपयोग करें",
        "✅ अवधारणाओं को आसान भाषा में समझाएं",
        "✅ हर दो हफ्ते में समीक्षा परीक्षण करें",
        "✅ छात्र के प्रदर्शन के अनुसार प्रशिक्षण योजना बदलें",
      ],
    },
  };

  const data = selectedLanguage === "hi" ? content.hi : content.en;

  return (
    <div className="about-container">
      {/* HERO SECTION */}
      <div className="about-hero">
        <h1 className="about-title">{data.title}</h1>
        <button className="about-btn" onClick={() => navigate("/contact")}>
          {data.button}
        </button>
      </div>

      {/* ABOUT CONTENT */}
      <div className="about-content">
        <div className="about-text">
          <p>{data.paragraph1}</p>
          <p>{data.paragraph2}</p>
          <p>{data.paragraph3}</p>
        </div>

        <div className="about-image">
          <img src={aboutImage} alt="Eagle Academy" />
        </div>
      </div>

      {/* TRAINERS SECTION */}
      <div className="trainers-section">
        <h2>{data.trainersTitle}</h2>
        <ul>
          {data.trainers.map((point, index) => (
            <li key={index}>{point}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default About;
