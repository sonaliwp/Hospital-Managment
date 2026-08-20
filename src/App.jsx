import { useEffect, useState, useRef } from "react";
import "./App.css";

// Comprehensive Predefined Disease & Treatment Database
const DISEASES_DATABASE = {
  fever: {
    condition: "Viral Fever / Influenza (Flu)",
    description: "An infectious viral disease of the respiratory tract, characterized by temperature elevation, body aches, chills, and physical exhaustion.",
    severity: "moderate",
    medicines: [
      {
        name: "Paracetamol (Dolo 650)",
        dose: "650 mg",
        purpose: "Fever reducer & mild analgesic",
        frequency: "4 times a day (every 6 hours)",
        timetable: { morning: true, afternoon: true, evening: true, night: true },
        instruction: "Take after meals. Do not exceed 4 tablets in 24 hours."
      },
      {
        name: "Ibuprofen (Combiflam)",
        dose: "400 mg",
        purpose: "Relieves body aches and severe fever inflammation",
        frequency: "2 times a day",
        timetable: { morning: true, afternoon: false, evening: false, night: true },
        instruction: "Take with food to prevent gastric irritation."
      }
    ],
    dos: [
      "Drink warm electrolyte fluids, coconut water, or vegetable broth.",
      "Get complete physical rest to support your immune system.",
      "Use a damp cloth for forehead sponging if the temperature is high."
    ],
    donts: [
      "Avoid iced drinks, ice creams, and cold showers.",
      "Avoid oily, deep-fried, or highly processed meals.",
      "Do not perform strenuous exercises or physical activities."
    ],
    hydration: "Consume 2.5 - 3 Liters of lukewarm water and clear soups daily.",
    precautions: [
      {
        title: "Maintain Dosage Gaps",
        text: "Ensure at least 4 to 6 hours between doses of Paracetamol to prevent liver toxicity."
      },
      {
        title: "Monitor Temperature",
        text: "Record oral temperature using a digital thermometer every 4 hours."
      }
    ],
    warnings: [
      "Consult a doctor if the fever does not respond to medication or exceeds 103°F (39.4°C).",
      "Seek emergency medical help for breathing difficulty, chest pain, confusion, or severe vomiting."
    ],
    timeline: "Recovery expected in 3 to 5 days with supportive care."
  },
  cold: {
    condition: "Common Cold / Upper Respiratory Infection",
    description: "A viral infection of the nose and throat, causing sneezing, runny nose, congestion, and watery eyes.",
    severity: "mild",
    medicines: [
      {
        name: "Cetirizine (Alerid)",
        dose: "10 mg",
        purpose: "Antihistamine to control sneezing, runny nose, and itching",
        frequency: "Once a day",
        timetable: { morning: false, afternoon: false, evening: false, night: true },
        instruction: "Take at night before sleeping (causes mild drowsiness)."
      },
      {
        name: "Saline Nasal Drops (Nasoclear)",
        dose: "2 drops per nostril",
        purpose: "Reduces congestion and moisturizes nasal membranes",
        frequency: "3 times a day",
        timetable: { morning: true, afternoon: true, evening: false, night: true },
        instruction: "Instill in both nostrils when blocked."
      }
    ],
    dos: [
      "Perform steam inhalation 2 to 3 times a day.",
      "Drink warm water, herbal teas, or warm honey-lemon water.",
      "Use a warm compress on your nose and forehead to ease sinus pressure."
    ],
    donts: [
      "Avoid exposure to cold air conditioning and cold winds.",
      "Avoid cold dairy products like cheese or thick milkshakes.",
      "Avoid smoking or exposure to dust and pollution."
    ],
    hydration: "Drink 2 - 2.5 Liters of warm herbal infusions and water.",
    precautions: [
      {
        title: "Nasal Decongestant Warning",
        text: "Do not use OTC medicated nasal sprays (like Oxymetazoline) for more than 3 consecutive days."
      },
      {
        title: "Prevent Spread",
        text: "Wash hands frequently and cover mouth while sneezing to protect others."
      }
    ],
    warnings: [
      "Consult a doctor if symptoms run longer than 10 days without relief.",
      "Watch out for severe ear pain, sinus pressure that doesn't fade, or high fever."
    ],
    timeline: "Usually clears up within 5 to 7 days."
  },
  cough: {
    condition: "Acute Cough & Sore Throat",
    description: "Irritation of the throat or bronchial lining resulting in cough spasms, throat hoarseness, and chest tickling.",
    severity: "mild",
    medicines: [
      {
        name: "Dextromethorphan Syrup (for dry cough) / Guaifenesin Syrup (for wet cough)",
        dose: "10 ml",
        purpose: "Soothes throat lining and suppresses dry cough / breaks up mucus",
        frequency: "3 times a day",
        timetable: { morning: true, afternoon: true, evening: false, night: true },
        instruction: "Avoid drinking water or eating for 15 minutes after swallowing the syrup."
      }
    ],
    dos: [
      "Gargle with warm salt water at least 3 times daily to relieve throat soreness.",
      "Inhale steam to keep airways moist.",
      "Take 1 teaspoon of natural honey mixed with a pinch of ginger juice."
    ],
    donts: [
      "Avoid oily, spicy, sour, or dry foods that tickle the throat.",
      "Avoid cold liquids, sodas, and ice cubes.",
      "Avoid shouting or straining your vocal cords."
    ],
    hydration: "Sip warm liquids, decocotions (kadha), or black tea slowly.",
    precautions: [
      {
        title: "Syrup Measurement",
        text: "Always use the graduated measuring cup provided with the bottle for exact dosing."
      }
    ],
    warnings: [
      "Consult a doctor if you cough up blood, experience severe chest pain, or wheeze.",
      "Seek medical evaluation if a cough persists for more than 3 weeks."
    ],
    timeline: "Supportive relief within 48 hours; cough typically clears in 7 to 10 days."
  },
  headache: {
    condition: "Tension Headache / Migraine Symptoms",
    description: "Pain or pressure localized in the temples, forehead, or back of the head, often due to stress, fatigue, or muscle tension.",
    severity: "mild",
    medicines: [
      {
        name: "Ibuprofen / Acetaminophen (Combiflam / Crocin)",
        dose: "400 mg / 500 mg",
        purpose: "Reduces head pain and relieves temple pressure",
        frequency: "2 times a day",
        timetable: { morning: true, afternoon: false, evening: false, night: true },
        instruction: "Take with food or a glass of water to avoid gastric irritation."
      }
    ],
    dos: [
      "Rest in a quiet, dark, and well-ventilated room.",
      "Apply a cold compress or ice pack to the temples or forehead.",
      "Gently massage your neck and shoulder muscles."
    ],
    donts: [
      "Avoid screen time (phones, laptops, TV) which increases eye strain.",
      "Avoid loud noises, flashing lights, and strong odors.",
      "Do not skip meals, as low blood sugar can trigger headaches."
    ],
    hydration: "Drink a large glass of water immediately; dehydration is a leading cause.",
    precautions: [
      {
        title: "Avoid Overuse",
        text: "Limit painkiller usage to a maximum of 2 days a week to avoid rebound headaches."
      }
    ],
    warnings: [
      "Seek immediate emergency care for a sudden, severe headache ('thunderclap' headache).",
      "Consult a doctor if the headache follows a head injury or is accompanied by fever, stiff neck, or numbness."
    ],
    timeline: "Pain usually subsides within 4 to 12 hours with medication."
  },
  stomach: {
    condition: "Gastroenteritis / Stomach Infection / Food Poisoning",
    description: "Inflammation of the digestive tract causing abdominal cramps, loose motions, vomiting, and dehydration.",
    severity: "moderate",
    medicines: [
      {
        name: "ORS (Oral Rehydration Salts)",
        dose: "1 sachet in 1L water",
        purpose: "Replenishes vital salts, fluids, and electrolytes",
        frequency: "Continuous (sip regularly)",
        timetable: { morning: true, afternoon: true, evening: true, night: true },
        instruction: "Mix sachet in clean water. Sip after every vomiting or diarrhea episode."
      },
      {
        name: "Dicyclomine (Cyclopam)",
        dose: "10 mg",
        purpose: "Spasmolytic to relieve painful abdominal cramps",
        frequency: "2 times a day",
        timetable: { morning: true, afternoon: false, evening: false, night: true },
        instruction: "Take before meals (only if experiencing active cramping)."
      }
    ],
    dos: [
      "Consume soft, bland foods: bananas, curd rice, applesauce, and toast (BRAT diet).",
      "Wash hands thoroughly with soap before meals and after restrooms.",
      "Ensure all drinking water is boiled or thoroughly filtered."
    ],
    donts: [
      "Avoid dairy products (milk, cheese, butter) for 48 hours.",
      "Avoid spicy, greasy, fried foods, and rich curries.",
      "Do not take self-prescribed anti-diarrheal pills like Loperamide if stools are bloody."
    ],
    hydration: "Crucial! Sip ORS water constantly. Aim for 3 Liters of fluid replenishment.",
    precautions: [
      {
        title: "Sip, Don't Gulp",
        text: "Drink liquids slowly in small spoonfuls to prevent triggering stomach spasms or vomiting."
      }
    ],
    warnings: [
      "Consult a doctor immediately if you cannot keep fluids down for 12 hours, or notice blood in stools.",
      "Seek emergency help for high fever, severe stomach pain, or signs of dehydration (sunken eyes, dry mouth, no urine)."
    ],
    timeline: "Usually resolves in 2 to 3 days."
  },
  acidity: {
    condition: "Acid Reflux / Heartburn (GERD)",
    description: "Regurgitation of stomach acid into the esophagus, producing a burning sensation in the chest and stomach bloating.",
    severity: "mild",
    medicines: [
      {
        name: "Pantoprazole (Pantocid)",
        dose: "40 mg",
        purpose: "Proton pump inhibitor to suppress stomach acid release",
        frequency: "Once a day",
        timetable: { morning: true, afternoon: false, evening: false, night: false },
        instruction: "Take in the morning on an empty stomach, 30 minutes before breakfast."
      },
      {
        name: "Antacid Liquid (Digene)",
        dose: "10 ml",
        purpose: "Fast-acting syrup to neutralize excess acid immediately",
        frequency: "3 times a day",
        timetable: { morning: false, afternoon: true, evening: false, night: true },
        instruction: "Take 1 hour after meals or during active chest burn."
      }
    ],
    dos: [
      "Eat small, frequent, lighter meals throughout the day.",
      "Incorporate foods like bananas, oats, and cucumber.",
      "Wait at least 2 hours after eating before lying down."
    ],
    donts: [
      "Avoid citrus fruits (oranges, lemons), raw tomatoes, onions, and garlic.",
      "Avoid tea, coffee, carbonated sodas, chocolates, and alcohol.",
      "Avoid tight clothing around the abdomen."
    ],
    hydration: "Drink water in moderate amounts between meals rather than during them.",
    precautions: [
      {
        title: "Elevate Upper Body",
        text: "Raise the head of your bed by 6 inches to use gravity to prevent acid reflux at night."
      }
    ],
    warnings: [
      "Seek emergency care if chest burning is heavy, radiates to jaw/arm, or causes sweating (rules out cardiac event).",
      "Consult a doctor if food feels stuck in your throat or swallowing is painful."
    ],
    timeline: "Symptoms improve in 10-30 minutes; stomach lining normalizes in 3 days."
  },
  fatigue: {
    condition: "Physical Fatigue / General Weakness",
    description: "Exhaustion, low vitality, and muscle weakness resulting from physical strain, low hydration, or nutritional deficits.",
    severity: "mild",
    medicines: [
      {
        name: "Multivitamin + Zinc Supplement (Zincovit)",
        dose: "1 capsule",
        purpose: "Boosts metabolism, immunity, and cell healing",
        frequency: "Once a day",
        timetable: { morning: false, afternoon: true, evening: false, night: false },
        instruction: "Take after lunch with water."
      }
    ],
    dos: [
      "Ensure 7 to 8 hours of deep night sleep.",
      "Consume energy-dense healthy foods like eggs, nuts, spinach, and fresh fruits.",
      "Engage in deep breathing or light walking to improve oxygen circulation."
    ],
    donts: [
      "Avoid drinking coffee, energy drinks, or soda to fight off tiredness.",
      "Avoid skipping meals or crash-dieting.",
      "Avoid heavy physical strain or working through intense fatigue."
    ],
    hydration: "Drink 2.5 - 3 Liters of fluid, including coconut water and juices.",
    precautions: [
      {
        title: "Rest Periods",
        text: "Take short 10-minute rest breaks during work hours to stretch and stretch your eyes."
      }
    ],
    warnings: [
      "Consult a doctor if weakness is severe, localized (one arm/leg), or lasts over 2 weeks.",
      "Seek advice if accompanied by night sweats, sudden weight loss, or swollen glands."
    ],
    timeline: "Energy levels should normalize within 2 to 3 days of nutrition and sleep."
  }
};

// Fallback disease template if nothing else matches
const GENERAL_CONSULT = {
  condition: "Primary Care Consultation Required",
  description: "We recorded your symptoms, but they don't match our high-frequency database categories. A custom evaluation is needed.",
  severity: "moderate",
  medicines: [
    {
      name: "Consultation with General Physician",
      dose: "To be determined",
      purpose: "Accurate diagnosis and targeted prescription",
      frequency: "As advised by doctor",
      timetable: { morning: true, afternoon: false, evening: false, night: true },
      instruction: "Visit your local health center or consult online."
    }
  ],
  dos: [
    "Rest and drink clean, filtered water.",
    "Log your symptoms, noting when they worsen or improve.",
    "Eat fresh, home-cooked, easy-to-digest food."
  ],
  donts: [
    "Do not self-prescribe antibiotics or strong analgesics.",
    "Avoid heavy workouts or exposure to extreme temperatures."
  ],
  hydration: "Keep hydrated with 2.5 Liters of water daily.",
  precautions: [
    {
      title: "Seek Clinical Advice",
      text: "App summaries are illustrative and cannot replace a physical medical checkup."
    }
  ],
  warnings: [
    "Seek immediate emergency care for chest pain, breathlessness, confusion, sudden numbness, or severe allergic swelling."
  ],
  timeline: "Check with your consultant doctor for diagnosis and recovery."
};

function App() {
  const [screen, setScreen] = useState("intake"); // "intake" or "diagnosis"
  const [activeTab, setActiveTab] = useState("meds"); // "meds", "diet", "precautions", "tracker"
  
  // Patient details state
  const [patient, setPatient] = useState({
    name: "",
    age: "",
    gender: "",
    phone: "",
    description: ""
  });

  // Database detection result
  const [diagnosis, setDiagnosis] = useState({
    key: "consult",
    disease: GENERAL_CONSULT
  });

  // Stored Records
  const [records, setRecords] = useState([]);
  
  // Voice Recording state
  const [recording, setRecording] = useState(false);
  const [recordingTimer, setRecordingTimer] = useState(0);
  const recognitionRef = useRef(null);
  const initialDescriptionRef = useRef("");
  const latestTranscriptRef = useRef("");
  const [voiceLang, setVoiceLang] = useState(() => {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (tz === "Asia/Kolkata" || tz === "Asia/Calcutta") {
        return "en-IN";
      }
    } catch (e) {}
    return "en-US";
  });
  const [interimTranscript, setInterimTranscript] = useState("");
  
  // Dynamic Tracker values logged by patient inside the tabs
  const [patientTempLog, setPatientTempLog] = useState("");
  const [patientWaterLog, setPatientWaterLog] = useState("");
  const [sessionLogs, setSessionLogs] = useState([]);

  // Load records from LocalStorage on mount
  useEffect(() => {
    const savedRecords = localStorage.getItem("careflow_records");
    if (savedRecords) {
      try {
        setRecords(JSON.parse(savedRecords));
      } catch (err) {
        console.error("Error loading records:", err);
      }
    }
  }, []);

  // Timer simulation for voice recording
  useEffect(() => {
    let interval = null;
    if (recording) {
      interval = setInterval(() => {
        setRecordingTimer((prev) => prev + 1);
      }, 1000);
    } else {
      setRecordingTimer(0);
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [recording]);

  const formatTimer = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  // Web Speech API Voice Intake
  const handleVoiceRecord = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech recognition is not supported in this browser. Please use Chrome, Edge, or Safari.");
      return;
    }

    if (recording) {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      return;
    }

    // Capture initial description state to avoid duplicate inserts
    initialDescriptionRef.current = patient.description || "";

    const recognition = new SpeechRecognition();
    recognitionRef.current = recognition;
    recognition.lang = voiceLang;
    recognition.continuous = true;
    recognition.interimResults = true;

    recognition.onstart = () => {
      setRecording(true);
      setInterimTranscript("");
      latestTranscriptRef.current = "";
    };

    recognition.onresult = (event) => {
      let interim = "";
      let final = "";

      // Rebuild final and interim transcripts from the full result history
      for (let i = 0; i < event.results.length; ++i) {
        if (event.results[i].isFinal) {
          final += event.results[i][0].transcript + " ";
        } else {
          interim += event.results[i][0].transcript;
        }
      }

      // Keep interim words too: some browsers mark them final only after stop.
      latestTranscriptRef.current = `${final} ${interim}`.trim();
      setPatient((prev) => {
        const base = initialDescriptionRef.current.trim();
        const added = latestTranscriptRef.current;
        return {
          ...prev,
          description: base ? `${base} ${added}` : added
        };
      });
      setInterimTranscript(interim);
    };

    recognition.onerror = (err) => {
      console.error("Speech Recognition Error:", err);
      if (err.error !== "no-speech") {
        alert(`Speech Recognition Error: ${err.error}. Please check your microphone permissions.`);
      }
      setRecording(false);
      setInterimTranscript("");
    };

    recognition.onend = () => {
      // Commit the final phrase before symptom analysis can run.
      setPatient((prev) => {
        const base = initialDescriptionRef.current.trim();
        const added = latestTranscriptRef.current;
        return added ? { ...prev, description: base ? `${base} ${added}` : added } : prev;
      });
      setRecording(false);
      setInterimTranscript("");
      recognitionRef.current = null;
    };

    recognition.start();
  };

  // Click standard symptom badges to append text
  const handleSymptomBadgeClick = (badgeText) => {
    latestTranscriptRef.current = "";
    initialDescriptionRef.current = "";
    setPatient((prev) => {
      const base = prev.description.trim();
      const separator = base ? ", " : "";
      return {
        ...prev,
        description: `${base}${separator}${badgeText}`
      };
    });
  };

  // Once a clinician edits the text, that edited description must take priority
  // over any earlier microphone transcript.
  const handleDescriptionChange = (description) => {
    latestTranscriptRef.current = "";
    initialDescriptionRef.current = "";
    setPatient((prev) => ({ ...prev, description }));
  };

  // Symptom Analysis & Matching Engine
  const analyzeSymptoms = (descText) => {
    // Keep native-script speech transcripts intact while normalising Latin text.
    const text = descText.toLocaleLowerCase().replace(/\s+/g, " ").trim();
    const scores = {
      fever: 0,
      cold: 0,
      cough: 0,
      headache: 0,
      stomach: 0,
      acidity: 0,
      fatigue: 0
    };

    const keywords = {
      fever: ["fever", "temperature", "chills", "shivering", "feverish", "hot body", "pyrexia", "body burning", "बुखार", "ताप", "ताव", "तापमान", "发烧", "发热"],
      cold: ["cold", "sneezing", "nasal", "congestion", "runny nose", "running nose", "sniffles", "block nose", "जुकाम", "सर्दी", "छींक", "नाक बंद", "શરદી", "છીંક", "नाक बहना", "流鼻涕", "鼻塞", "感冒"],
      cough: ["cough", "coughing", "throat pain", "sore throat", "phlegm", "bronchitis", "chest congestion", "throat irritation", "खांसी", "गले में दर्द", "बलगम", "उधરસ", "ગળામાં દુખાવો", "咳嗽", "喉咙痛", "痰"],
      headache: ["headache", "migraine", "temple pain", "head pain", "throbbing head", "सिरदर्द", "सिर में दर्द", "માથાનો દુખાવો", "头痛", "偏头痛"],
      stomach: ["stomach pain", "loose motion", "diarrhea", "vomiting", "nausea", "food poisoning", "gastro", "motions", "cramps", "stomach ache", "loose stool", "पेट दर्द", "दस्त", "उल्टी", "मतली", "પેટમાં દુખાવો", "ઝાડા", "ઉલટી", "肚子疼", "腹泻", "呕吐", "恶心"],
      acidity: ["acidity", "heartburn", "acid reflux", "gerd", "burning chest", "gas", "bloating", "एसिडिटी", "सीने में जलन", "गैस", "એસિડિટી", "છાતીમાં બળતરા", "胃酸", "反酸", "烧心", "腹胀"],
      fatigue: ["fatigue", "weakness", "tired", "exhausted", "low energy", "body ache", "body pain", "tiredness", "थकान", "कमजोरी", "शरीर दर्द", "થાક", "નબળાઈ", "શરીરમાં દુખાવો", "疲劳", "乏力", "全身酸痛"]
    };

    Object.keys(keywords).forEach((key) => {
      keywords[key].forEach((kw) => {
        if (text.includes(kw)) {
          scores[key] += 1.5; // weight base
        }
      });
    });

    let bestMatchKey = null;
    let maxScore = 0;
    Object.keys(scores).forEach((key) => {
      if (scores[key] > maxScore) {
        maxScore = scores[key];
        bestMatchKey = key;
      }
    });

    if (maxScore === 0) {
      return { key: "consult", disease: GENERAL_CONSULT };
    }

    return { key: bestMatchKey, disease: DISEASES_DATABASE[bestMatchKey] };
  };

  // Submit Intake Form & Generate Diagnosis
  const handleIntakeSubmit = (e) => {
    e.preventDefault();
    if (!patient.name.trim()) {
      alert("Please enter the patient's name.");
      return;
    }
    // Read the recorder ref directly. React state updates are asynchronous, so
    // the final spoken words may not yet be present in patient.description.
    const spokenDescription = [initialDescriptionRef.current.trim(), latestTranscriptRef.current.trim()]
      .filter(Boolean)
      .join(" ")
      .trim();
    const descriptionToAnalyze = spokenDescription || patient.description.trim();
    if (!descriptionToAnalyze) {
      alert("Please provide some symptom details or record your voice.");
      return;
    }

    const patientForConsultation = { ...patient, description: descriptionToAnalyze };
    setPatient(patientForConsultation);
    const diagnosisResult = analyzeSymptoms(descriptionToAnalyze);
    setDiagnosis(diagnosisResult);

    // Save record to LocalStorage
    const newRecord = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      patient: patientForConsultation,
      diagnosis: {
        key: diagnosisResult.key,
        condition: diagnosisResult.disease.condition,
        severity: diagnosisResult.disease.severity
      },
      careLogs: []
    };

    const updatedRecords = [newRecord, ...records];
    setRecords(updatedRecords);
    localStorage.setItem("careflow_records", JSON.stringify(updatedRecords));

    // Reset temporary session tracking logs
    setSessionLogs([]);
    setPatientTempLog("");
    setPatientWaterLog("");

    // Move to next screen
    setScreen("diagnosis");
    setActiveTab("meds");
  };

  // Load a historical consultation record
  const loadRecord = (record) => {
    setPatient(record.patient);
    
    // Find disease details matching key
    let matchingDisease = GENERAL_CONSULT;
    if (record.diagnosis.key !== "consult" && DISEASES_DATABASE[record.diagnosis.key]) {
      matchingDisease = DISEASES_DATABASE[record.diagnosis.key];
    }
    
    setDiagnosis({
      key: record.diagnosis.key,
      disease: matchingDisease
    });
    
    setSessionLogs(record.careLogs || []);
    setScreen("diagnosis");
    setActiveTab("meds");
  };

  // Delete a historical record
  const deleteRecord = (recordId, e) => {
    e.stopPropagation(); // prevent card click
    const filtered = records.filter((r) => r.id !== recordId);
    setRecords(filtered);
    localStorage.setItem("careflow_records", JSON.stringify(filtered));
  };

  // Start fresh intake
  const startNewIntake = () => {
    latestTranscriptRef.current = "";
    initialDescriptionRef.current = "";
    setPatient({
      name: "",
      age: "",
      gender: "",
      phone: "",
      description: ""
    });
    setScreen("intake");
  };

  // Log active health metrics in the Care Log tab
  const addMetricLog = (type) => {
    let logMessage = "";
    if (type === "temp") {
      if (!patientTempLog.trim()) return;
      logMessage = `Logged Body Temperature: ${patientTempLog}°F`;
      setPatientTempLog("");
    } else if (type === "water") {
      if (!patientWaterLog.trim()) return;
      logMessage = `Hydration Entry: Drank ${patientWaterLog} ml`;
      setPatientWaterLog("");
    }

    if (logMessage) {
      const newEvent = {
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        message: logMessage
      };

      const updatedLogs = [newEvent, ...sessionLogs];
      setSessionLogs(updatedLogs);

      // Save this back into the current record's logs
      const updatedRecords = records.map((rec) => {
        // Match the current session by timestamp or name (since we just inserted the newest one at index 0, it has matches)
        if (rec.patient.name === patient.name && rec.patient.description === patient.description) {
          return {
            ...rec,
            careLogs: updatedLogs
          };
        }
        return rec;
      });

      setRecords(updatedRecords);
      localStorage.setItem("careflow_records", JSON.stringify(updatedRecords));
    }
  };

  return (
    <div className="careflow-app">
      {/* HEADER */}
      <header className="careflow-header">
        <div className="header-brand">
          <div className="brand-icon-wrapper">
            🏥
          </div>
          <div className="brand-text">
            <h1>CareFlow</h1>
            <span>Clinical Hub & Care Assistant</span>
          </div>
        </div>
        <div className="header-badge">
          <span className="pulse-dot"></span>
          Clinical Intake Portal Active
        </div>
      </header>

      <main className="careflow-main">
        {/* WELCOME SUMMARY BANNER */}
        <section className="welcome-banner">
          <div className="welcome-content">
            <h2>Welcome to CareFlow CareCenter</h2>
            <p>
              An advanced assistant helping patients record symptoms with speech or text, 
              instantly matching guidelines, recommended supportive medicines, diets, and precaution guidelines.
            </p>
          </div>
          <div className="welcome-meta">
            <span className="welcome-date">
              {new Date().toLocaleDateString([], { weekday: 'long', month: 'short', day: 'numeric' })}
            </span>
            <div className="welcome-time">
              {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true })}
            </div>
          </div>
        </section>

        {/* SCREEN 1: INTAKE SCREEN */}
        {screen === "intake" && (
          <div className="dashboard-grid">
            {/* INTAKE FORM PANEL */}
            <div className="glass-panel">
              <div className="panel-header">
                <div>
                  <h3>👤 Patient Registration</h3>
                  <div className="panel-subtitle">Create a clinical session log</div>
                </div>
              </div>

              <form onSubmit={handleIntakeSubmit} className="form-column">
                <div className="form-group">
                  <label htmlFor="pname">Full Name</label>
                  <input
                    type="text"
                    id="pname"
                    className="form-input"
                    placeholder="Enter patient full name"
                    value={patient.name}
                    onChange={(e) => setPatient({ ...patient, name: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group-row">
                  <div className="form-group">
                    <label htmlFor="page">Age</label>
                    <input
                      type="number"
                      id="page"
                      className="form-input"
                      placeholder="Age"
                      value={patient.age}
                      onChange={(e) => setPatient({ ...patient, age: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="pgender">Gender</label>
                    <select
                      id="pgender"
                      className="form-select"
                      value={patient.gender}
                      onChange={(e) => setPatient({ ...patient, gender: e.target.value })}
                    >
                      <option value="">Select</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="pphone">Phone Contact</label>
                  <input
                    type="tel"
                    id="pphone"
                    className="form-input"
                    placeholder="Phone number"
                    value={patient.phone}
                    onChange={(e) => setPatient({ ...patient, phone: e.target.value })}
                  />
                </div>

                <div className="form-group" style={{ marginTop: '10px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                    <label style={{ margin: 0 }}>Describe Ailment (Voice or Text)</label>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--neutral-500)', textTransform: 'uppercase' }}>Accent:</span>
                      <select
                        value={voiceLang}
                        onChange={(e) => setVoiceLang(e.target.value)}
                        className="form-select"
                        style={{ width: 'auto', padding: '3px 8px', fontSize: '12px', border: '1.5px solid var(--neutral-200)', borderRadius: '6px', height: '28px', outline: 'none' }}
                        disabled={recording}
                      >
                        <option value="en-IN">English (India) 🇮🇳</option>
                        <option value="en-US">English (US) 🇺🇸</option>
                          <option value="hi-IN">Hindi (India) 🇮🇳</option>
                          <option value="gu-IN">Gujarati (India) 🇮🇳</option>
                          <option value="zh-CN">Chinese, Mandarin (中文)</option>
                          <option value="ta-IN">Tamil (India) 🇮🇳</option>
                          <option value="te-IN">Telugu (India) 🇮🇳</option>
                          <option value="en-GB">English (UK) 🇬🇧</option>
                        <option value="es-ES">Spanish (Spain) 🇪🇸</option>
                        <option value="fr-FR">French (France) 🇫🇷</option>
                      </select>
                    </div>
                  </div>
                  
                  {/* Web Speech API Trigger */}
                  <div className={`recorder-box ${recording ? "active" : ""}`}>
                    <div className="recorder-ui">
                      <button
                        type="button"
                        className={`record-btn-large ${recording ? "recording" : ""}`}
                        onClick={handleVoiceRecord}
                        title={recording ? "Click to Stop Recording" : "Click to Record Voice"}
                      >
                        {recording ? "⏹️" : "🎙️"}
                      </button>
                      <div className={`recorder-status ${recording ? "recording" : ""}`}>
                        {recording ? `Recording in progress... [${formatTimer(recordingTimer)}]` : "Click microphone to start audio"}
                      </div>

                      {recording && interimTranscript && (
                        <div className="live-transcript" style={{
                          fontSize: '13px',
                          color: 'var(--primary)',
                          background: 'rgba(20, 184, 166, 0.1)',
                          padding: '6px 12px',
                          borderRadius: '6px',
                          marginTop: '4px',
                          maxWidth: '90%',
                          textAlign: 'center',
                          fontWeight: 500,
                          wordBreak: 'break-word'
                        }}>
                          🎤 <em>"{interimTranscript}"</em>
                        </div>
                      )}
                      
                      {/* Waveform graphic animation */}
                      <div className="waveform">
                        <div className="wave-bar"></div>
                        <div className="wave-bar"></div>
                        <div className="wave-bar"></div>
                        <div className="wave-bar"></div>
                        <div className="wave-bar"></div>
                        <div className="wave-bar"></div>
                        <div className="wave-bar"></div>
                        <div className="wave-bar"></div>
                        <div className="wave-bar"></div>
                        <div className="wave-bar"></div>
                      </div>
                    </div>
                  </div>

                  {/* Symptom Badge Shortcuts */}
                  <div className="quick-badges-container">
                    <p>Or click quick-select symptom triggers:</p>
                    <div className="badges-grid">
                      <span className="badge-clickable" onClick={() => handleSymptomBadgeClick("Fever & high temperature")}>🌡️ Fever</span>
                      <span className="badge-clickable" onClick={() => handleSymptomBadgeClick("Cold and running nose")}>🤧 Cold & Flu</span>
                      <span className="badge-clickable" onClick={() => handleSymptomBadgeClick("Cough & sore throat irritation")}>😷 Cough</span>
                      <span className="badge-clickable" onClick={() => handleSymptomBadgeClick("Splitting headache and tension")}>🤕 Headache</span>
                      <span className="badge-clickable" onClick={() => handleSymptomBadgeClick("Stomach pain & loose motions")}>🤢 Stomach Cramps</span>
                      <span className="badge-clickable" onClick={() => handleSymptomBadgeClick("Heartburn & burning acidity")}>🔥 Acid Reflux</span>
                      <span className="badge-clickable" onClick={() => handleSymptomBadgeClick("Fatigue, body ache, tiredness")}>😴 Body Fatigue</span>
                    </div>
                  </div>

                  <textarea
                    className="form-textarea"
                    placeholder="Describe how you are feeling (e.g. 'I have a high fever and chills since morning...')"
                    value={patient.description}
                    onChange={(e) => handleDescriptionChange(e.target.value)}
                    required
                  />
                </div>

                <button type="submit" className="btn-primary" style={{ marginTop: '10px' }}>
                  Analyze Symptoms & Prescribe Care →
                </button>
              </form>
            </div>

            {/* SESSIONS HISTORY SIDEBAR */}
            <div className="glass-panel">
              <div className="panel-header">
                <div>
                  <h3>📁 Consultations Archive</h3>
                  <div className="panel-subtitle">Saved sessions in browser memory</div>
                </div>
              </div>
              
              <div className="history-list">
                {records.length === 0 ? (
                  <div className="empty-history">
                    <div style={{ fontSize: '32px', marginBottom: '8px' }}>📂</div>
                    No previous consultations stored yet. New logs will appear here.
                  </div>
                ) : (
                  records.map((rec) => (
                    <div key={rec.id} className="history-card" onClick={() => loadRecord(rec)}>
                      <div className="history-card-header">
                        <span className="history-name">{rec.patient.name}</span>
                        <span className="history-date">
                          {new Date(rec.timestamp).toLocaleDateString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '4px' }}>
                        <span className="history-condition">{rec.diagnosis.condition}</span>
                        <span className="history-symptom-tag" title={rec.patient.description}>
                          {rec.patient.description}
                        </span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '6px' }}>
                        <button
                          className="btn-danger"
                          style={{ padding: '2px 8px', fontSize: '11px', borderRadius: '4px' }}
                          onClick={(e) => deleteRecord(rec.id, e)}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* SCREEN 2: DIAGNOSIS & ACTION CENTER */}
        {screen === "diagnosis" && (
          <div className="treatment-layout">
            
            {/* LEFT PROFILE & DIAGNOSIS DETAILS PANEL */}
            <div className="glass-panel-column" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              
              {/* PROFILE SUMMARY */}
              <div className="glass-panel">
                <div className="panel-header">
                  <h3>📋 Patient Profile Sheet</h3>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '14px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--neutral-100)', paddingBottom: '6px' }}>
                    <span style={{ color: 'var(--neutral-400)', fontWeight: 600 }}>NAME:</span>
                    <strong style={{ color: 'var(--neutral-900)' }}>{patient.name}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--neutral-100)', paddingBottom: '6px' }}>
                    <span style={{ color: 'var(--neutral-400)', fontWeight: 600 }}>AGE / GENDER:</span>
                    <strong style={{ color: 'var(--neutral-900)' }}>{patient.age || "N/A"} Yrs / {patient.gender || "N/A"}</strong>
                  </div>
                  {patient.phone && (
                    <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--neutral-100)', paddingBottom: '6px' }}>
                      <span style={{ color: 'var(--neutral-400)', fontWeight: 600 }}>PHONE CONTACT:</span>
                      <strong style={{ color: 'var(--neutral-900)' }}>{patient.phone}</strong>
                    </div>
                  )}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginTop: '6px' }}>
                    <span style={{ color: 'var(--neutral-400)', fontWeight: 600, fontSize: '12px' }}>PATIENT STATEMENT:</span>
                    <div style={{ background: 'var(--neutral-50)', padding: '12px', borderRadius: '8px', fontStyle: 'italic', borderLeft: '3px solid var(--primary-light)', fontSize: '13px', lineHeight: 1.5 }}>
                      "{patient.description}"
                    </div>
                  </div>
                </div>
              </div>

              {/* SUSPECTED CONDITION */}
              <div className="diagnosis-banner">
                <span className={`diagnosis-badge badge-${diagnosis.disease.severity}`}>
                  {diagnosis.disease.severity} risk
                </span>
                <h4>Clinical Analysis</h4>
                <h2>{diagnosis.disease.condition}</h2>
                <p>{diagnosis.disease.description}</p>
                <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', marginTop: '16px', paddingTop: '10px', fontSize: '12px', color: 'var(--primary-light)', fontWeight: 600 }}>
                  ⏱️ TIMELINE: {diagnosis.disease.timeline}
                </div>
              </div>

              {/* ACTION ROW */}
              <div className="glass-panel" style={{ display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
                <button className="btn-secondary" onClick={() => setScreen("intake")} style={{ flex: 1 }}>
                  ← Modify Profile
                </button>
                <button className="btn-primary" onClick={startNewIntake} style={{ flex: 1.2 }}>
                  Start New Patient
                </button>
              </div>

            </div>

            {/* RIGHT SIDE TABS AND DIAGNOSTICS */}
            <div className="glass-panel">
              
              {/* TAB NAVIGATION */}
              <div className="tabs-navigation">
                <button
                  className={`tab-btn ${activeTab === "meds" ? "active" : ""}`}
                  onClick={() => setActiveTab("meds")}
                >
                  💊 Medication Guide
                </button>
                <button
                  className={`tab-btn ${activeTab === "diet" ? "active" : ""}`}
                  onClick={() => setActiveTab("diet")}
                >
                  🥗 Diet & Wellness
                </button>
                <button
                  className={`tab-btn ${activeTab === "precautions" ? "active" : ""}`}
                  onClick={() => setActiveTab("precautions")}
                >
                  ⚠️ Precautions & Risks
                </button>
                <button
                  className={`tab-btn ${activeTab === "tracker" ? "active" : ""}`}
                  onClick={() => setActiveTab("tracker")}
                >
                  📅 Care Log & Tracker
                </button>
              </div>

              {/* TAB CONTENT: MEDICATION */}
              {activeTab === "meds" && (
                <div className="tab-body">
                  <div style={{ marginBottom: '16px', fontSize: '14px', color: 'var(--neutral-600)' }}>
                    Based on symptoms, the following supportive medications are recommended:
                  </div>

                  <div className="med-cards-grid">
                    {diagnosis.disease.medicines.map((med, idx) => (
                      <div className="med-card" key={idx}>
                        <div className="med-pill-icon">
                          💊
                        </div>
                        <div className="med-info">
                          <div className="med-header">
                            <span className="med-name">{med.name}</span>
                            <span className="med-dose-tag">{med.dose}</span>
                          </div>
                          <span className="med-purpose">🎯 Indication: {med.purpose}</span>
                          
                          {/* Daily Dosing Timetable */}
                          <div className="med-timetable">
                            <div className={`time-slot ${med.timetable.morning ? "active" : ""}`}>
                              <span className="time-icon">🌅</span>
                              <span className="time-label">Morning</span>
                              <span className="time-status">{med.timetable.morning ? "1" : "0"}</span>
                            </div>
                            <div className={`time-slot ${med.timetable.afternoon ? "active" : ""}`}>
                              <span className="time-icon">☀️</span>
                              <span className="time-label">Noon</span>
                              <span className="time-status">{med.timetable.afternoon ? "1" : "0"}</span>
                            </div>
                            <div className={`time-slot ${med.timetable.evening ? "active" : ""}`}>
                              <span className="time-icon">🌇</span>
                              <span className="time-label">Evening</span>
                              <span className="time-status">{med.timetable.evening ? "1" : "0"}</span>
                            </div>
                            <div className={`time-slot ${med.timetable.night ? "active" : ""}`}>
                              <span className="time-icon">🌙</span>
                              <span className="time-label">Night</span>
                              <span className="time-status">{med.timetable.night ? "1" : "0"}</span>
                            </div>
                          </div>

                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '12px' }}>
                            <span className="med-purpose" style={{ fontWeight: 600, color: 'var(--neutral-600)' }}>
                              🔄 Frequency: {med.frequency}
                            </span>
                            <span className={`med-instruction ${med.instruction.toLowerCase().includes("after") ? "after" : "before"}`}>
                              🍽️ {med.instruction}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB CONTENT: DIET */}
              {activeTab === "diet" && (
                <div className="tab-body">
                  <div className="diet-grid">
                    <div className="diet-card dos">
                      <h4>✔️ Recommended Foods (Dos)</h4>
                      <ul className="diet-list">
                        {diagnosis.disease.dos.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="diet-card donts">
                      <h4>❌ Foods to Avoid (Don'ts)</h4>
                      <ul className="diet-list">
                        {diagnosis.disease.donts.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="hydration-goal">
                    <span className="hydration-icon">🥤</span>
                    <div className="hydration-text">
                      <h5>Hydration Target</h5>
                      <p>{diagnosis.disease.hydration}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB CONTENT: PRECAUTIONS */}
              {activeTab === "precautions" && (
                <div className="tab-body precautions-container">
                  <div style={{ fontSize: '15px', fontWeight: 600, color: 'var(--neutral-900)' }}>
                    Safety Guidelines & Home Monitoring
                  </div>
                  
                  {diagnosis.disease.precautions.map((item, idx) => (
                    <div className="precaution-item" key={idx}>
                      <span className="precaution-num">{idx + 1}</span>
                      <div className="precaution-text">
                        <h5>{item.title}</h5>
                        <p>{item.text}</p>
                      </div>
                    </div>
                  ))}

                  <div className="warning-callout">
                    <span className="warning-icon">🚨</span>
                    <div className="warning-content">
                      <h5>Red Flag Warning Indicators</h5>
                      <p>Immediately seek physical emergency clinical treatment if you experience:</p>
                      <ul>
                        {diagnosis.disease.warnings.map((warn, idx) => (
                          <li key={idx}>{warn}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB CONTENT: TRACKER / LOG */}
              {activeTab === "tracker" && (
                <div className="tab-body care-log-container">
                  <div style={{ fontSize: '15px', fontWeight: 600, color: 'var(--neutral-900)' }}>
                    Patient Recovery log
                  </div>
                  <p style={{ fontSize: '13px', color: 'var(--neutral-400)', marginTop: '-8px' }}>
                    Track vital indices during recovery to review trend patterns over time.
                  </p>

                  <div className="log-metrics">
                    <div className="metric-input-card">
                      <label>Log Body Temperature</label>
                      <div className="metric-flex">
                        <input
                          type="number"
                          step="0.1"
                          className="form-input"
                          placeholder="e.g. 98.6"
                          value={patientTempLog}
                          onChange={(e) => setPatientTempLog(e.target.value)}
                        />
                        <span className="metric-unit">°F</span>
                        <button className="log-btn-small" onClick={() => addMetricLog("temp")}>
                          Log
                        </button>
                      </div>
                    </div>

                    <div className="metric-input-card">
                      <label>Log Water Intake</label>
                      <div className="metric-flex">
                        <input
                          type="number"
                          step="50"
                          className="form-input"
                          placeholder="e.g. 250"
                          value={patientWaterLog}
                          onChange={(e) => setPatientWaterLog(e.target.value)}
                        />
                        <span className="metric-unit">ml</span>
                        <button className="log-btn-small" onClick={() => addMetricLog("water")}>
                          Log
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="logged-events-list">
                    <h5>Recovery Timeline Events Log</h5>
                    <div className="events-scroll">
                      {sessionLogs.length === 0 ? (
                        <div style={{ color: 'var(--neutral-400)', fontSize: '12px', padding: '10px 0' }}>
                          No vital entries recorded yet in this session. Add metrics above.
                        </div>
                      ) : (
                        sessionLogs.map((log, idx) => (
                          <div className="event-row" key={idx}>
                            <span>{log.message}</span>
                            <span className="event-time">{log.time}</span>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </div>
              )}

            </div>
          </div>
        )}

        {/* MEDICAL DISCLAIMER BAR */}
        <section className="medical-disclaimer">
          <strong>⚠️ Clinical Disclaimer:</strong> This application is a clinical intake simulation tool designed 
          for patient recording, testing, and supportive care recommendation based on structured symptoms. 
          The medication suggestions, diet sheets, and emergency signs are provided for illustrative purposes only. 
          This tool does not provide professional medical diagnosis, treatment, or advice. Always consult a qualified 
          healthcare professional or physician for actual clinical conditions, severe symptoms, or treatment prescriptions.
        </section>
      </main>

      {/* FOOTER */}
      <footer style={{ background: 'var(--neutral-900)', color: 'var(--neutral-400)', padding: '24px', fontSize: '12px', borderTop: '1px solid var(--neutral-800)', marginTop: 'auto' }}>
        <div style={{ maxWidth: '1300px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
          <span>© 2026 CareFlow Hospital Management System. All rights reserved.</span>
          <span>Designed with high-fidelity React framework and web voice services.</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
