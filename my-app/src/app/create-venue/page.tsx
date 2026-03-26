"use client"
import React, { useState } from 'react';
import {
  Home,
  MapPin,
  Users,
  IndianRupee,
  Wifi,
  Camera,
  Music,
  ChefHat,
  Sparkles,
  ChevronRight,
  ChevronLeft,
  Check,
  Upload,
  X,
  Plus,
  Clock,
  Car,
  Accessibility,
  PartyPopper,
  Mic,
  Video,
  Flower2,
  Beer,
  Coffee,
  Layers,
  Info,
  AlertCircle,
  Star,
  Building2,
  Shield,
  AlertTriangle,
  Zap,
  UserCheck,
  UserX,
  CalendarIcon,
  ChevronLeft as ChevronLeftIcon,
  ChevronRight as ChevronRightIcon,
  Trash2
} from 'lucide-react';
import swal from 'sweetalert';

interface DatePickerProps {
  selectedDates: DateRange[];
  onDatesChange: (dates: DateRange[]) => void;
}

interface DateRange {
  id: string;
  startDate: Date;
  endDate: Date;
  startTime: string;
  endTime: string;
}

const CustomDatePicker: React.FC<DatePickerProps> = ({ selectedDates, onDatesChange }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [isAddingRange, setIsAddingRange] = useState(false);
  const [tempStartDate, setTempStartDate] = useState<Date | null>(null);
  const [tempEndDate, setTempEndDate] = useState<Date | null>(null);
  const [tempStartTime, setTempStartTime] = useState("09:00");
  const [tempEndTime, setTempEndTime] = useState("18:00");

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    
    const days = [];
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(new Date(year, month, i));
    }
    return days;
  };

  const isDateInRange = (date: Date, range: DateRange) => {
    return date >= range.startDate && date <= range.endDate;
  };

  const isDateSelected = (date: Date) => {
    return selectedDates.some(range => isDateInRange(date, range));
  };

  const isDateInTempRange = (date: Date) => {
    if (!tempStartDate) return false;
    if (tempEndDate) {
      return date >= tempStartDate && date <= tempEndDate;
    }
    return date.toDateString() === tempStartDate.toDateString();
  };

  const handleDateClick = (date: Date) => {
    if (!isAddingRange) return;
    
    if (!tempStartDate) {
      setTempStartDate(date);
    } else if (!tempEndDate) {
      if (date >= tempStartDate) {
        setTempEndDate(date);
      } else {
        setTempStartDate(date);
        setTempEndDate(null);
      }
    }
  };

  const addDateRange = () => {
    if (tempStartDate && tempEndDate) {
      const newRange: DateRange = {
        id: Date.now().toString(),
        startDate: tempStartDate,
        endDate: tempEndDate,
        startTime: tempStartTime,
        endTime: tempEndTime
      };
      onDatesChange([...selectedDates, newRange]);
      setTempStartDate(null);
      setTempEndDate(null);
      setIsAddingRange(false);
    }
  };

  const removeDateRange = (id: string) => {
    onDatesChange(selectedDates.filter(range => range.id !== id));
  };

  const updateTimeRange = (id: string, field: 'startTime' | 'endTime', value: string) => {
    onDatesChange(selectedDates.map(range => 
      range.id === id ? { ...range, [field]: value } : range
    ));
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const days = getDaysInMonth(currentMonth);
  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const prevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  return (
    <div className="space-y-4">
      {!isAddingRange ? (
        <button
          type="button"
          onClick={() => setIsAddingRange(true)}
          className="w-full py-3 border-2 border-dashed border-[#c2773b] rounded-xl text-[#c2773b] font-medium hover:bg-[#f5ede3] transition"
        >
          + Add Date Range
        </button>
      ) : (
        <div className="border border-[#c2773b] rounded-xl p-4 bg-[#f5ede3]">
          <div className="flex justify-between items-center mb-4">
            <h4 className="font-medium text-gray-900">Select Date Range</h4>
            <button
              type="button"
              onClick={() => {
                setIsAddingRange(false);
                setTempStartDate(null);
                setTempEndDate(null);
              }}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="mb-4">
            <div className="flex items-center justify-between mb-4">
              <button
                type="button"
                onClick={prevMonth}
                className="p-1 hover:bg-gray-100 rounded"
              >
                <ChevronLeftIcon className="w-5 h-5" />
              </button>
              <span className="font-semibold">
                {currentMonth.toLocaleString('default', { month: 'long', year: 'numeric' })}
              </span>
              <button
                type="button"
                onClick={nextMonth}
                className="p-1 hover:bg-gray-100 rounded"
              >
                <ChevronRightIcon className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-7 gap-1 mb-2">
              {weekDays.map(day => (
                <div key={day} className="text-center text-xs font-medium text-gray-500 py-2">
                  {day}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1">
              {days.map((date, index) => {
                if (!date) {
                  return <div key={`empty-${index}`} className="h-10" />;
                }
                
                const isSelected = isDateSelected(date);
                const isInTempRange = isDateInTempRange(date);
                const isStartOfTempRange = tempStartDate && date.toDateString() === tempStartDate.toDateString();
                const isEndOfTempRange = tempEndDate && date.toDateString() === tempEndDate.toDateString();
                
                let bgColor = '';
                if (isSelected) bgColor = 'bg-[#c2773b] text-white';
                else if (isInTempRange) bgColor = 'bg-[#c2773b]/20';
                else bgColor = 'hover:bg-gray-100';
                
                let roundedClass = '';
                if (isStartOfTempRange) roundedClass = 'rounded-l-full';
                if (isEndOfTempRange) roundedClass = 'rounded-r-full';
                if (isStartOfTempRange && isEndOfTempRange) roundedClass = 'rounded-full';
                
                return (
                  <button
                    key={date.toString()}
                    type="button"
                    onClick={() => handleDateClick(date)}
                    className={`h-10 text-sm rounded-full transition ${bgColor} ${roundedClass} ${
                      isSelected ? 'cursor-default' : 'cursor-pointer'
                    }`}
                    disabled={isSelected}
                  >
                    {date.getDate()}
                  </button>
                );
              })}
            </div>
          </div>

          {(tempStartDate || tempEndDate) && (
            <div className="space-y-3 mt-4 pt-4 border-t border-gray-200">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">
                    Start Time
                  </label>
                  <input
                    type="time"
                    value={tempStartTime}
                    onChange={(e) => setTempStartTime(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#c2773b] focus:border-transparent outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">
                    End Time
                  </label>
                  <input
                    type="time"
                    value={tempEndTime}
                    onChange={(e) => setTempEndTime(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#c2773b] focus:border-transparent outline-none"
                  />
                </div>
              </div>
              
              {tempStartDate && tempEndDate && (
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={addDateRange}
                    className="flex-1 py-2 bg-[#c2773b] text-white rounded-lg hover:bg-[#a55d2f] transition"
                  >
                    Add Range
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setTempStartDate(null);
                      setTempEndDate(null);
                    }}
                    className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {selectedDates.length > 0 && (
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Selected Operating Hours
          </label>
          {selectedDates.map((range) => (
            <div
              key={range.id}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2 text-sm">
                  <CalendarIcon className="w-4 h-4 text-[#c2773b]" />
                  <span className="font-medium text-gray-900">
                    {formatDate(range.startDate)} - {formatDate(range.endDate)}
                  </span>
                </div>
                <div className="flex items-center gap-2 mt-1 text-xs text-gray-500">
                  <Clock className="w-3 h-3" />
                  <span>
                    {range.startTime} - {range.endTime}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const newStartTime = prompt("Enter new start time (HH:MM)", range.startTime);
                    const newEndTime = prompt("Enter new end time (HH:MM)", range.endTime);
                    if (newStartTime && newEndTime) {
                      updateTimeRange(range.id, 'startTime', newStartTime);
                      updateTimeRange(range.id, 'endTime', newEndTime);
                    }
                  }}
                  className="p-1 text-blue-600 hover:bg-blue-50 rounded"
                >
                  <Clock className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => removeDateRange(range.id)}
                  className="p-1 text-red-500 hover:bg-red-50 rounded"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

interface VenueDetails {
  brandName: string;
  title: string;
  category: string;
  description: string;
  spaceType: string;
  ageRequirement: string;
  ageRequirementDetails: string;
  streetAddress: string;
  city: string;
  state: string;
  zipCode: string;
  neighborhood: string;
  googleMapsLink: string;
  capacity: number;
  size: number;
  sizeUnit: string;
  parkingDetails: string;
  wheelchairAccessible: boolean;
  outdoorSpace: boolean;
  smokingAllowed: boolean;
  petsAllowed: boolean;
  amenities: string[];
  hourlyRate: number;
  minHours: number;
  maxHours: number;
  cleaningFee: number;
  securityDeposit: number;
  cancellationPolicy: string;
  instantBooking: string;
  operatingHours: DateRange[];
  photos: File[];
  videoUrl: string;
  virtualTourUrl: string;
  rules: string[];
  requirements: string[];
}

interface Step {
  id: number;
  title: string;
  icon: React.ElementType;
  description: string;
}

const steps: Step[] = [
  { id: 1, title: "Basic Info", icon: Home, description: "Tell us about your space" },
  { id: 2, title: "Location", icon: MapPin, description: "Where is your space?" },
  { id: 3, title: "Space Details", icon: Layers, description: "Size, capacity & features" },
  { id: 4, title: "Amenities", icon: Sparkles, description: "What makes it special?" },
  { id: 5, title: "Pricing", icon: IndianRupee, description: "Set your rates" },
  { id: 6, title: "Media", icon: Camera, description: "Showcase your space" },
  { id: 7, title: "Rules", icon: Info, description: "House rules & requirements" }
];

const categories = [
  "Creative Studio", "Event Space", "Meeting Room", "Photo Studio",
  "Production Studio", "Outdoor Venue", "Gallery", "Private Dining",
  "Wellness Studio", "Retail Pop-up", "Recording Studio", "Dance Studio"
];

const spaceTypes = [
  "Indoor", "Outdoor", "Indoor & Outdoor", "Rooftop", "Warehouse",
  "Loft", "Retail", "Industrial", "Modern", "Historic", "Garden"
];

const ageRequirements = [
  { value: "none", label: "No age restrictions", icon: Users, description: "All ages welcome" },
  { value: "18", label: "18+ only", icon: Shield, description: "Must be 18 years or older" },
  { value: "21", label: "21+ only", icon: AlertTriangle, description: "Must be 21 years or older (alcohol service)" },
  { value: "custom", label: "Custom age requirement", icon: Building2, description: "Set specific age requirements" }
];

const instantBookingOptions = [
  { 
    value: "everyone", 
    label: "Everyone", 
    icon: UserCheck, 
    description: "Guests who acknowledge and accept your host rules can book instantly.",
    color: "text-green-600"
  },
  { 
    value: "noone", 
    label: "No one", 
    icon: UserX, 
    description: "Booking requests will need to be manually accepted or declined.",
    color: "text-orange-600"
  }
];

const availableAmenities = [
  { id: "wifi", label: "High-speed WiFi", icon: Wifi },
  { id: "kitchen", label: "Full Kitchen", icon: ChefHat },
  { id: "parking", label: "Free Parking", icon: Car },
  { id: "audio", label: "Audio Equipment", icon: Music },
  { id: "projector", label: "Projector & Screen", icon: Video },
  { id: "microphone", label: "Microphone System", icon: Mic },
  { id: "outdoor", label: "Outdoor Area", icon: Flower2 },
  { id: "catering", label: "Catering Allowed", icon: Beer },
  { id: "coffee", label: "Coffee Bar", icon: Coffee },
  { id: "decor", label: "Decor Included", icon: PartyPopper },
  { id: "accessible", label: "Wheelchair Access", icon: Accessibility },
  { id: "natural-light", label: "Natural Light", icon: Sparkles }
];

const cancellationPolicies = [
  { value: "flexible", label: "Flexible - Full refund up to 24 hours before", refund: "100% refund" },
  { value: "moderate", label: "Moderate - Full refund 5 days before", refund: "50% refund after" },
  { value: "strict", label: "Strict - 50% refund up to 7 days before", refund: "No refund within 7 days" }
];

const commonRules = [
  "No smoking indoors",
  "No loud music after 10 PM",
  "No pets allowed",
  "No glitter or confetti",
  "Outside catering allowed",
  "Setup and breakdown included in booking time"
];

const ListVenueForm: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<VenueDetails>({
    brandName: "",
    title: "",
    category: "",
    description: "",
    spaceType: "",
    ageRequirement: "none",
    ageRequirementDetails: "",
    streetAddress: "",
    city: "",
    state: "",
    zipCode: "",
    neighborhood: "",
    googleMapsLink: "",
    capacity: 0,
    size: 0,
    sizeUnit: "sq ft",
    parkingDetails: "",
    wheelchairAccessible: false,
    outdoorSpace: false,
    smokingAllowed: false,
    petsAllowed: false,
    amenities: [],
    hourlyRate: 0,
    minHours: 2,
    maxHours: 12,
    cleaningFee: 0,
    securityDeposit: 0,
    cancellationPolicy: "flexible",
    instantBooking: "everyone",
    operatingHours: [],
    photos: [],
    videoUrl: "",
    virtualTourUrl: "",
    rules: [],
    requirements: []
  });
  

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [newRule, setNewRule] = useState("");
  const [newRequirement, setNewRequirement] = useState("");

  const updateField = (field: keyof VenueDetails, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const toggleAmenity = (amenityId: string) => {
    setFormData(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenityId)
        ? prev.amenities.filter(a => a !== amenityId)
        : [...prev.amenities, amenityId]
    }));
  };

  const addRule = () => {
    if (newRule.trim() && !formData.rules.includes(newRule.trim())) {
      updateField("rules", [...formData.rules, newRule.trim()]);
      setNewRule("");
    }
  };

  const removeRule = (rule: string) => {
    updateField("rules", formData.rules.filter(r => r !== rule));
  };

  const addRequirement = () => {
    if (newRequirement.trim() && !formData.requirements.includes(newRequirement.trim())) {
      updateField("requirements", [...formData.requirements, newRequirement.trim()]);
      setNewRequirement("");
    }
  };

  const removeRequirement = (req: string) => {
    updateField("requirements", formData.requirements.filter(r => r !== req));
  };

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {};

    switch (step) {
      case 1:
        if (!formData.brandName.trim()) newErrors.brandName = "Brand name is required";
        if (!formData.title.trim()) newErrors.title = "Venue title is required";
        if (!formData.category) newErrors.category = "Please select a category";
        if (!formData.description.trim()) newErrors.description = "Description is required";
        if (!formData.spaceType) newErrors.spaceType = "Please select space type";
        if (!formData.ageRequirement) newErrors.ageRequirement = "Please select age requirement";
        if (formData.ageRequirement === "custom" && !formData.ageRequirementDetails.trim()) {
          newErrors.ageRequirementDetails = "Please specify custom age requirements";
        }
        if (!formData.instantBooking) newErrors.instantBooking = "Please select booking preference";
        if (formData.operatingHours.length === 0) {
          newErrors.operatingHours = "Please add at least one operating hours range";
        }
        break;
      case 2:
        if (!formData.streetAddress.trim()) newErrors.streetAddress = "Street address is required";
        if (!formData.city.trim()) newErrors.city = "City is required";
        if (!formData.state.trim()) newErrors.state = "State is required";
        if (!formData.zipCode.trim()) newErrors.zipCode = "ZIP code is required";
        break;
      case 3:
        if (formData.capacity < 1) newErrors.capacity = "Minimum capacity is 1 person";
        if (formData.size < 1) newErrors.size = "Please enter the space size";
        break;
      case 5:
        if (formData.hourlyRate < 10) newErrors.hourlyRate = "Hourly rate must be at least ₹10";
        if (formData.minHours < 1) newErrors.minHours = "Minimum hours must be at least 1";
        break;
      case 6:
        if (formData.photos.length === 0) newErrors.photos = "Please upload at least 1 photo";
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, steps.length));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async () => {
    if (validateStep(currentStep)) {
      setIsSubmitting(true);
      await new Promise(resolve => setTimeout(resolve, 2000));
      console.log("Form submitted:", formData);
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setTimeout(() => {
        setSubmitSuccess(false);
      }, 3000);
      swal("Venue created successfully",{icon:"success"})
      setFormData({ 
        brandName: "",
        title: "",
        category: "",
        description: "",
        spaceType: "",
        ageRequirement: "none",
        ageRequirementDetails: "",
        streetAddress: "",
        city: "",
        state: "",
        zipCode: "",
        neighborhood: "",
        googleMapsLink: "",
        capacity: 0,
        size: 0,
        sizeUnit: "sq ft",
        parkingDetails: "",
        wheelchairAccessible: false,
        outdoorSpace: false,
        smokingAllowed: false,
        petsAllowed: false,
        amenities: [],
        hourlyRate: 0,
        minHours: 2,
        maxHours: 12,
        cleaningFee: 0,
        securityDeposit: 0,
        cancellationPolicy: "flexible",
        instantBooking: "everyone",
        operatingHours: [],
        photos: [],
        videoUrl: "",
        virtualTourUrl: "",
        rules: [],
        requirements: []
      })
      setCurrentStep(1)
    }
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      updateField("photos", [...formData.photos, ...files]);
    }
  };

  const removePhoto = (index: number) => {
    updateField("photos", formData.photos.filter((_, i) => i !== index));
  };

  const CurrentStepIcon = steps[currentStep - 1].icon;

  const getAgeRequirementText = () => {
    switch (formData.ageRequirement) {
      case "none":
        return "All ages welcome";
      case "18":
        return "Must be 18 years or older";
      case "21":
        return "Must be 21 years or older";
      case "custom":
        return formData.ageRequirementDetails || "Custom age requirements apply";
      default:
        return "No age restrictions";
    }
  };

  const getOperatingHoursSummary = () => {
    if (formData.operatingHours.length === 0) return "No hours set";
    if (formData.operatingHours.length === 1) {
      const range = formData.operatingHours[0];
      return `${formatDateShort(range.startDate)} - ${formatDateShort(range.endDate)} • ${range.startTime}-${range.endTime}`;
    }
    return `${formData.operatingHours.length} date ranges selected`;
  };

  const formatDateShort = (date: Date) => {
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <div className="min-h-screen bg-[#f5ede3]">
      <div className="max-w-7xl mx-auto px-2 sm:px-3 lg:px-5 py-8 mt-16">
        <div className="my-5">
          <div className="flex justify-between items-center">
            {steps.map((step) => {
              const StepIcon = step.icon;
              const isCompleted = currentStep > step.id;
              const isCurrent = currentStep === step.id;
              
              return (
                <div key={step.id} className="flex flex-col items-center flex-1">
                  <div className="relative">
                    <div 
                      className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                        isCompleted && "bg-green-600 text-white" 
                      } ${isCurrent ? "ring-4 ring-[#c2773b]/20 bg-[#c2773b] text-white" : "bg-gray-200 text-gray-500"}`}
                    >
                      {isCompleted ? <Check className="w-5 h-5" /> : <StepIcon className="w-5 h-5" />}
                    </div>
                    {step.id < steps.length && (
                      <div 
                        className={`absolute top-5 left-10 w-full h-0.5 ${
                          isCompleted && "bg-green-600"} ${isCurrent ? "bg-[#c2773b]" : "bg-gray-200"}`}
                      />
                    )}
                  </div>
                  <span 
                    className={`text-xs mt-2 font-medium hidden md:block ${
                      isCurrent ? "text-[#c2773b]" : "text-gray-500"
                    }`}
                  >
                    {step.title}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="p-6 md:p-8">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-200">
              <div className="bg-[#c2773b] p-2 rounded-xl">
                <CurrentStepIcon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  {steps[currentStep - 1].title}
                </h2>
                <p className="text-gray-500 text-sm">
                  {steps[currentStep - 1].description}
                </p>
              </div>
            </div>

            {submitSuccess && (
              <div className="mb-6 p-4 bg-[#f5ede3] border border-[#c2773b] rounded-xl flex items-center gap-3">
                <Check className="w-5 h-5 text-[#c2773b]" />
                <span className="text-[#c2773b]">Your venue has been listed successfully!</span>
              </div>
            )}

            {currentStep === 1 && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Brand Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Building2 className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#c2773b]" />
                    <input
                      type="text"
                      value={formData.brandName}
                      onChange={(e) => updateField("brandName", e.target.value)}
                      placeholder="e.g., Creative Studios Co., The Loft Collection"
                      className={`w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-[#c2773b] focus:border-transparent outline-none transition ${
                        errors.brandName ? "border-red-500 bg-red-50" : "border-gray-200"
                      }`}
                    />
                  </div>
                  <p className="mt-1 text-xs text-gray-500">
                    This is the name guests will see as your business or venue brand
                  </p>
                  {errors.brandName && (
                    <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" /> {errors.brandName}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Venue Title <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => updateField("title", e.target.value)}
                    placeholder="e.g., Modern Loft with Rooftop Views"
                    className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-[#c2773b] focus:border-transparent outline-none transition ${
                      errors.title ? "border-red-500 bg-red-50" : "border-gray-200"
                    }`}
                  />
                  {errors.title && (
                    <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" /> {errors.title}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Category <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => updateField("category", e.target.value)}
                      className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-[#c2773b] focus:border-transparent outline-none ${
                        errors.category ? "border-red-500 bg-red-50" : "border-gray-200"
                      }`}
                    >
                      <option value="">Select a category</option>
                      {categories.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                    {errors.category && (
                      <p className="mt-1 text-sm text-red-500">{errors.category}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Space Type <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={formData.spaceType}
                      onChange={(e) => updateField("spaceType", e.target.value)}
                      className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-[#c2773b] focus:border-transparent outline-none ${
                        errors.spaceType ? "border-red-500 bg-red-50" : "border-gray-200"
                      }`}
                    >
                      <option value="">Select space type</option>
                      {spaceTypes.map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                    {errors.spaceType && (
                      <p className="mt-1 text-sm text-red-500">{errors.spaceType}</p>
                    )}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <label className="block text-sm font-medium text-gray-700">
                      Operating Hours <span className="text-red-500">*</span>
                    </label>
                    <div className="text-xs text-gray-500 flex items-center gap-1">
                      <Info className="w-3 h-3" />
                      <span>Select date ranges when your space is available</span>
                    </div>
                  </div>
                  
                  <CustomDatePicker
                    selectedDates={formData.operatingHours}
                    onDatesChange={(dates) => updateField("operatingHours", dates)}
                  />
                  
                  {errors.operatingHours && (
                    <p className="mt-2 text-sm text-red-500 flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" /> {errors.operatingHours}
                    </p>
                  )}
                  
                  <div className="mt-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-start gap-2">
                      <Info className="w-4 h-4 text-blue-600 mt-0.5" />
                      <div className="text-xs text-blue-700">
                        <p className="font-medium mb-1">About Operating Hours:</p>
                        <p>Operating hours are the date ranges when your space is available for bookings. Guests can only book during these selected dates and times.</p>
                        {formData.operatingHours.length > 0 && (
                          <p className="mt-1 font-medium">Current: {getOperatingHoursSummary()}</p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Age Requirements <span className="text-red-500">*</span>
                  </label>
                  <div className="space-y-3">
                    {ageRequirements.map((req) => {
                      const ReqIcon = req.icon;
                      const isSelected = formData.ageRequirement === req.value;
                      return (
                        <label
                          key={req.value}
                          className={`flex items-start gap-3 p-4 border rounded-xl cursor-pointer transition-all ${
                            isSelected
                              ? "border-[#c2773b] bg-[#f5ede3]"
                              : "border-gray-200 hover:border-gray-300 bg-white"
                          }`}
                        >
                          <input
                            type="radio"
                            name="ageRequirement"
                            value={req.value}
                            checked={isSelected}
                            onChange={(e) => updateField("ageRequirement", e.target.value)}
                            className="mt-1 w-4 h-4 accent-[#c2773b] focus:ring-[#c2773b]"
                          />
                          <ReqIcon className={`w-5 h-5 ${isSelected ? "text-[#c2773b]" : "text-gray-400"}`} />
                          <div className="flex-1">
                            <p className={`font-medium ${isSelected ? "text-[#c2773b]" : "text-gray-700"}`}>
                              {req.label}
                            </p>
                            <p className="text-xs text-gray-500">{req.description}</p>
                          </div>
                          {isSelected && <Check className="w-5 h-5 text-[#c2773b]" />}
                        </label>
                      );
                    })}
                  </div>
                  {errors.ageRequirement && (
                    <p className="mt-2 text-sm text-red-500">{errors.ageRequirement}</p>
                  )}
                  
                  {formData.ageRequirement === "custom" && (
                    <div className="mt-4">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Custom Age Requirements <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        value={formData.ageRequirementDetails}
                        onChange={(e) => updateField("ageRequirementDetails", e.target.value)}
                        rows={3}
                        placeholder="e.g., Must be 25+ to book, valid ID required at check-in, accompanied by guardian if under 21"
                        className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-[#c2773b] focus:border-transparent outline-none resize-none ${
                          errors.ageRequirementDetails ? "border-red-500 bg-red-50" : "border-gray-200"
                        }`}
                      />
                      {errors.ageRequirementDetails && (
                        <p className="mt-1 text-sm text-red-500">{errors.ageRequirementDetails}</p>
                      )}
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Who can book instantly? <span className="text-red-500">*</span>
                  </label>
                  <div className="space-y-3">
                    {instantBookingOptions.map((option) => {
                      const OptionIcon = option.icon;
                      const isSelected = formData.instantBooking === option.value;
                      return (
                        <label
                          key={option.value}
                          className={`flex items-start gap-3 p-4 border rounded-xl cursor-pointer transition-all ${
                            isSelected
                              ? "border-[#c2773b] bg-[#f5ede3]"
                              : "border-gray-200 hover:border-gray-300 bg-white"
                          }`}
                        >
                          <input
                            type="radio"
                            name="instantBooking"
                            value={option.value}
                            checked={isSelected}
                            onChange={(e) => updateField("instantBooking", e.target.value)}
                            className="mt-1 w-4 h-4 accent-[#c2773b] focus:ring-[#c2773b]"
                          />
                          <div className={`p-2 rounded-lg ${isSelected ? "bg-[#c2773b]/10" : "bg-gray-100"}`}>
                            <OptionIcon className={`w-5 h-5 ${isSelected ? "text-[#c2773b]" : option.color}`} />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <p className={`font-medium ${isSelected ? "text-[#c2773b]" : "text-gray-700"}`}>
                                {option.label}
                              </p>
                              {option.value === "everyone" && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs bg-green-100 text-green-700">
                                  <Zap className="w-3 h-3" />
                                  Instant
                                </span>
                              )}
                              {option.value === "noone" && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs bg-orange-100 text-orange-700">
                                  <Clock className="w-3 h-3" />
                                  Manual
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-gray-500 mt-1">{option.description}</p>
                          </div>
                          {isSelected && <Check className="w-5 h-5 text-[#c2773b]" />}
                        </label>
                      );
                    })}
                  </div>
                  {errors.instantBooking && (
                    <p className="mt-2 text-sm text-red-500">{errors.instantBooking}</p>
                  )}
                  <div className="mt-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-start gap-2">
                      <Info className="w-4 h-4 text-blue-600 mt-0.5" />
                      <p className="text-xs text-blue-700">
                        {formData.instantBooking === "everyone" 
                          ? "✅ Guests can book immediately after accepting your rules. You'll receive instant notifications."
                          : "📋 You'll receive booking requests and can review guest profiles before accepting or declining."}
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => updateField("description", e.target.value)}
                    rows={5}
                    placeholder="Describe your venue... What makes it unique? What equipment is available? What events is it perfect for?"
                    className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-[#c2773b] focus:border-transparent outline-none resize-none ${
                      errors.description ? "border-red-500 bg-red-50" : "border-gray-200"
                    }`}
                  />
                  {errors.description && (
                    <p className="mt-1 text-sm text-red-500">{errors.description}</p>
                  )}
                  <p className="mt-2 text-xs text-gray-500">
                    {formData.description.length} characters (minimum 50 recommended)
                  </p>
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Street Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.streetAddress}
                    onChange={(e) => updateField("streetAddress", e.target.value)}
                    placeholder="123 Main Street"
                    className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-[#c2773b] focus:border-transparent outline-none ${
                      errors.streetAddress ? "border-red-500 bg-red-50" : "border-gray-200"
                    }`}
                  />
                  {errors.streetAddress && (
                    <p className="mt-1 text-sm text-red-500">{errors.streetAddress}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      City <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.city}
                      onChange={(e) => updateField("city", e.target.value)}
                      className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-[#c2773b] focus:border-transparent outline-none ${
                        errors.city ? "border-red-500 bg-red-50" : "border-gray-200"
                      }`}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      State <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.state}
                      onChange={(e) => updateField("state", e.target.value)}
                      className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-[#c2773b] focus:border-transparent outline-none ${
                        errors.state ? "border-red-500 bg-red-50" : "border-gray-200"
                      }`}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      ZIP Code <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.zipCode}
                      onChange={(e) => updateField("zipCode", e.target.value)}
                      className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-[#c2773b] focus:border-transparent outline-none ${
                        errors.zipCode ? "border-red-500 bg-red-50" : "border-gray-200"
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Neighborhood / Town (Optional)
                  </label>
                  <input
                    type="text"
                    value={formData.neighborhood}
                    onChange={(e) => updateField("neighborhood", e.target.value)}
                    placeholder="e.g., SoHo, Arts District"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#c2773b] focus:border-transparent outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Google Maps Link (Optional)
                  </label>
                  <input
                    type="url"
                    value={formData.googleMapsLink}
                    onChange={(e) => updateField("googleMapsLink", e.target.value)}
                    placeholder="https://maps.google.com/..."
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#c2773b] focus:border-transparent outline-none"
                  />
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Maximum Capacity <span className="text-red-500">*</span>
                    </label>
                    <div className="flex items-center gap-2">
                      <Users className="w-5 h-5 text-[#c2773b]" />
                      <input
                        type="number"
                        value={formData.capacity || ""}
                        onChange={(e) => updateField("capacity", parseInt(e.target.value) || 0)}
                        placeholder="Number of guests"
                        className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-[#c2773b] focus:border-transparent outline-none ${
                          errors.capacity ? "border-red-500 bg-red-50" : "border-gray-200"
                        }`}
                      />
                    </div>
                    {errors.capacity && (
                      <p className="mt-1 text-sm text-red-500">{errors.capacity}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Space Size <span className="text-red-500">*</span>
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="number"
                        value={formData.size || ""}
                        onChange={(e) => updateField("size", parseInt(e.target.value) || 0)}
                        placeholder="Size"
                        className={`w-2/3 px-4 py-3 border rounded-xl focus:ring-2 focus:ring-[#c2773b] focus:border-transparent outline-none ${
                          errors.size ? "border-red-500 bg-red-50" : "border-gray-200"
                        }`}
                      />
                      <select
                        value={formData.sizeUnit}
                        onChange={(e) => updateField("sizeUnit", e.target.value)}
                        className="w-1/3 px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#c2773b] focus:border-transparent outline-none"
                      >
                        <option value="sq ft">sq ft</option>
                        <option value="sq m">sq m</option>
                      </select>
                    </div>
                    {errors.size && (
                      <p className="mt-1 text-sm text-red-500">{errors.size}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Parking Details
                  </label>
                  <textarea
                    value={formData.parkingDetails}
                    onChange={(e) => updateField("parkingDetails", e.target.value)}
                    rows={2}
                    placeholder="Describe parking availability (free street parking, paid lot, valet, etc.)"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#c2773b] focus:border-transparent outline-none resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <label className="flex items-center gap-3 p-4 border border-gray-200 rounded-xl cursor-pointer hover:bg-gray-50 transition">
                    <input
                      type="checkbox"
                      checked={formData.wheelchairAccessible}
                      onChange={(e) => updateField("wheelchairAccessible", e.target.checked)}
                      className="w-5 h-5 rounded accent-[#c2773b] focus:ring-[#c2773b]"
                    />
                    <div>
                      <p className="font-medium text-gray-700">Wheelchair Accessible</p>
                      <p className="text-xs text-gray-500">Accessible entrance and restrooms</p>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 p-4 border border-gray-200 rounded-xl cursor-pointer hover:bg-gray-50 transition">
                    <input
                      type="checkbox"
                      checked={formData.outdoorSpace}
                      onChange={(e) => updateField("outdoorSpace", e.target.checked)}
                      className="w-5 h-5 rounded accent-[#c2773b] focus:ring-[#c2773b]"
                    />
                    <div>
                      <p className="font-medium text-gray-700">Outdoor Space</p>
                      <p className="text-xs text-gray-500">Patio, garden, or rooftop</p>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 p-4 border border-gray-200 rounded-xl cursor-pointer hover:bg-gray-50 transition">
                    <input
                      type="checkbox"
                      checked={formData.smokingAllowed}
                      onChange={(e) => updateField("smokingAllowed", e.target.checked)}
                      className="w-5 h-5 rounded accent-[#c2773b] focus:ring-[#c2773b]"
                    />
                    <div>
                      <p className="font-medium text-gray-700">Smoking Allowed</p>
                      <p className="text-xs text-gray-500">In designated areas only</p>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 p-4 border border-gray-200 rounded-xl cursor-pointer hover:bg-gray-50 transition">
                    <input
                      type="checkbox"
                      checked={formData.petsAllowed}
                      onChange={(e) => updateField("petsAllowed", e.target.checked)}
                      className="w-5 h-5 rounded accent-[#c2773b] focus:ring-[#c2773b]"
                    />
                    <div>
                      <p className="font-medium text-gray-700">Pets Allowed</p>
                      <p className="text-xs text-gray-500">Well-behaved pets welcome</p>
                    </div>
                  </label>
                </div>
              </div>
            )}

            {currentStep === 4 && (
              <div className="space-y-6">
                <p className="text-sm text-gray-600 mb-4">
                  Select all amenities your space offers. Guests filter by these when searching.
                </p>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {availableAmenities.map((amenity) => {
                    const AmenityIcon = amenity.icon;
                    const isSelected = formData.amenities.includes(amenity.id);
                    return (
                      <button
                        key={amenity.id}
                        type="button"
                        onClick={() => toggleAmenity(amenity.id)}
                        className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${
                          isSelected
                            ? "border-[#c2773b] bg-[#f5ede3] text-[#c2773b]"
                            : "border-gray-200 hover:border-gray-300 text-gray-600 bg-white"
                        }`}
                      >
                        <AmenityIcon className={`w-5 h-5 ${isSelected ? "text-[#c2773b]" : "text-gray-400"}`} />
                        <span className="text-sm font-medium">{amenity.label}</span>
                        {isSelected && <Check className="w-4 h-4 ml-auto text-[#c2773b]" />}
                      </button>
                    );
                  })}
                </div>
                <div className="p-4 bg-[#f5ede3] rounded-xl">
                  <p className="text-sm text-[#c2773b]">
                    <strong>{formData.amenities.length}</strong> amenities selected
                  </p>
                </div>
              </div>
            )}

            {currentStep === 5 && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Hourly Rate <span className="text-red-500">*</span>
                    </label>
                    <div className="flex items-center gap-2">
                      <IndianRupee className="w-5 h-5 text-[#c2773b]" />
                      <input
                        type="number"
                        value={formData.hourlyRate || ""}
                        onChange={(e) => updateField("hourlyRate", parseInt(e.target.value) || 0)}
                        placeholder="0"
                        className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-[#c2773b] focus:border-transparent outline-none ${
                          errors.hourlyRate ? "border-red-500 bg-red-50" : "border-gray-200"
                        }`}
                      />
                    </div>
                    {errors.hourlyRate && (
                      <p className="mt-1 text-sm text-red-500">{errors.hourlyRate}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Min Hours
                      </label>
                      <div className="flex items-center gap-2">
                        <Clock className="w-5 h-5 text-[#c2773b]" />
                        <input
                          type="number"
                          value={formData.minHours}
                          onChange={(e) => updateField("minHours", parseInt(e.target.value) || 0)}
                          className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-[#c2773b] focus:border-transparent outline-none ${
                            errors.minHours ? "border-red-500 bg-red-50" : "border-gray-200"
                          }`}
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Max Hours
                      </label>
                      <input
                        type="number"
                        value={formData.maxHours}
                        onChange={(e) => updateField("maxHours", parseInt(e.target.value) || 0)}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#c2773b] focus:border-transparent outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Cleaning Fee
                    </label>
                    <div className="flex items-center gap-2">
                      <IndianRupee className="w-5 h-5 text-[#c2773b]" />
                      <input
                        type="number"
                        value={formData.cleaningFee || ""}
                        onChange={(e) => updateField("cleaningFee", parseInt(e.target.value) || 0)}
                        placeholder="0"
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#c2773b] focus:border-transparent outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Security Deposit
                    </label>
                    <div className="flex items-center gap-2">
                      <IndianRupee className="w-5 h-5 text-[#c2773b]" />
                      <input
                        type="number"
                        value={formData.securityDeposit || ""}
                        onChange={(e) => updateField("securityDeposit", parseInt(e.target.value) || 0)}
                        placeholder="0"
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#c2773b] focus:border-transparent outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Cancellation Policy <span className="text-red-500">*</span>
                  </label>
                  <div className="space-y-3">
                    {cancellationPolicies.map(policy => (
                      <label key={policy.value} className="flex items-start gap-3 p-4 border border-gray-200 rounded-xl cursor-pointer hover:bg-gray-50 transition">
                        <input
                          type="radio"
                          name="cancellationPolicy"
                          value={policy.value}
                          checked={formData.cancellationPolicy === policy.value}
                          onChange={(e) => updateField("cancellationPolicy", e.target.value)}
                          className="mt-1 w-4 h-4 accent-[#c2773b] focus:ring-[#c2773b]"
                        />
                        <div>
                          <p className="font-medium text-gray-700">{policy.label}</p>
                          <p className="text-xs text-gray-500">{policy.refund}</p>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {currentStep === 6 && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Photos <span className="text-red-500">*</span>
                  </label>
                  <div className="border-2 border-dashed border-[#c2773b] bg-[#f5ede3] rounded-xl p-6 text-center transition cursor-pointer">
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="hidden"
                      id="photo-upload"
                    />
                    <label htmlFor="photo-upload" className="cursor-pointer block">
                      <Upload className="w-12 h-12 text-[#c2773b] mx-auto mb-3" />
                      <p className="text-gray-600">Click to upload photos</p>
                      <p className="text-xs text-gray-400 mt-1">PNG, JPG up to 10MB each</p>
                    </label>
                  </div>
                  {errors.photos && (
                    <p className="mt-2 text-sm text-red-500 flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" /> {errors.photos}
                    </p>
                  )}
                  
                  {formData.photos.length > 0 && (
                    <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-3">
                      {formData.photos.map((photo, index) => (
                        <div key={index} className="relative group">
                          <img
                            src={URL.createObjectURL(photo)}
                            alt={`Preview ${index + 1}`}
                            className="w-full h-24 object-cover rounded-lg"
                          />
                          <button
                            type="button"
                            onClick={() => removePhoto(index)}
                            className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Video Tour URL (Optional)
                  </label>
                  <input
                    type="url"
                    value={formData.videoUrl}
                    onChange={(e) => updateField("videoUrl", e.target.value)}
                    placeholder="https://youtube.com/watch?v=..."
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#c2773b] focus:border-transparent outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    3D Virtual Tour URL (Optional)
                  </label>
                  <input
                    type="url"
                    value={formData.virtualTourUrl}
                    onChange={(e) => updateField("virtualTourUrl", e.target.value)}
                    placeholder="https://my.matterport.com/show/..."
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#c2773b] focus:border-transparent outline-none"
                  />
                </div>
              </div>
            )}

            {currentStep === 7 && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    House Rules
                  </label>
                  <div className="flex gap-2 mb-3">
                    <input
                      type="text"
                      value={newRule}
                      onChange={(e) => setNewRule(e.target.value)}
                      placeholder="Add a rule (e.g., No smoking)"
                      className="flex-1 px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#c2773b] focus:border-transparent outline-none"
                      onKeyPress={(e) => e.key === 'Enter' && addRule()}
                    />
                    <button
                      type="button"
                      onClick={addRule}
                      className="px-4 py-2 bg-[#c2773b] text-white rounded-xl transition hover:bg-[#a55d2f]"
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {commonRules.map((rule, index) => (
                      <button
                        key={`common-${index}`}
                        type="button"
                        onClick={() => !formData.rules.includes(rule) && updateField("rules", [...formData.rules, rule])}
                        className="px-3 py-1 text-sm bg-[#f5ede3] text-[#c2773b] rounded-full hover:bg-[#e6d9cc] transition"
                      >
                        + {rule}
                      </button>
                    ))}
                  </div>
                  <div className="mt-3 space-y-2">
                    {formData.rules.map((rule, index) => (
                      <div key={index} className="flex items-center justify-between p-2 bg-[#f5ede3] rounded-lg">
                        <span className="text-sm text-gray-700">{rule}</span>
                        <button
                          type="button"
                          onClick={() => removeRule(rule)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Guest Requirements
                  </label>
                  <div className="flex gap-2 mb-3">
                    <input
                      type="text"
                      value={newRequirement}
                      onChange={(e) => setNewRequirement(e.target.value)}
                      placeholder="Add a requirement (e.g., Insurance required)"
                      className="flex-1 px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#c2773b] focus:border-transparent outline-none"
                      onKeyPress={(e) => e.key === 'Enter' && addRequirement()}
                    />
                    <button
                      type="button"
                      onClick={addRequirement}
                      className="px-4 py-2 bg-[#c2773b] text-white rounded-xl transition hover:bg-[#a55d2f]"
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="space-y-2">
                    {formData.requirements.map((req, index) => (
                      <div key={index} className="flex items-center justify-between p-2 bg-[#f5ede3] rounded-lg">
                        <span className="text-sm text-gray-700">{req}</span>
                        <button
                          type="button"
                          onClick={() => removeRequirement(req)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
              {currentStep > 1 ? (
                <button
                  type="button"
                  onClick={prevStep}
                  className="flex items-center gap-2 px-6 py-3 border border-[#c2773b] text-[#c2773b] rounded-xl hover:bg-gray-50 transition font-medium"
                >
                  <ChevronLeft className="w-5 h-5" />
                  Back
                </button>
              ) : (
                <div></div>
              )}
              
              {currentStep < steps.length ? (
                <button
                  type="button"
                  onClick={nextStep}
                  className="flex items-center gap-2 px-6 py-3 bg-[#c2773b] text-white rounded-xl transition hover:bg-[#a55d2f] font-medium"
                >
                  Continue
                  <ChevronRight className="w-5 h-5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="flex items-center gap-2 px-8 py-3 bg-[#c2773b] text-white rounded-xl transition hover:bg-[#a55d2f] font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      <Check className="w-5 h-5" />
                      List Your Venue
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="mt-8 bg-white rounded-xl p-4 shadow-sm border border-[#e6d9cc]">
          <div className="flex items-start gap-4">
            <div className="bg-[#c2773b] p-3 rounded-xl">
              <Star className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-700">Preview Your Listing</p>
              <p className="text-xs text-gray-500 mt-1">
                See how your venue will appear to guests. Fill out the form to see a live preview.
              </p>
              {formData.title && (
                <div className="mt-3 p-3 bg-[#f5ede3] rounded-lg space-y-2">
                  {formData.brandName && (
                    <div className="flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-[#c2773b]" />
                      <p className="font-semibold text-sm text-[#c2773b]">{formData.brandName}</p>
                    </div>
                  )}
                  <p className="font-medium text-gray-900">{formData.title || "Your Venue Name"}</p>
                  <p className="text-sm text-gray-600">From ₹{formData.hourlyRate || "___"}/hour</p>
                  <p className="text-xs text-gray-500">Up to {formData.capacity || "___"} guests</p>
                  {formData.operatingHours.length > 0 && (
                    <div className="flex items-center gap-2 text-xs border-t border-[#e6d9cc] pt-2 mt-2">
                      <CalendarIcon className="w-3 h-3 text-[#c2773b]" />
                      <span className="text-[#c2773b]">{getOperatingHoursSummary()}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2 text-xs">
                    <Shield className="w-3 h-3 text-[#c2773b]" />
                    <span className="text-[#c2773b]">{getAgeRequirementText()}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    {formData.instantBooking === "everyone" ? (
                      <>
                        <Zap className="w-3 h-3 text-green-600" />
                        <span className="text-green-600">Instant booking available</span>
                      </>
                    ) : (
                      <>
                        <Clock className="w-3 h-3 text-orange-600" />
                        <span className="text-orange-600">Manual approval required</span>
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListVenueForm;