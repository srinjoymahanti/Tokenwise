
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import WorkloadForm from "./components/WorkloadForm";
import { ArrowUpRight } from "lucide-react";

function App() {
  const scrollToAnalyzer = () => {
    document
      .getElementById("analyzer")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <Navbar />

      <main>
        <Hero onStart={scrollToAnalyzer} />

        <section className="how-section" id="how-it-works">
          <div className="section-heading">
            <div className="eyebrow">SIMPLE PROCESS</div>
            <h2>Three steps to smarter AI spending.</h2>
          </div>

          <div className="steps-grid">
            <div className="step-card">
              <span>01</span>
              <h3>Describe your workload</h3>
              <p>Tell us which models you use and how much traffic they handle.</p>
            </div>

            <div className="step-card">
              <span>02</span>
              <h3>Analyze your usage</h3>
              <p>We evaluate model alternatives and available pricing optimizations.</p>
            </div>

            <div className="step-card">
              <span>03</span>
              <h3>Discover savings</h3>
              <p>Get a detailed breakdown of potential monthly and annual savings.</p>
            </div>
          </div>
        </section>

        <WorkloadForm />
      </main>

      <footer className="footer">
        <div className="brand">
          TokenWise <ArrowUpRight size={15} />
        </div>
        <p>Make every token count.</p>
        <span>Built for developers and AI teams.</span>
      </footer>
    </>
  );
}

export default App;
