import { createBrowserRouter, Navigate } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";

// 🧩 Auth
import RegisterUser from "./pages/auth/register";
import LoginUser from "./pages/auth/login";
import ForgotPassword from "./pages/auth/forgotPassword";
import Profile from "./pages/auth/profile";

// 🧩 Tasks
import TaskIndex from "./pages/task/index";

// 🧩 Patients
import PatientIndex from "./pages/patients/PatientIndex";
import PatientCreate from "./pages/patients/PatientCreate";
import PatientEdit from "./pages/patients/PatientEdit";
import PatientDelete from "./pages/patients/PatientDelete";
import PatientDetail from "./pages/patients/patientsProifile";

// 🧩 Appointments
import AppointmentIndex from "./pages/appointments/AppointmentIndex";
import AppointmentCreate from "./pages/appointments/AppointmentCreate";
import AppointmentEdit from "./pages/appointments/AppointmentEdit";
import AppointmentDelete from "./pages/appointments/AppointmentDelete";

// 🧩 Examinations
import ExaminationIndex from "./pages/menu/ExaminationIndex";
import ExaminationCreate from "./pages/menu/ExaminationCreate";
import ExaminationEdit from "./pages/menu/ExaminationEdit";
import ExaminationDelete from "./pages/menu/ExaminationDelete";

// 🧩 Prescriptions
import PrescriptionIndex from "./pages/prescriptions/PrescriptionIndex";
import PrescriptionCreate from "./pages/prescriptions/PrescriptionCreate";
import PrescriptionEdit from "./pages/prescriptions/PrescriptionEdit";
import PrescriptionDelete from "./pages/prescriptions/PrescriptionDelete";

// 🧩 Materials
import MaterialIndex from "./pages/materials/MaterialIndex";
import MaterialImport from "./pages/materials/MaterialImport";
import MaterialExport from "./pages/materials/MaterialExport";

// 🧩 Invoices
import InvoiceIndex from "./pages/invoices/InvoiceIndex";
import InvoiceCreate from "./pages/invoices/InvoiceCreate";

// 🧩 Search
import SearchResult from "./pages/SearchResult";

const router = createBrowserRouter([
  // 🔁 Redirect mặc định từ "/" sang "/user/login"
  { path: "/", element: <Navigate to="/user/login" replace /> },

  // 🔓 Public routes
  { path: "/user/register", element: <RegisterUser /> },
  { path: "/user/login", element: <LoginUser /> },
  { path: "/forgot-password", element: <ForgotPassword /> },

  // 🔒 Protected routes (yêu cầu token)
  {
    path: "/profile",
    element: (
      <ProtectedRoute>
        <Profile />
      </ProtectedRoute>
    ),
  },
  {
    path: "/tasks",
    element: (
      <ProtectedRoute>
        <TaskIndex />
      </ProtectedRoute>
    ),
  },
  {
    path: "/patients",
    element: (
      <ProtectedRoute>
        <PatientIndex />
      </ProtectedRoute>
    ),
  },
  {
    path: "/patients/create",
    element: (
      <ProtectedRoute>
        <PatientCreate />
      </ProtectedRoute>
    ),
  },
  {
    path: "/patients/edit/:id",
    element: (
      <ProtectedRoute>
        <PatientEdit />
      </ProtectedRoute>
    ),
  },
  {
    path: "/patients/delete/:id",
    element: (
      <ProtectedRoute>
        <PatientDelete />
      </ProtectedRoute>
    ),
  },
  {
    path: "/patients/detail/:id",
    element: (
      <ProtectedRoute>
        <PatientDetail />
      </ProtectedRoute>
    ),
  },
  {
    path: "/appointments",
    element: (
      <ProtectedRoute>
        <AppointmentIndex />
      </ProtectedRoute>
    ),
  },
  {
    path: "/appointments/create",
    element: (
      <ProtectedRoute>
        <AppointmentCreate />
      </ProtectedRoute>
    ),
  },
  {
    path: "/appointments/edit/:id",
    element: (
      <ProtectedRoute>
        <AppointmentEdit />
      </ProtectedRoute>
    ),
  },
  {
    path: "/appointments/delete/:id",
    element: (
      <ProtectedRoute>
        <AppointmentDelete />
      </ProtectedRoute>
    ),
  },
  {
    path: "/examinations",
    element: (
      <ProtectedRoute>
        <ExaminationIndex />
      </ProtectedRoute>
    ),
  },
  {
    path: "/examinations/create",
    element: (
      <ProtectedRoute>
        <ExaminationCreate />
      </ProtectedRoute>
    ),
  },
  {
    path: "/examinations/edit/:id",
    element: (
      <ProtectedRoute>
        <ExaminationEdit />
      </ProtectedRoute>
    ),
  },
  {
    path: "/examinations/delete/:id",
    element: (
      <ProtectedRoute>
        <ExaminationDelete />
      </ProtectedRoute>
    ),
  },
  {
    path: "/prescriptions",
    element: (
      <ProtectedRoute>
        <PrescriptionIndex />
      </ProtectedRoute>
    ),
  },
  {
    path: "/prescriptions/create",
    element: (
      <ProtectedRoute>
        <PrescriptionCreate />
      </ProtectedRoute>
    ),
  },
  {
    path: "/prescriptions/edit/:id",
    element: (
      <ProtectedRoute>
        <PrescriptionEdit />
      </ProtectedRoute>
    ),
  },
  {
    path: "/prescriptions/delete/:id",
    element: (
      <ProtectedRoute>
        <PrescriptionDelete />
      </ProtectedRoute>
    ),
  },
  {
    path: "/materials",
    element: (
      <ProtectedRoute>
        <MaterialIndex />
      </ProtectedRoute>
    ),
  },
  {
    path: "/materials/import",
    element: (
      <ProtectedRoute>
        <MaterialImport />
      </ProtectedRoute>
    ),
  },
  {
    path: "/materials/export",
    element: (
      <ProtectedRoute>
        <MaterialExport />
      </ProtectedRoute>
    ),
  },
  {
    path: "/invoices",
    element: (
      <ProtectedRoute>
        <InvoiceIndex />
      </ProtectedRoute>
    ),
  },
  {
    path: "/invoices/create",
    element: (
      <ProtectedRoute>
        <InvoiceCreate />
      </ProtectedRoute>
    ),
  },
  {
    path: "/search",
    element: (
      <ProtectedRoute>
        <SearchResult />
      </ProtectedRoute>
    ),
  },
]);

export default router;
