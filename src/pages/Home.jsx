import React from "react";
import translations from "../translations";

const Home = ({ selectedLanguage }) => {
  // Pick the right translation; fallback → English
  const t = translations[selectedLanguage] || translations.en;

  return (
    <div className="container-fluid p-0" style={{ backgroundColor: "#fff" }}>
      {/* HERO SECTION */}
      <section className="container py-5">
        <div className="row align-items-center">
          {/* Left Content */}
          <div className="col-md-7">
            <h2 className="fw-bold" style={{ fontSize: "70px" }}>
              {t.heroTitle}
            </h2>
            <p
              className="fw-semibold"
              style={{ color: "#00A1B9", fontSize: "28px" }}
            >
              {t.heroSubtitle}
            </p>
            <a
              href="/contact"
              className="btn fw-bold px-4 py-2 mt-3"
              style={{
                backgroundColor: "#ffb703",
                color: "#000",
                borderRadius: "5px",
              }}
            >
              {t.contactUs} &nbsp; →
            </a>
          </div>

          {/* Right Image */}
          <div className="col-md-5 text-center">
            <img
              src="src/assets/HOME.png"
              alt="Training"
              className="img-fluid"
              style={{ border: "none", boxShadow: "none", maxHeight: "500px" }}
            />
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section
        className="py-3"
        style={{
          backgroundColor: "#00A1B9",
          color: "#fff",
          fontWeight: "600",
          textAlign: "center",
        }}
      >
        <div className="container">
          <div className="row">
            <div className="col-3"><h4>{t.years}</h4></div>
            <div className="col-3"><h4>{t.branches}</h4></div>
            <div className="col-3"><h4>{t.students}</h4></div>
            <div className="col-3"><h4>{t.offers}</h4></div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="container py-5">
        <div className="row align-items-start">
          {/* Left Side Content */}
          <div className="col-md-5">
            <h5 className="fw-semibold">{t.whyChooseUs}</h5>
            <h2 className="fw-bold" style={{ fontSize: "28px" }}>
              {t.elevateTitle}
            </h2>
            <p className="mt-3" style={{ color: "#444", fontSize: "16px" }}>
              {t.elevateDescription}
            </p>
            <a
              href="/contact"
              className="btn fw-bold px-4 py-2 mt-3"
              style={{
                backgroundColor: "#ffb703",
                color: "#000",
                borderRadius: "5px",
              }}
            >
              {t.contactUs} &nbsp; →
            </a>
          </div>

          {/* Right Side Boxes */}
          <div className="col-md-7">
            <div className="row g-3">
              {/* Expertise */}
              <div className="col-md-6">
                <div
                  className="p-3 h-100"
                  style={{ backgroundColor: "#bdfdb4", borderRadius: "5px" }}
                >
                  <h5 className="fw-bold">{t.expertise}</h5>
                  <p style={{ fontSize: "14px", color: "#222" }}>
                    {t.expertiseDesc}
                  </p>
                </div>
              </div>

              {/* Practical Experience */}
              <div className="col-md-6">
                <div
                  className="p-3 h-100"
                  style={{ backgroundColor: "#c6f6d5", borderRadius: "5px" }}
                >
                  <h5 className="fw-bold">{t.practical}</h5>
                  <p style={{ fontSize: "14px", color: "#222" }}>
                    {t.practicalDesc}
                  </p>
                </div>
              </div>

              {/* Comprehensive Curriculum */}
              <div className="col-md-6">
                <div
                  className="p-3 h-100"
                  style={{ backgroundColor: "#e0f7fa", borderRadius: "5px" }}
                >
                  <h5 className="fw-bold">{t.curriculum}</h5>
                  <p style={{ fontSize: "14px", color: "#222" }}>
                    {t.curriculumDesc}
                  </p>
                </div>
              </div>

              {/* Career Support */}
              <div className="col-md-6">
                <div
                  className="p-3 h-100"
                  style={{ backgroundColor: "#e5f9c5", borderRadius: "5px" }}
                >
                  <h5 className="fw-bold">{t.career}</h5>
                  <p style={{ fontSize: "14px", color: "#222" }}>
                    {t.careerDesc}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
