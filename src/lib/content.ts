import { Calendar, Users, Stethoscope, FolderHeart, Pill, CreditCard, FlaskConical, Store, UserCog, BarChart3 } from "lucide-react";
import { site } from "@/config/site";

export const nav = [["Home", "/"], ["Features", "/features"], ["Solutions", "/solutions"], ["Pricing", "/pricing"], ["Blog", "/blog"], ["About", "/about"], ["FAQ", "/faq"], ["Contact", "/contact"]] as const;

export const features = [
  { icon: Calendar, title: "Appointment Scheduling", text: "Book, reschedule and track visits for every doctor." },
  { icon: Users, title: "Patient Management", text: "Keep registration and contact details in one place." },
  { icon: Stethoscope, title: "Consultations", text: "Record symptoms, notes and diagnoses during the visit." },
  { icon: FolderHeart, title: "Medical Records", text: "Review a patient's history before you see them." },
  { icon: Pill, title: "Prescriptions", text: "Write clear prescriptions and keep them on file." },
  { icon: CreditCard, title: "Billing & Payments", text: "Create invoices and follow outstanding payments." },
  { icon: FlaskConical, title: "Laboratory Management", text: "Manage test requests and results." },
  { icon: Store, title: "Pharmacy Management", text: "Track medicine stock and dispensing." },
  { icon: UserCog, title: "Staff Management", text: "Organise staff accounts, roles and duties." },
  { icon: BarChart3, title: "Reports & Analytics", text: "See appointments and revenue at a glance." },
];

export const solutions = [
  { id: "clinics", title: "Small & Medium Clinics", text: "Replace paper registers with one simple workflow.", image: site.images.smallClinic },
  { id: "medical-centres", title: "Medical Centres", text: "Coordinate front desk, doctors, lab and pharmacy.", image: site.images.medicalCentre },
  { id: "multi-specialty", title: "Multi-Specialty Clinics", text: "Organise schedules and records across departments.", image: site.images.multiSpecialty },
  { id: "specialists", title: "Specialist Practices", text: "Follow patients closely across repeat visits.", image: site.images.specialist },
];

export const faqs = [
  ["What is a Clinic Management System?", "Software that handles appointments, patient records, consultations, billing and reports in one place."],
  ["Is the system suitable for small clinics?", "Yes. You can start with the modules you need."],
  ["Can multiple doctors use the system?", "Yes. Each doctor can work with their own schedule and account."],
  ["Can I access the system from different devices?", "It is cloud based, so you can use a modern browser on a computer, tablet or phone."],
  ["Is patient information secure?", "Access is controlled by user accounts. Ask us during your demo how your data is stored and backed up."],
  ["Do you provide technical support?", "Yes. Contact us to discuss support hours and channels."],
  ["Can the system be customized?", "Tell us your workflow and we will confirm what can be adapted."],
];
