import { createBrowserRouter } from "react-router-dom";

// Auth
import RegisterUser from "./pages/auth/register";
import LoginUser from "./pages/auth/login";
import ForgotPassword from "./pages/auth/forgotPassword";
import Profile from "./pages/auth/profile";

// Tasks
import TaskIndex from "./pages/task/index";

// Patients
import PatientIndex from "./pages/patients/PatientIndex";
import PatientCreate from "./pages/patients/PatientCreate";
import PatientEdit from "./pages/patients/PatientEdit";
import PatientDelete from "./pages/patients/PatientDelete";
import PatientDetail from "./pages/patients/patientsProifile";
// Appointments
import AppointmentIndex from "./pages/appointments/AppointmentIndex";
import AppointmentCreate from "./pages/appointments/AppointmentCreate";
import AppointmentEdit from "./pages/appointments/AppointmentEdit";
import AppointmentDelete from "./pages/appointments/AppointmentDelete";

// Examinations (Khám bệnh)
import ExaminationIndex from "./pages/menu/ExaminationIndex";
import ExaminationCreate from "./pages/menu/ExaminationCreate";
import ExaminationEdit from "./pages/menu/ExaminationEdit";
import ExaminationDelete from "./pages/menu/ExaminationDelete";


import PrescriptionIndex from "./pages/prescriptions/PrescriptionIndex";
import PrescriptionCreate from "./pages/prescriptions/PrescriptionCreate";
import PrescriptionEdit from "./pages/prescriptions/PrescriptionEdit";
import PrescriptionDelete from "./pages/prescriptions/PrescriptionDelete";
const router = createBrowserRouter([
  // Auth
  { path: "/user/register", element: <RegisterUser /> },
  { path: "/user/login", element: <LoginUser /> },
  { path: "/forgot-password", element: <ForgotPassword /> },
  { path: "/profile", element: <Profile /> },

  
  // Tasks
  { path: "/tasks", element: <TaskIndex /> },

  // Patients CRUD
  { path: "/patients", element: <PatientIndex /> },
  { path: "/patients/create", element: <PatientCreate /> },
  { path: "/patients/edit/:id", element: <PatientEdit /> },
  { path: "/patients/delete/:id", element: <PatientDelete /> },
  { path: "/patients/detail/:id", element: <PatientDetail /> },

  // Appointments CRUD
  { path: "/appointments", element: <AppointmentIndex /> },
  { path: "/appointments/create", element: <AppointmentCreate /> },
  { path: "/appointments/edit/:id", element: <AppointmentEdit /> },
  { path: "/appointments/delete/:id", element: <AppointmentDelete /> },

  // Examinations CRUD
  { path: "/examinations", element: <ExaminationIndex /> },
  { path: "/examinations/create", element: <ExaminationCreate /> },
  { path: "/examinations/edit/:id", element: <ExaminationEdit /> },
  { path: "/examinations/delete/:id", element: <ExaminationDelete /> },

  // Prescriptions CRUD
  { path: "/prescriptions", element: <PrescriptionIndex /> },
  { path: "/prescriptions/create", element: <PrescriptionCreate /> },
  { path: "/prescriptions/edit/:id", element: <PrescriptionEdit /> },
  { path: "/prescriptions/delete/:id", element: <PrescriptionDelete /> },

]);

export default router;
