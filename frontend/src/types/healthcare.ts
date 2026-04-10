export type Specialty =
  | "General Medicine"
  | "Cardiology"
  | "Dermatology"
  | "Pediatrics"
  | "Orthopedics"
  | "Diagnostics";

export type AvailabilityStatus = "Available" | "Limited" | "Paused";

export type AppointmentMode = "In-person" | "Telehealth";

export type AppointmentStatus =
  | "Requested"
  | "Confirmed"
  | "Checked In"
  | "In Consultation"
  | "Completed"
  | "Cancelled";

export interface HealthcareProvider {
  id: string;
  slug: string;
  name: string;
  specialty: Specialty;
  department: string;
  image: string;
  consultationFee: number;
  yearsExperience: number;
  rating: number;
  reviewsCount: number;
  shortDescription: string;
  description: string;
  services: string[];
  languages: string[];
  highlights: string[];
  nextAvailable: string;
  clinic: string;
  appointmentModes: AppointmentMode[];
  availabilityStatus: AvailabilityStatus;
  responseTime: string;
}

export interface Appointment {
  id: string;
  doctorId: string;
  doctorName: string;
  specialty: Specialty;
  appointmentMode: AppointmentMode;
  preferredDate: string;
  preferredSlot: string;
  symptoms: string;
  status: AppointmentStatus;
  bookingTime: string;
  patientPhone: string;
}

export interface Announcement {
  id: string;
  title: string;
  category: string;
  body: string;
  priority: "Low" | "Medium" | "High";
  publishedAt: string;
}

export interface SupportFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export interface SupportMessage extends SupportFormData {
  id: string;
  createdAt: string;
}

export interface UserSession {
  name: string;
  email: string;
  isAuthenticated: boolean;
  id?: string;
  gender?: "male" | "female";
  role?: "user" | "admin";
}

export interface AdminAppointment {
  id: string;
  userId: string;
  patientName: string;
  patientEmail: string;
  doctorId: string;
  doctorName: string;
  specialty: Specialty;
  appointmentMode: AppointmentMode;
  preferredDate: string;
  preferredSlot: string;
  symptoms: string;
  status: AppointmentStatus;
  bookingTime: string;
  patientPhone: string;
}
