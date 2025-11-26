// src/pages/About.jsx
import React from "react";
import Header from "../component/layout/Header";
import Footer from "../component/layout/Footer";
import { FaUsers, FaChartLine, FaShieldAlt } from "react-icons/fa";

const About = () => {
  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      <Header />

      <main className="flex-grow-1 container py-5">
        {/* Hero / App Intro */}
        <section className="text-center mb-5">
          <h1 className="display-4 fw-bold mb-3">About PNGO & the App</h1>
          <p className="lead mx-auto" style={{ maxWidth: 800 }}>
            As part of the Palestinian NGO Network’s (PNGO) efforts to document the impact of the aggression and war on civil society organizations and their staff, a new database has been established to monitor and record casualties and damages affecting NGOs.
          </p>
        </section>

        {/* Mission / Purpose Cards */}
        <section className="row g-4 mb-5">
          <div className="col-md-4">
            <div className="card h-100 shadow-sm">
              <div className="card-body text-center">
                <FaUsers className="text-primary fs-1 mb-3" />
                <h3 className="h5 fw-semibold mb-2">Our Mission</h3>
                <p className="card-text text-muted">
                  PNGO works to support civil society organizations and their staff, documenting human and material losses to provide accurate statistics and support.
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card h-100 shadow-sm">
              <div className="card-body text-center">
                <FaChartLine className="text-success fs-1 mb-3" />
                <h3 className="h5 fw-semibold mb-2">Data & Insights</h3>
                <p className="card-text text-muted">
                  The app allows NGOs to input incidents and damages, giving decision-makers real-time insights into human and material losses.
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card h-100 shadow-sm">
              <div className="card-body text-center">
                <FaShieldAlt className="text-danger fs-1 mb-3" />
                <h3 className="h5 fw-semibold mb-2">Security & Confidentiality</h3>
                <p className="card-text text-muted">
                  All data is handled with utmost confidentiality and security, ensuring that sensitive information is protected while supporting NGO operations.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* About PNGO Network */}
        <section className="card shadow-sm p-4 mb-5">
          <h2 className="h3 fw-bold mb-3">About the Network / حول الشبكة</h2>
          <p className="text-muted mb-2">
            شبكة المنظمات الأهلية الفلسطينية تجمع ديمقراطي مدني مستقل، يهدف إلى إسناد وتمكين المجتمع الفلسطيني في إطار تعزيز المبادئ الديمقراطية والعدالة الاجتماعية والتنمية المستدامة واحترام حقوق الإنسان. تقدم الشبكة خدماتها دونما تمييز على أساس من الدين أو الجنس أو العرق. تضم الشبكة في عضويتها 133 مؤسسة أهلية فلسطينية، تعمل في حقول إنسانية واجتماعية وتنموية مختلفة.
          </p>
          <p className="text-muted mb-2">
            أُنشئت شبكة المنظمات الأهلية الفلسطينية في أيلول عام 1993، بعد توقيع اتفاق أوسلو مباشرة، بهدف تعزيز التعاون والتشاور والتنسيق والتشبيك بين مختلف منظمات المجتمع المدني. منذ ذلك الحين، وحتى الآن، أضحت شبكة المنظمات الأهلية واحدة من المكونات الهامة من المجتمع الفلسطيني، وخاصة كحلقة وصل وإطار مرجعي للتنسيق بين المنظمات الأهلية على المستويات المحلية والإقليمية والدولية.
          </p>
          <p className="text-muted mb-2">
            The Palestinian NGO’s Network (PNGO) is a civil and democratic body, which seeks to support, consolidate, and strengthen the Palestinian civil society on the basis of the principles of democracy, social justice, and sustainable development. It strives for the attainment of the legitimate national rights of the Palestinian people.
          </p>
          <p className="text-muted mb-0">
            PNGO was established in September 1993, after the signing of the Oslo Accords, with the objective of enhancing coordination, consultation, and cooperation among the different sectors of civil society. Since then, PNGO has become an important component of Palestinian society and serves as an essential coordination mechanism for the NGO sector at the local, regional, and international level.
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
