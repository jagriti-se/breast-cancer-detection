export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-pink-500 to-rose-600 flex items-center justify-center shadow-lg shadow-pink-500/30">
                <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5">
                  <path d="M12 2C8.5 2 6 4.5 6 8c0 2 1 3.8 2.5 5L12 22l3.5-9C17 11.8 18 10 18 8c0-3.5-2.5-6-6-6zm0 8a2 2 0 110-4 2 2 0 010 4z" />
                </svg>
              </div>
              <span className="text-white font-bold text-lg">
                Breast<span className="text-pink-400">AI</span>
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              Advancing breast cancer early detection through cutting-edge machine learning
              algorithms and AI-powered analysis tools.
            </p>
            <div className="flex gap-3 mt-4">
              {["GitHub", "Research", "Dataset", "Papers"].map((link) => (
                <span
                  key={link}
                  className="px-3 py-1 bg-slate-900 border border-slate-800 text-slate-400 rounded-lg text-xs hover:border-pink-500/40 hover:text-pink-400 cursor-pointer transition-all"
                >
                  {link}
                </span>
              ))}
            </div>
          </div>

          {/* Algorithms */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Algorithms</h4>
            <ul className="space-y-2">
              {["Support Vector Machine", "Random Forest", "XGBoost", "Neural Network", "Logistic Regression", "K-Nearest Neighbors"].map((a) => (
                <li key={a} className="text-slate-400 text-xs hover:text-pink-400 cursor-pointer transition-colors">
                  {a}
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Resources</h4>
            <ul className="space-y-2">
              {[
                "WDBC Dataset (UCI)",
                "Scikit-learn Docs",
                "XGBoost Guide",
                "WHO Breast Cancer Data",
                "ACS Cancer Statistics",
                "FDA AI Guidance",
              ].map((r) => (
                <li key={r} className="text-slate-400 text-xs hover:text-pink-400 cursor-pointer transition-colors">
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-slate-500 text-xs">
            © 2024 BreastAI — Built for Educational & Research Purposes
          </div>
          <div className="flex items-center gap-4 text-slate-500 text-xs">
            <span>🎗️ Supporting Breast Cancer Awareness</span>
            <span className="w-px h-4 bg-slate-800" />
            <span>Made with React + ML</span>
          </div>
        </div>

        {/* Awareness Banner */}
        <div className="mt-6 bg-gradient-to-r from-pink-500/10 to-rose-500/10 border border-pink-500/20 rounded-xl p-4 text-center">
          <p className="text-pink-300 text-sm">
            🎗️ <strong>Breast Cancer Awareness:</strong> 1 in 8 women will be diagnosed with breast cancer in their lifetime.{" "}
            <span className="underline cursor-pointer hover:text-pink-400">Early detection saves lives.</span>{" "}
            Schedule regular mammograms as recommended by your healthcare provider.
          </p>
        </div>
      </div>
    </footer>
  );
}
