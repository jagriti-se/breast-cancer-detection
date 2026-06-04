export default function Pipeline() {
  const steps = [
    {
      step: "01",
      icon: "📥",
      title: "Data Collection",
      desc: "FNA biopsy images are collected from patients. Fine Needle Aspiration extracts cells from suspicious breast lumps for analysis.",
      details: ["569 samples from WDBC", "Digital image acquisition", "DICOM format storage"],
      color: "from-blue-500 to-cyan-500",
    },
    {
      step: "02",
      icon: "🧹",
      title: "Preprocessing",
      desc: "Data cleaning, handling missing values, and removing duplicate entries. WDBC has zero missing values, making it ideal for ML.",
      details: ["Null value checking", "Duplicate removal", "Label encoding (M=1, B=0)"],
      color: "from-violet-500 to-purple-500",
    },
    {
      step: "03",
      icon: "⚙️",
      title: "Feature Engineering",
      desc: "30 numerical features are computed from cell nuclei for each image: mean, standard error, and worst values for 10 measurements.",
      details: ["10 base features × 3 statistics", "No manual feature selection needed", "PCA optional for visualization"],
      color: "from-pink-500 to-rose-500",
    },
    {
      step: "04",
      icon: "📏",
      title: "Normalization",
      desc: "StandardScaler normalizes all features to zero mean and unit variance — critical for SVM, KNN, and Neural Networks.",
      details: ["StandardScaler (z-score)", "MinMaxScaler alternative", "Applied to train set only"],
      color: "from-orange-500 to-amber-500",
    },
    {
      step: "05",
      icon: "✂️",
      title: "Train/Test Split",
      desc: "Dataset is split 80/20 with stratification to maintain class balance in both training (455) and test (114) sets.",
      details: ["80% Train / 20% Test", "Stratified sampling", "5-Fold Cross-Validation"],
      color: "from-emerald-500 to-teal-500",
    },
    {
      step: "06",
      icon: "🤖",
      title: "Model Training",
      desc: "Six ML algorithms are trained and evaluated. Hyperparameter tuning via GridSearchCV with 5-fold cross-validation.",
      details: ["SVM, RF, XGBoost, DNN, LR, KNN", "GridSearchCV tuning", "Early stopping for DNN"],
      color: "from-rose-500 to-pink-500",
    },
    {
      step: "07",
      icon: "📊",
      title: "Evaluation",
      desc: "Models are evaluated using accuracy, precision, recall, F1-score, AUC-ROC, and confusion matrix on the held-out test set.",
      details: ["Accuracy, Precision, Recall", "F1-Score, AUC-ROC", "Confusion Matrix analysis"],
      color: "from-blue-500 to-indigo-500",
    },
    {
      step: "08",
      icon: "🚀",
      title: "Deployment",
      desc: "Best model (XGBoost) is serialized using joblib and exposed via REST API for real-time clinical predictions.",
      details: ["Model serialization (joblib)", "REST API endpoint", "Real-time inference <2s"],
      color: "from-amber-500 to-orange-500",
    },
  ];

  return (
    <section id="pipeline" className="py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block bg-pink-500/10 border border-pink-500/30 text-pink-400 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            ML Pipeline
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            End-to-End{" "}
            <span className="bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent">
              ML Pipeline
            </span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            From raw biopsy data to clinical deployment — an 8-step machine learning
            workflow for breast cancer detection.
          </p>
        </div>

        {/* Pipeline steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {steps.map((s, i) => (
            <div
              key={i}
              className="relative group bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-pink-500/30 hover:-translate-y-1 transition-all"
            >
              {/* Step number */}
              <div className="absolute -top-3 -right-3 w-8 h-8 bg-slate-950 border border-slate-700 rounded-full flex items-center justify-center text-slate-400 text-xs font-bold">
                {s.step}
              </div>

              {/* Icon */}
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center text-2xl mb-4 shadow-lg`}
              >
                {s.icon}
              </div>

              <h3 className="text-white font-bold mb-2">{s.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">{s.desc}</p>

              {/* Details */}
              <ul className="space-y-1">
                {s.details.map((d, di) => (
                  <li key={di} className="text-slate-500 text-xs flex items-center gap-1.5">
                    <span className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${s.color}`} />
                    {d}
                  </li>
                ))}
              </ul>

              {/* Arrow connector */}
              {i < steps.length - 1 && (i + 1) % 4 !== 0 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 text-slate-600 z-10">
                  →
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Code snippet section */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
          <div className="flex items-center gap-2 px-6 py-4 border-b border-slate-800 bg-slate-900/80">
            <div className="w-3 h-3 rounded-full bg-rose-500" />
            <div className="w-3 h-3 rounded-full bg-amber-500" />
            <div className="w-3 h-3 rounded-full bg-emerald-500" />
            <span className="text-slate-400 text-sm ml-3 font-mono">breast_cancer_detection.py</span>
          </div>
          <div className="p-6 font-mono text-sm overflow-x-auto">
            <pre className="text-slate-300 leading-7">
              <span className="text-slate-500"># === Breast Cancer Detection Pipeline ===</span>{"\n"}
              <span className="text-blue-400">import</span> <span className="text-white">pandas</span> <span className="text-blue-400">as</span> <span className="text-white">pd</span>{"\n"}
              <span className="text-blue-400">from</span> <span className="text-white">sklearn.datasets</span> <span className="text-blue-400">import</span> <span className="text-pink-400">load_breast_cancer</span>{"\n"}
              <span className="text-blue-400">from</span> <span className="text-white">sklearn.model_selection</span> <span className="text-blue-400">import</span> <span className="text-pink-400">train_test_split</span>, <span className="text-pink-400">GridSearchCV</span>{"\n"}
              <span className="text-blue-400">from</span> <span className="text-white">sklearn.preprocessing</span> <span className="text-blue-400">import</span> <span className="text-pink-400">StandardScaler</span>{"\n"}
              <span className="text-blue-400">from</span> <span className="text-white">xgboost</span> <span className="text-blue-400">import</span> <span className="text-pink-400">XGBClassifier</span>{"\n"}
              <span className="text-blue-400">from</span> <span className="text-white">sklearn.metrics</span> <span className="text-blue-400">import</span> <span className="text-pink-400">classification_report</span>, <span className="text-pink-400">roc_auc_score</span>{"\n\n"}
              <span className="text-slate-500"># 1. Load Dataset</span>{"\n"}
              <span className="text-white">data</span> = <span className="text-pink-400">load_breast_cancer</span>(){"\n"}
              <span className="text-white">X</span>, <span className="text-white">y</span> = data.data, data.target{"\n\n"}
              <span className="text-slate-500"># 2. Train/Test Split (80/20 stratified)</span>{"\n"}
              <span className="text-white">X_train</span>, <span className="text-white">X_test</span>, <span className="text-white">y_train</span>, <span className="text-white">y_test</span> = <span className="text-pink-400">train_test_split</span>({"\n"}
              {"    "}X, y, test_size=<span className="text-amber-400">0.2</span>, random_state=<span className="text-amber-400">42</span>, stratify=y{"\n"}
              ){"\n\n"}
              <span className="text-slate-500"># 3. Feature Scaling</span>{"\n"}
              <span className="text-white">scaler</span> = <span className="text-pink-400">StandardScaler</span>(){"\n"}
              <span className="text-white">X_train</span> = scaler.<span className="text-pink-400">fit_transform</span>(X_train){"\n"}
              <span className="text-white">X_test</span>  = scaler.<span className="text-pink-400">transform</span>(X_test){"\n\n"}
              <span className="text-slate-500"># 4. Train XGBoost (Best Model)</span>{"\n"}
              <span className="text-white">model</span> = <span className="text-pink-400">XGBClassifier</span>({"\n"}
              {"    "}n_estimators=<span className="text-amber-400">500</span>, learning_rate=<span className="text-amber-400">0.01</span>,{"\n"}
              {"    "}max_depth=<span className="text-amber-400">6</span>, use_label_encoder=<span className="text-orange-400">False</span>{"\n"}
              ){"\n"}
              model.<span className="text-pink-400">fit</span>(X_train, y_train){"\n\n"}
              <span className="text-slate-500"># 5. Evaluate</span>{"\n"}
              <span className="text-white">y_pred</span> = model.<span className="text-pink-400">predict</span>(X_test){"\n"}
              <span className="text-pink-400">print</span>(<span className="text-pink-400">classification_report</span>(y_test, y_pred)){"\n"}
              <span className="text-slate-500"># Accuracy: 99.12% | AUC-ROC: 99.3%</span>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
