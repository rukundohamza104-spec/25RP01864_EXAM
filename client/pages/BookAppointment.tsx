import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ChevronLeft,
  Calendar,
  Clock,
  Video,
  MapPin,
  Check,
  ChevronRight,
} from "lucide-react";

interface TimeSlot {
  time: string;
  available: boolean;
}

export default function BookAppointment() {
  const { doctorId } = useParams<{ doctorId: string }>();
  const navigate = useNavigate();

  const [selectedDate, setSelectedDate] = useState<string>("today");
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [consultationType, setConsultationType] = useState<
    "in-person" | "online"
  >("online");
  const [showConfirmation, setShowConfirmation] = useState(false);

  const doctor = {
    name: "Dr. Priya Patel",
    specialty: "General Practitioner",
    avatar: "👨‍⚕️",
  };

  const dateOptions = [
    { id: "today", label: "Today", date: "Dec 20" },
    { id: "tomorrow", label: "Tomorrow", date: "Dec 21" },
    { id: "dec22", label: "Dec 22", date: "Dec 22" },
    { id: "dec23", label: "Dec 23", date: "Dec 23" },
  ];

  const timeSlots: TimeSlot[] = [
    { time: "9:00 AM", available: true },
    { time: "9:30 AM", available: true },
    { time: "10:00 AM", available: false },
    { time: "10:30 AM", available: true },
    { time: "11:00 AM", available: true },
    { time: "11:30 AM", available: false },
    { time: "2:00 PM", available: true },
    { time: "2:30 PM", available: true },
    { time: "3:00 PM", available: true },
    { time: "3:30 PM", available: true },
    { time: "4:00 PM", available: true },
    { time: "4:30 PM", available: false },
  ];

  const handleBooking = () => {
    if (selectedTime) {
      setShowConfirmation(true);
    }
  };

  const confirmedDate = dateOptions.find((d) => d.id === selectedDate);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-blue-50 to-white pb-24">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-white border-b border-muted">
        <div className="px-4 py-4 flex items-center gap-3 max-w-md mx-auto">
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
          >
            <ChevronLeft className="w-6 h-6 text-slate-800" />
          </button>
          <div>
            <h1 className="text-lg font-semibold text-slate-800">
              Book Appointment
            </h1>
            <p className="text-xs text-muted-foreground">
              {doctor.name}
            </p>
          </div>
        </div>
      </div>

      {/* Progress */}
      <div className="px-4 py-4 max-w-md mx-auto">
        <div className="flex items-center gap-2">
          <div className="flex-1 h-1 bg-primary rounded-full"></div>
          <div className="flex-1 h-1 bg-primary rounded-full"></div>
          <div className="flex-1 h-1 bg-primary rounded-full"></div>
          <span className="text-xs text-muted-foreground font-medium">
            Step 3 of 3
          </span>
        </div>
      </div>

      {!showConfirmation ? (
        <div className="px-4 max-w-md mx-auto space-y-6 animate-slide-up">
          {/* Doctor Summary */}
          <div className="bg-white border-2 border-muted rounded-2xl p-4">
            <div className="flex items-center gap-3">
              <span className="text-3xl">{doctor.avatar}</span>
              <div>
                <h3 className="font-semibold text-slate-800">{doctor.name}</h3>
                <p className="text-sm text-muted-foreground">
                  {doctor.specialty}
                </p>
              </div>
            </div>
          </div>

          {/* Consultation Type */}
          <div>
            <h3 className="font-semibold text-slate-800 mb-3">
              Consultation Type
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setConsultationType("online")}
                className={`p-4 rounded-xl border-2 transition-all ${
                  consultationType === "online"
                    ? "border-primary bg-blue-50 shadow-md"
                    : "border-muted bg-white hover:bg-gray-50"
                }`}
              >
                <Video className="w-6 h-6 mx-auto mb-2 text-primary" />
                <p className="text-sm font-medium text-slate-800">Video Call</p>
              </button>
              <button
                onClick={() => setConsultationType("in-person")}
                className={`p-4 rounded-xl border-2 transition-all ${
                  consultationType === "in-person"
                    ? "border-primary bg-blue-50 shadow-md"
                    : "border-muted bg-white hover:bg-gray-50"
                }`}
              >
                <MapPin className="w-6 h-6 mx-auto mb-2 text-primary" />
                <p className="text-sm font-medium text-slate-800">
                  In-Person
                </p>
              </button>
            </div>
          </div>

          {/* Date Selection */}
          <div>
            <h3 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Pick a Date
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {dateOptions.map((option) => (
                <button
                  key={option.id}
                  onClick={() => setSelectedDate(option.id)}
                  className={`p-3 rounded-lg border-2 transition-all text-center ${
                    selectedDate === option.id
                      ? "border-primary bg-blue-50 shadow-md"
                      : "border-muted bg-white hover:bg-gray-50"
                  }`}
                >
                  <p className="font-semibold text-slate-800 text-sm">
                    {option.label}
                  </p>
                  <p className="text-xs text-muted-foreground">{option.date}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Time Selection */}
          <div>
            <h3 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
              <Clock className="w-5 h-5" />
              Available Times
            </h3>
            <div className="grid grid-cols-3 gap-2">
              {timeSlots.map((slot) => (
                <button
                  key={slot.time}
                  onClick={() => slot.available && setSelectedTime(slot.time)}
                  disabled={!slot.available}
                  className={`p-2 rounded-lg text-sm font-medium transition-all ${
                    selectedTime === slot.time
                      ? "bg-primary text-white shadow-md scale-105"
                      : slot.available
                        ? "bg-white border-2 border-muted text-slate-800 hover:border-primary hover:bg-blue-50"
                        : "bg-gray-100 text-gray-400 cursor-not-allowed opacity-50"
                  }`}
                >
                  {slot.time}
                </button>
              ))}
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              {selectedTime && (
                <span className="text-secondary font-medium">
                  ✓ You selected {selectedTime} on {confirmedDate?.date}
                </span>
              )}
            </p>
          </div>

          {/* CTA Button */}
          <button
            onClick={handleBooking}
            disabled={!selectedTime}
            className={`w-full py-4 px-4 rounded-2xl font-semibold flex items-center justify-center gap-2 transition-all ${
              selectedTime
                ? "bg-primary text-white hover:bg-primary/90 shadow-md hover:shadow-lg"
                : "bg-muted text-muted-foreground opacity-50 cursor-not-allowed"
            }`}
          >
            Confirm Appointment
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      ) : (
        /* Confirmation Screen */
        <div className="px-4 max-w-md mx-auto animate-slide-up">
          <div className="text-center py-12">
            <div className="mb-6 inline-block">
              <div className="w-16 h-16 bg-secondary/20 rounded-full flex items-center justify-center animate-bounce-gentle">
                <Check className="w-8 h-8 text-secondary" />
              </div>
            </div>

            <h2 className="text-2xl font-bold text-slate-800 mb-2">
              Appointment Confirmed!
            </h2>
            <p className="text-muted-foreground mb-8">
              Your appointment has been booked successfully.
            </p>

            {/* Appointment Details */}
            <div className="bg-white border-2 border-muted rounded-2xl p-6 mb-6 text-left space-y-4">
              <div className="pb-4 border-b border-muted">
                <p className="text-xs text-muted-foreground mb-1">Doctor</p>
                <p className="font-semibold text-slate-800">{doctor.name}</p>
              </div>

              <div className="pb-4 border-b border-muted">
                <p className="text-xs text-muted-foreground mb-1">Date & Time</p>
                <p className="font-semibold text-slate-800">
                  {confirmedDate?.date} at {selectedTime}
                </p>
              </div>

              <div className="pb-4 border-b border-muted">
                <p className="text-xs text-muted-foreground mb-1">
                  Consultation Type
                </p>
                <p className="font-semibold text-slate-800 capitalize">
                  {consultationType === "online" ? "Video Call" : "In-Person"}
                </p>
              </div>

              <div>
                <p className="text-xs text-muted-foreground mb-1">Status</p>
                <p className="font-semibold text-secondary">Confirmed</p>
              </div>
            </div>

            {/* Reminder Toggle */}
            <div className="bg-green-50 border-2 border-secondary/30 rounded-2xl p-4 mb-6">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-5 h-5 rounded-lg border-muted cursor-pointer accent-secondary"
                />
                <div className="text-left">
                  <p className="font-medium text-slate-800 text-sm">
                    Send me reminders
                  </p>
                  <p className="text-xs text-muted-foreground">
                    SMS 1 hour before appointment
                  </p>
                </div>
              </label>
            </div>

            {/* Action Buttons */}
            <Link
              to="/appointments"
              className="w-full py-3 px-4 rounded-xl bg-primary text-white font-semibold flex items-center justify-center gap-2 hover:bg-primary/90 transition-all shadow-md mb-3"
            >
              View My Appointments
            </Link>

            <button
              onClick={() => navigate("/")}
              className="w-full py-3 px-4 rounded-xl bg-muted text-slate-800 font-semibold hover:bg-muted/80 transition-all"
            >
              Back to Home
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
