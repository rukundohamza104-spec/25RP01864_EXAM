import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Thermometer,
  Zap,
  Wind,
  HeartHandshake,
  Eye,
  Pill,
  Mic2,
  Smartphone,
  ChevronRight,
} from "lucide-react";

interface SymptomCategory {
  id: string;
  name: string;
  icon: React.ReactNode;
  color: string;
}

interface FollowUpQuestion {
  id: string;
  question: string;
  symptom: string;
}

export default function Index() {
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [showFollowUp, setShowFollowUp] = useState(false);
  const [followUpAnswers, setFollowUpAnswers] = useState<
    Record<string, string>
  >({});
  const [isVoiceMode, setIsVoiceMode] = useState(false);

  const symptoms: SymptomCategory[] = [
    {
      id: "fever",
      name: "Fever",
      icon: <Thermometer className="w-8 h-8" />,
      color: "bg-blue-50 border-blue-200 hover:bg-blue-100",
    },
    {
      id: "pain",
      name: "Pain",
      icon: <Zap className="w-8 h-8" />,
      color: "bg-orange-50 border-orange-200 hover:bg-orange-100",
    },
    {
      id: "cough",
      name: "Cough",
      icon: <Wind className="w-8 h-8" />,
      color: "bg-green-50 border-green-200 hover:bg-green-100",
    },
    {
      id: "nausea",
      name: "Nausea",
      icon: <Pill className="w-8 h-8" />,
      color: "bg-purple-50 border-purple-200 hover:bg-purple-100",
    },
    {
      id: "breathing",
      name: "Breathing Issues",
      icon: <HeartHandshake className="w-8 h-8" />,
      color: "bg-red-50 border-red-200 hover:bg-red-100",
    },
    {
      id: "vision",
      name: "Vision Issues",
      icon: <Eye className="w-8 h-8" />,
      color: "bg-indigo-50 border-indigo-200 hover:bg-indigo-100",
    },
  ];

  const followUpQuestions: Record<string, FollowUpQuestion[]> = {
    fever: [
      {
        id: "fever-duration",
        question: "How long have you had the fever?",
        symptom: "fever",
      },
      {
        id: "fever-temperature",
        question: "Do you know your temperature?",
        symptom: "fever",
      },
    ],
    pain: [
      {
        id: "pain-location",
        question: "Where is the pain located?",
        symptom: "pain",
      },
      {
        id: "pain-severity",
        question: "How severe is the pain (1-10)?",
        symptom: "pain",
      },
    ],
    cough: [
      {
        id: "cough-type",
        question: "Is it a dry or wet cough?",
        symptom: "cough",
      },
      {
        id: "cough-duration",
        question: "How long have you been coughing?",
        symptom: "cough",
      },
    ],
  };

  const toggleSymptom = (symptomId: string) => {
    setSelectedSymptoms((prev) => {
      if (prev.includes(symptomId)) {
        return prev.filter((id) => id !== symptomId);
      }
      return [...prev, symptomId];
    });
    setShowFollowUp(true);
  };

  const handleFollowUpAnswer = (questionId: string, answer: string) => {
    setFollowUpAnswers((prev) => ({
      ...prev,
      [questionId]: answer,
    }));
  };

  const getActiveFollowUpQuestions = () => {
    const questions: FollowUpQuestion[] = [];
    selectedSymptoms.forEach((symptomId) => {
      if (followUpQuestions[symptomId]) {
        questions.push(...followUpQuestions[symptomId]);
      }
    });
    return questions;
  };

  const canProceed =
    selectedSymptoms.length > 0 &&
    getActiveFollowUpQuestions().every((q) => followUpAnswers[q.id]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-blue-50 to-white pb-20">
      {/* Offline Banner */}
      <div className="sticky top-0 z-40 bg-amber-50 border-b border-amber-200 px-4 py-2 text-sm text-amber-900 flex items-center gap-2">
        <Smartphone className="w-4 h-4" />
        <span>You're online</span>
      </div>

      {/* Header */}
      <div className="pt-8 px-4 max-w-md mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">CareFlow</h1>
          <p className="text-slate-600 text-sm">
            Your health, simplified. Let's understand what's happening.
          </p>
        </div>

        {/* Progress Indicator */}
        <div className="mb-8 flex items-center gap-2">
          <div className="flex-1 h-1 bg-primary rounded-full"></div>
          <div className="flex-1 h-1 bg-muted rounded-full"></div>
          <div className="flex-1 h-1 bg-muted rounded-full"></div>
          <span className="text-xs text-muted-foreground font-medium">
            Step 1 of 3
          </span>
        </div>

        {/* Main Content */}
        <div className="animate-slide-up">
          <h2 className="text-xl font-semibold text-slate-800 mb-2">
            What are you experiencing?
          </h2>
          <p className="text-sm text-slate-600 mb-6">
            Select all that apply. We'll ask follow-up questions.
          </p>

          {/* Symptom Grid */}
          <div className="grid grid-cols-2 gap-3 mb-8">
            {symptoms.map((symptom) => (
              <button
                key={symptom.id}
                onClick={() => toggleSymptom(symptom.id)}
                className={`p-4 rounded-2xl border-2 transition-all duration-200 ${
                  selectedSymptoms.includes(symptom.id)
                    ? `${symptom.color} border-current bg-opacity-100 scale-105 shadow-md`
                    : `${symptom.color} border-transparent hover:shadow-sm`
                }`}
              >
                <div className="flex flex-col items-center gap-2">
                  <div className="text-primary">
                    {selectedSymptoms.includes(symptom.id) && (
                      <div className="absolute w-5 h-5 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold">
                        ✓
                      </div>
                    )}
                    {symptom.icon}
                  </div>
                  <span className="text-xs font-medium text-slate-700">
                    {symptom.name}
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Voice Input Button */}
          {selectedSymptoms.length === 0 && (
            <button
              onClick={() => setIsVoiceMode(!isVoiceMode)}
              className="w-full py-3 px-4 rounded-xl border-2 border-dashed border-primary/30 text-primary flex items-center justify-center gap-2 hover:bg-blue-50 transition-colors mb-8"
            >
              <Mic2 className="w-5 h-5" />
              <span className="font-medium">Tell us with your voice</span>
            </button>
          )}

          {/* Follow-up Questions */}
          {showFollowUp && selectedSymptoms.length > 0 && (
            <div className="animate-slide-up bg-white rounded-2xl p-6 border border-blue-100 shadow-sm mb-8">
              <h3 className="font-semibold text-slate-800 mb-4">
                Quick follow-up
              </h3>
              <div className="space-y-4">
                {getActiveFollowUpQuestions().map((question) => (
                  <div key={question.id}>
                    <label className="text-sm font-medium text-slate-700 block mb-2">
                      {question.question}
                    </label>
                    <input
                      type="text"
                      value={followUpAnswers[question.id] || ""}
                      onChange={(e) =>
                        handleFollowUpAnswer(question.id, e.target.value)
                      }
                      placeholder="Your answer..."
                      className="w-full px-4 py-2 rounded-lg border border-muted bg-white text-slate-800 placeholder-slate-400 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Call-to-action */}
          {canProceed ? (
            <Link
              to="/doctors"
              className="w-full py-4 px-4 rounded-2xl bg-primary text-white font-semibold flex items-center justify-center gap-2 hover:bg-primary/90 transition-all duration-200 shadow-md hover:shadow-lg animate-slide-up"
            >
              Find a Doctor
              <ChevronRight className="w-5 h-5" />
            </Link>
          ) : selectedSymptoms.length > 0 ? (
            <div className="w-full py-4 px-4 rounded-2xl bg-muted text-muted-foreground font-semibold flex items-center justify-center gap-2 opacity-50">
              Complete follow-up to continue
            </div>
          ) : (
            <div className="text-center text-sm text-slate-500 py-4">
              Select a symptom to get started
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
