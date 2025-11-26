import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const SplashScreen = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    materialUsers: 0,
    humanUsers: 0,
    incidentTypes: {
      infrastructureDamage: 0,
      supplyChainDestruction: 0,
      medicalEmergency: 0,
    },
  });

  const [language, setLanguage] = useState("en"); // 'en' or 'ar'

  useEffect(() => {
    // Fetch dashboard stats
    async function loadDashboardData() {
      try {
        // const res = await fetch("/api/dashboard-stats.json"); 
        const res = await fetch("/api/dashboard-stats"); // replace with your API
        const data = await res.json();
        setStats(data);
      } catch (err) {
        console.error(err);
      }
    }

    loadDashboardData();

    // Redirect to HomePage after 5 seconds
    const timer = setTimeout(() => {
      navigate("/homepage");
    }, 5000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif", minHeight: "100vh", background: "#f9f9f9" }}>
      {/* Language Switch */}
      <div style={{ textAlign: "right", marginBottom: "10px" }}>
        <button
          onClick={() => setLanguage(language === "en" ? "ar" : "en")}
          className="btn btn-outline-secondary btn-sm"
        >
          {language === "en" ? "العربية" : "English"}
        </button>
      </div>

      {/* Title */}
      <h1 style={{ textAlign: "center" }}>
        {language === "en" ? "About Organization and App" : "حول المنظمة والتطبيق"}
      </h1>

      {/* About Organization */}
      <h2>{language === "en" ? "About the Organization" : "حول المنظمة"}</h2>
      <p>
        {language === "en"
          ? "Integrity | Transparency | Community"
          : "النزاهة | الشفافية | المجتمع"}
      </p>

      {/* About App */}
      <h2>{language === "en" ? "About the App" : "حول التطبيق"}</h2>
      <p>
        {language === "en"
          ? "Manage incidents, users, and data efficiently in a secure environment."
          : "إدارة الحوادث والمستخدمين والبيانات بكفاءة في بيئة آمنة."}
      </p>

      {/* Quick Statistics Dashboard */}
      <h2>{language === "en" ? "Quick Statistics Dashboard" : "لوحة الإحصاءات السريعة"}</h2>
      <div style={{ display: "flex", justifyContent: "center", gap: "40px", margin: "20px 0", flexWrap: "wrap" }}>
        <div style={{ textAlign: "center" }}>
          <h3>${stats.materialUsers.toLocaleString()}</h3>
          <p>{language === "en" ? "Material Users" : "الخسائر المادية"}</p>
        </div>
        <div style={{ textAlign: "center" }}>
          <h3>{stats.humanUsers.toLocaleString()}</h3>
          <p>{language === "en" ? "Human Users" : "الخسائر البشرية"}</p>
        </div>
        <div style={{ textAlign: "center" }}>
          <h3>{stats.incidentTypes.infrastructureDamage}%</h3>
          <p>{language === "en" ? "Infrastructure Damage" : "ضرر البنية التحتية"}</p>
        </div>
        <div style={{ textAlign: "center" }}>
          <h3>{stats.incidentTypes.supplyChainDestruction}%</h3>
          <p>{language === "en" ? "Supply Chain Destruction" : "تدمير سلسلة التوريد"}</p>
        </div>
        <div style={{ textAlign: "center" }}>
          <h3>{stats.incidentTypes.medicalEmergency}%</h3>
          <p>{language === "en" ? "Medical Emergency" : "حالات الطوارئ الطبية"}</p>
        </div>
      </div>

      {/* Key Features */}
      <h2>{language === "en" ? "Key Features" : "الميزات الرئيسية"}</h2>
      <div style={{ display: "flex", justifyContent: "center", gap: "30px", margin: "20px 0", flexWrap: "wrap" }}>
        <div style={{ textAlign: "center" }}>
          <img src="icon1.png" alt="Feature Icon" width="50" />
          <p>{language === "en" ? "Incident & User Report" : "تقرير الحوادث والمستخدمين"}</p>
        </div>
        <div style={{ textAlign: "center" }}>
          <img src="icon2.png" alt="Feature Icon" width="50" />
          <p>{language === "en" ? "Secure Data Management" : "إدارة البيانات الآمنة"}</p>
        </div>
        <div style={{ textAlign: "center" }}>
          <img src="icon3.png" alt="Feature Icon" width="50" />
          <p>{language === "en" ? "Data Export & Analyze" : "تصدير البيانات وتحليلها"}</p>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div style={{ textAlign: "center", marginTop: "30px" }}>
        <a href="/profile" className="me-3">{language === "en" ? "Profile" : "الملف الشخصي"}</a>
        <a href="/data" className="me-3">{language === "en" ? "Data" : "البيانات"}</a>
        <a href="/view-download" className="me-3">{language === "en" ? "View & Download" : "عرض وتحميل"}</a>
        <a href="/dashboard">{language === "en" ? "Dashboard" : "لوحة القيادة"}</a>
      </div>
    </div>
  );
};

export default SplashScreen;
