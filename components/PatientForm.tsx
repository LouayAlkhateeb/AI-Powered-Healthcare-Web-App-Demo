"use client";

import { useState } from "react";
import { 
  User, 
  Mail, 
  Phone, 
  Calendar, 
  Activity, 
  FileText, 
  AlertCircle,
  CheckCircle2,
  Loader2,
  ArrowRight,
  ArrowLeft,
  ChevronDown,
  ChevronUp
} from "lucide-react";

interface FollowUpQuestion {
  id: string;
  question: string;
  type: "text" | "select" | "multiselect" | "scale";
  options?: string[];
  placeholder?: string;
}

interface FormData {
  name: string;
  email: string;
  phone: string;
  age: string;
  gender: string;
  symptoms: string;
  concerns: string;
  duration: string;
  medicalHistory: string;
  [key: string]: string;
}

export default function PatientForm() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [isLoading, setIsLoading] = useState(false);
  const [followUpQuestions, setFollowUpQuestions] = useState<FollowUpQuestion[]>([]);
  const [urgency, setUrgency] = useState<"low" | "medium" | "high">("low");
  const [notes, setNotes] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    age: "",
    gender: "",
    symptoms: "",
    concerns: "",
    duration: "",
    medicalHistory: "",
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleInitialSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch("/api/followup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.questions) {
        setFollowUpQuestions(data.questions);
        setUrgency(data.urgency || "low");
        setNotes(data.notes || "");
        setStep(2);
      } else {
        // Fallback questions if AI fails
        setFollowUpQuestions([
          {
            id: "pain_level",
            question: "On a scale of 1-10, how would you rate your pain or discomfort?",
            type: "scale",
            placeholder: "Select 1 (minimal) to 10 (severe)"
          },
          {
            id: "symptom_progression",
            question: "Have your symptoms been getting better, worse, or staying the same?",
            type: "select",
            options: ["Getting better", "Staying the same", "Getting worse"],
            placeholder: "Select progression"
          },
          {
            id: "additional_symptoms",
            question: "Are you experiencing any other symptoms?",
            type: "text",
            placeholder: "Please describe any other symptoms..."
          }
        ]);
        setStep(2);
      }
    } catch (error) {
      console.error("Error generating follow-up questions:", error);
      alert("Failed to generate follow-up questions. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleFollowUpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate submission to backend
    await new Promise(resolve => setTimeout(resolve, 1500));

    setIsSubmitted(true);
    setStep(3);
    setIsLoading(false);
  };

  const renderFieldIcon = (field: string) => {
    switch (field) {
      case "name": return <User className="w-5 h-5 text-gray-400" />;
      case "email": return <Mail className="w-5 h-5 text-gray-400" />;
      case "phone": return <Phone className="w-5 h-5 text-gray-400" />;
      case "age": return <Calendar className="w-5 h-5 text-gray-400" />;
      case "symptoms": return <Activity className="w-5 h-5 text-gray-400" />;
      case "concerns": return <AlertCircle className="w-5 h-5 text-gray-400" />;
      default: return <FileText className="w-5 h-5 text-gray-400" />;
    }
  };

  const renderQuestionInput = (question: FollowUpQuestion) => {
    const value = formData[question.id] || "";

    switch (question.type) {
      case "scale":
        return (
          <div className="space-y-3">
            <div className="flex justify-between text-sm text-gray-500">
              <span>Minimal (1)</span>
              <span>Severe (10)</span>
            </div>
            <input
              type="range"
              min="1"
              max="10"
              value={value || "5"}
              onChange={(e) => handleInputChange(question.id, e.target.value)}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-500"
            />
            <div className="text-center font-semibold text-primary-600 text-lg">
              {value || "5"}
            </div>
          </div>
        );

      case "select":
        return (
          <select
            value={value}
            onChange={(e) => handleInputChange(question.id, e.target.value)}
            className="input-field appearance-none cursor-pointer"
          >
            <option value="">{question.placeholder || "Select an option"}</option>
            {question.options?.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        );

      case "multiselect":
        return (
          <div className="space-y-2">
            {question.options?.map((opt) => {
              const selectedValues = value ? value.split(",") : [];
              const isSelected = selectedValues.includes(opt);
              return (
                <label
                  key={opt}
                  className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all ${
                    isSelected 
                      ? "border-primary-500 bg-primary-50" 
                      : "border-gray-200 hover:border-primary-300"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={(e) => {
                      const newValues = e.target.checked
                        ? [...selectedValues, opt]
                        : selectedValues.filter(v => v !== opt);
                      handleInputChange(question.id, newValues.join(","));
                    }}
                    className="w-5 h-5 text-primary-600 rounded focus:ring-primary-500"
                  />
                  <span className="text-gray-700">{opt}</span>
                </label>
              );
            })}
          </div>
        );

      default:
        return (
          <textarea
            value={value}
            onChange={(e) => handleInputChange(question.id, e.target.value)}
            placeholder={question.placeholder}
            rows={3}
            className="input-field resize-none"
          />
        );
    }
  };

  if (isSubmitted) {
    return (
      <div className="glass-card rounded-2xl p-8 md:p-12 text-center animate-fade-in">
        <div className="w-20 h-20 bg-medical-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-10 h-10 text-medical-600" />
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-4">
          Thank You, {formData.name}!
        </h3>
        <p className="text-gray-600 mb-6 max-w-md mx-auto">
          Your information has been submitted successfully. Our healthcare team will review your details and contact you shortly.
        </p>
        <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium ${
          urgency === "high" 
            ? "bg-red-100 text-red-700" 
            : urgency === "medium"
            ? "bg-yellow-100 text-yellow-700"
            : "bg-green-100 text-green-700"
        }`}>
          <AlertCircle className="w-4 h-4" />
          Priority: {urgency.charAt(0).toUpperCase() + urgency.slice(1)}
        </div>
        <button
          onClick={() => {
            setStep(1);
            setIsSubmitted(false);
            setFormData({
              name: "",
              email: "",
              phone: "",
              age: "",
              gender: "",
              symptoms: "",
              concerns: "",
              duration: "",
              medicalHistory: "",
            });
            setFollowUpQuestions([]);
          }}
          className="btn-secondary mt-8 block mx-auto"
        >
          Submit Another Response
        </button>
      </div>
    );
  }

  return (
    <div className="glass-card rounded-2xl overflow-hidden animate-slide-up">
      {/* Progress Header */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-500 px-6 py-4">
        <div className="flex items-center justify-between text-white">
          <span className="font-semibold">Patient Intake Form</span>
          <span className="text-sm opacity-90">Step {step} of 2</span>
        </div>
        <div className="mt-3 h-1 bg-white/20 rounded-full overflow-hidden">
          <div 
            className="h-full bg-white rounded-full transition-all duration-500"
            style={{ width: step === 1 ? "50%" : "100%" }}
          />
        </div>
      </div>

      <div className="p-6 md:p-8">
        {step === 1 ? (
          <form onSubmit={handleInitialSubmit} className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Basic Information</h2>
              <p className="text-gray-500">Please provide your details and primary concerns</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Name */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  placeholder="John Doe"
                  className="input-field"
                />
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  placeholder="john@example.com"
                  className="input-field"
                />
              </div>

              {/* Phone */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                  placeholder="+1 (555) 123-4567"
                  className="input-field"
                />
              </div>

              {/* Age */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  Age
                </label>
                <input
                  type="number"
                  value={formData.age}
                  onChange={(e) => handleInputChange("age", e.target.value)}
                  placeholder="30"
                  className="input-field"
                />
              </div>

              {/* Gender */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Gender</label>
                <select
                  value={formData.gender}
                  onChange={(e) => handleInputChange("gender", e.target.value)}
                  className="input-field appearance-none cursor-pointer"
                >
                  <option value="">Select gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                  <option value="prefer-not">Prefer not to say</option>
                </select>
              </div>

              {/* Duration */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Duration of Symptoms</label>
                <select
                  value={formData.duration}
                  onChange={(e) => handleInputChange("duration", e.target.value)}
                  className="input-field appearance-none cursor-pointer"
                >
                  <option value="">Select duration</option>
                  <option value="less-than-day">Less than a day</option>
                  <option value="1-3-days">1-3 days</option>
                  <option value="1-week">About a week</option>
                  <option value="2-4-weeks">2-4 weeks</option>
                  <option value="1-3-months">1-3 months</option>
                  <option value="more-than-3">More than 3 months</option>
                </select>
              </div>
            </div>

            {/* Symptoms */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                <Activity className="w-4 h-4" />
                Primary Symptoms *
              </label>
              <textarea
                required
                value={formData.symptoms}
                onChange={(e) => handleInputChange("symptoms", e.target.value)}
                placeholder="Describe your main symptoms (e.g., headache, fever, chest pain...)"
                rows={3}
                className="input-field resize-none"
              />
            </div>

            {/* Concerns */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                <AlertCircle className="w-4 h-4" />
                Primary Concerns
              </label>
              <textarea
                value={formData.concerns}
                onChange={(e) => handleInputChange("concerns", e.target.value)}
                placeholder="What are you most concerned about?"
                rows={2}
                className="input-field resize-none"
              />
            </div>

            {/* Medical History */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Medical History</label>
              <textarea
                value={formData.medicalHistory}
                onChange={(e) => handleInputChange("medicalHistory", e.target.value)}
                placeholder="Any relevant medical conditions, allergies, or medications..."
                rows={2}
                className="input-field resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full btn-primary flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  Continue
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </form>
        ) : (
          <form onSubmit={handleFollowUpSubmit} className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Follow-up Questions</h2>
              <p className="text-gray-500">Based on your symptoms, please answer these additional questions</p>
            </div>

            {/* AI Generated Questions */}
            <div className="space-y-6">
              {followUpQuestions.map((q, index) => (
                <div key={q.id} className="space-y-3 p-4 bg-gray-50/50 rounded-xl border border-gray-100">
                  <label className="text-sm font-medium text-gray-800 flex items-start gap-2">
                    <span className="w-6 h-6 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center text-xs font-bold shrink-0">
                      {index + 1}
                    </span>
                    {q.question}
                  </label>
                  {renderQuestionInput(q)}
                </div>
              ))}
            </div>

            {/* AI Notes */}
            {notes && (
              <div className="p-4 bg-medical-50 border border-medical-100 rounded-xl">
                <p className="text-sm text-medical-800">
                  <strong>Note:</strong> {notes}
                </p>
              </div>
            )}

            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="btn-secondary flex-1 flex items-center justify-center gap-2"
              >
                <ArrowLeft className="w-5 h-5" />
                Back
              </button>
              <button
                type="submit"
                disabled={isLoading}
                className="btn-primary flex-[2] flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    Submit
                    <CheckCircle2 className="w-5 h-5" />
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
