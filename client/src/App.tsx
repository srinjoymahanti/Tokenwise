import { useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import WorkloadForm from "./components/WorkloadForm";
import ResultsDashboard from "./components/ResultsDashboard";

import { ArrowUpRight } from "lucide-react";

import type {
  AnalysisData
} from "./types/analysis";

function App() {

  const [analysis, setAnalysis] =
    useState<AnalysisData | null>(null);

  const scrollToAnalyzer = () => {

    document
      .getElementById("analyzer")
      ?.scrollIntoView({ behavior: "smooth" });

  };

  const handleAnalysisComplete = (data: AnalysisData) => {

    setAnalysis(data);

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  };

  const handleBack = () => {

    setAnalysis(null);

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  };

  return (
    <>

      <Navbar showLinks={!analysis} />

      <main>

        {analysis ? (

          <ResultsDashboard
            analysis={analysis}
            onBack={handleBack}
          />

        ) : (

          <>

            <Hero onStart={scrollToAnalyzer} />

            <section
              className="how-section"
              id="how-it-works"
            >

              <div className="section-heading">

                <div className="eyebrow">
                  SIMPLE PROCESS
                </div>

                <h2>
                  Three steps to smarter AI spending.
                </h2>

              </div>

              <div className="steps-grid">

                <div className="step-card">
                  <span>01</span>

                  <h3>Describe your workload</h3>

                  <p>
                    Tell us which models you use and
                    how much traffic they handle.
                  </p>
                </div>

                <div className="step-card">
                  <span>02</span>

                  <h3>Analyze your usage</h3>

                  <p>
                    We evaluate model alternatives and
                    available pricing optimizations.
                  </p>
                </div>

                <div className="step-card">
                  <span>03</span>

                  <h3>Discover savings</h3>

                  <p>
                    Get a detailed breakdown of potential
                    monthly and annual savings.
                  </p>
                </div>

              </div>

            </section>

            <WorkloadForm
              onAnalysisComplete={handleAnalysisComplete}
            />

          </>

        )}

      </main>

      <footer className="footer">

        <div className="brand">
          TokenWise <ArrowUpRight size={15} />
        </div>

        <p>Make every token count.</p>

        <span>
          Built for developers and AI teams.
        </span>

      </footer>

    </>
  );
}

export default App;