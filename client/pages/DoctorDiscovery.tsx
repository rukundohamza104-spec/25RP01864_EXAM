import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ChevronLeft,
  MapPin,
  Clock,
  Star,
  Badge,
  Heart,
  X,
  ChevronRight,
} from "lucide-react";

interface Doctor {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  reviews: number;
  distance: string;
  nextAvailable: string;
  consultationType: string[];
  experience: string;
  isBestMatch: boolean;
  avatar: string;
  description: string;
}

export default function DoctorDiscovery() {
  const navigate = useNavigate();
  const [expandedDoctor, setExpandedDoctor] = useState<string | null>("dr-patel");
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [filters, setFilters] = useState({
    nearby: true,
    availableNow: false,
  });

  const doctors: Doctor[] = [
    {
      id: "dr-patel",
      name: "Dr. Priya Patel",
      specialty: "General Practitioner",
      rating: 4.9,
      reviews: 342,
      distance: "0.8 km away",
      nextAvailable: "Today at 3:30 PM",
      consultationType: ["In-person", "Online"],
      experience: "12 years",
      isBestMatch: true,
      avatar: "👨‍⚕️",
      description:
        "Dr. Patel specializes in acute care and diagnostic evaluation. Excellent bedside manner.",
    },
    {
      id: "dr-ahmed",
      name: "Dr. Ahmed Hassan",
      specialty: "Internal Medicine",
      rating: 4.8,
      reviews: 278,
      distance: "1.2 km away",
      nextAvailable: "Tomorrow at 9:00 AM",
      consultationType: ["Online"],
      experience: "8 years",
      isBestMatch: false,
      avatar: "👨‍⚕️",
      description:
        "Specializes in systemic conditions and preventive medicine.",
    },
    {
      id: "dr-smith",
      name: "Dr. Emily Smith",
      specialty: "Family Medicine",
      rating: 4.7,
      reviews: 195,
      distance: "2.1 km away",
      nextAvailable: "Today at 5:00 PM",
      consultationType: ["In-person"],
      experience: "6 years",
      isBestMatch: false,
      avatar: "👩‍⚕️",
      description: "Offers comprehensive family healthcare and wellness programs.",
    },
  ];

  const toggleFavorite = (doctorId: string) => {
    setFavoriteIds((prev) =>
      prev.includes(doctorId)
        ? prev.filter((id) => id !== doctorId)
        : [...prev, doctorId]
    );
  };

  const filteredDoctors = doctors.filter((doctor) => {
    if (filters.nearbyOnly && parseInt(doctor.distance) > 2) return false;
    if (filters.availableNow && !doctor.nextAvailable.includes("Today")) {
      return false;
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-green-50 to-white pb-24">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-white border-b border-muted">
        <div className="px-4 py-4 flex items-center gap-3 max-w-md mx-auto">
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
          >
            <ChevronLeft className="w-6 h-6 text-slate-800" />
          </button>
          <div className="flex-1">
            <h1 className="text-lg font-semibold text-slate-800">
              Recommended Doctors
            </h1>
            <p className="text-xs text-muted-foreground">
              Based on your symptoms
            </p>
          </div>
        </div>
      </div>

      {/* Progress Indicator */}
      <div className="px-4 py-4 max-w-md mx-auto">
        <div className="flex items-center gap-2">
          <div className="flex-1 h-1 bg-primary rounded-full"></div>
          <div className="flex-1 h-1 bg-primary rounded-full"></div>
          <div className="flex-1 h-1 bg-muted rounded-full"></div>
          <span className="text-xs text-muted-foreground font-medium">
            Step 2 of 3
          </span>
        </div>
      </div>

      {/* Filter Chips */}
      <div className="px-4 max-w-md mx-auto mb-6 flex gap-2">
        <button
          onClick={() =>
            setFilters((prev) => ({ ...prev, nearby: !prev.nearby }))
          }
          className={`px-3 py-2 rounded-full text-sm font-medium transition-all ${
            filters.nearby
              ? "bg-primary text-white shadow-md"
              : "bg-muted text-muted-foreground"
          }`}
        >
          <MapPin className="w-4 h-4 inline mr-1" />
          Nearby
        </button>
        <button
          onClick={() =>
            setFilters((prev) => ({
              ...prev,
              availableNow: !prev.availableNow,
            }))
          }
          className={`px-3 py-2 rounded-full text-sm font-medium transition-all ${
            filters.availableNow
              ? "bg-primary text-white shadow-md"
              : "bg-muted text-muted-foreground"
          }`}
        >
          <Clock className="w-4 h-4 inline mr-1" />
          Today
        </button>
      </div>

      {/* Doctors List */}
      <div className="px-4 max-w-md mx-auto space-y-3">
        {filteredDoctors.map((doctor) => {
          const isExpanded = expandedDoctor === doctor.id;
          return (
            <div
              key={doctor.id}
              className="bg-white border-2 border-muted rounded-2xl overflow-hidden transition-all duration-300 shadow-sm hover:shadow-md"
            >
              {/* Collapsed/Main View */}
              <button
                onClick={() =>
                  setExpandedDoctor(isExpanded ? null : doctor.id)
                }
                className="w-full p-4 text-left hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-2xl">{doctor.avatar}</span>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold text-slate-800">
                            {doctor.name}
                          </h3>
                          {doctor.isBestMatch && (
                            <Badge className="bg-secondary text-white text-xs px-2 py-0.5">
                              Best Match
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {doctor.specialty}
                        </p>
                      </div>
                    </div>

                    {/* Quick Info */}
                    <div className="flex items-center gap-3 text-xs text-slate-600 mb-2">
                      <div className="flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                        <span className="font-medium">{doctor.rating}</span>
                        <span className="text-muted-foreground">
                          ({doctor.reviews})
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-muted-foreground" />
                        {doctor.distance}
                      </div>
                    </div>

                    {/* Availability */}
                    <div className="inline-block bg-green-50 border border-secondary/30 rounded-lg px-2 py-1 text-xs font-medium text-secondary">
                      {doctor.nextAvailable}
                    </div>
                  </div>

                  {/* Favorite Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(doctor.id);
                    }}
                    className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Heart
                      className={`w-5 h-5 ${
                        favoriteIds.includes(doctor.id)
                          ? "fill-red-500 text-red-500"
                          : "text-muted-foreground"
                      }`}
                    />
                  </button>
                </div>

                {/* Expand Indicator */}
                <div className="flex justify-end mt-2">
                  <ChevronRight
                    className={`w-5 h-5 text-muted-foreground transition-transform duration-300 ${
                      isExpanded ? "rotate-90" : ""
                    }`}
                  />
                </div>
              </button>

              {/* Expanded Details */}
              {isExpanded && (
                <div className="animate-slide-up border-t border-muted bg-slate-50 px-4 py-4 space-y-4">
                  <div>
                    <h4 className="text-sm font-semibold text-slate-800 mb-2">
                      About
                    </h4>
                    <p className="text-sm text-slate-600">
                      {doctor.description}
                    </p>
                    <p className="text-xs text-muted-foreground mt-2">
                      {doctor.experience} experience
                    </p>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-slate-800 mb-2">
                      Consultation Type
                    </h4>
                    <div className="flex gap-2">
                      {doctor.consultationType.map((type) => (
                        <span
                          key={type}
                          className="text-xs bg-white border border-muted rounded-lg px-2 py-1 text-slate-700"
                        >
                          {type}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Link
                    to={`/book/${doctor.id}`}
                    className="w-full py-3 px-4 rounded-xl bg-primary text-white font-semibold flex items-center justify-center gap-2 hover:bg-primary/90 transition-all shadow-md hover:shadow-lg"
                  >
                    Book Appointment
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Empty State */}
      {filteredDoctors.length === 0 && (
        <div className="px-4 max-w-md mx-auto text-center py-12">
          <p className="text-muted-foreground mb-4">
            No doctors match your filters. Try adjusting them.
          </p>
          <button
            onClick={() =>
              setFilters({ nearby: false, availableNow: false })
            }
            className="text-primary font-medium hover:underline"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
