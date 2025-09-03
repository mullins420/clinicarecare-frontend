import { createBrowserRouter, RouterProvider } from "react-router";
import { lazy, Suspense } from "react";
import { LazyLoader } from "@/components/LazyLoader";
import ForgetPassword from "@/pages/login/ForgetPassword";
import OnboardLayout from "@/layouts/OnboardLayout";
import { PublicRoutes, PrivateRoutes } from "@/routes/ProtectedRoutes";
import { useAuth } from "@/contextStore";
import DashBoardLayout from "@/layouts/DashBoardLayout";
import ErrorBoundary from "@/components/ErrorBoundary";

//render pages

const RootLayout = lazy(() => import("@/layouts/RootLayout"));
const Home = lazy(() => import("@/pages/home/Home"));
const ContactUs = lazy(() => import("@/pages/contacts/ContactUs"));
const AuthLayout = lazy(() => import("@/layouts/AuthLayout"));
const Login = lazy(() => import("@/pages/login/Signin"));
const Register = lazy(() => import("@/pages/register/Register"));
const SignUp = lazy(() => import("@/pages/signup/SignUp"));
const PatientOnboardForm = lazy(() =>
  import("@/pages/onboard-patient/PatientOnboardForm")
);
const VerifyAccount = lazy(() => import("@/pages/verifyAccount/VerifyAccount"));
const ResetPassword = lazy(() => import("@/pages/passwordReset/ResetPassword"));
const Settings = lazy(() => import("@/pages/sidebarPages/settings/Settings"));
const Account = lazy(() =>
  import("@/pages/sidebarPages/settings/account/Account")
);
const Appointment = lazy(() =>
  import("@/pages/sidebarPages/appointment/Appointment")
);
const Room = lazy(() => import("@/pages/sidebarPages/room/Room"));
const Payment = lazy(() => import("@/pages/sidebarPages/payment/Payment"));
const Doctor = lazy(() => import("@/pages/sidebarPages/doctor/Doctor"));
const Patient = lazy(() => import("@/pages/sidebarPages/patient/Patient"));
const InPatient = lazy(() =>
  import("@/pages/sidebarPages/inpatient/Inpatient")
);
const Users = lazy(() => import("@/pages/sidebarPages/user/Users"));
const DashBoard = lazy(() =>
  import("@/pages/sidebarPages/dashboard/Dashboard")
);
const Password = lazy(() =>
  import("@/pages/sidebarPages/settings/password/Password")
);
const Health = lazy(() =>
  import("@/pages/sidebarPages/settings/health record/Health")
);
const PatientAppointments = lazy(() =>
  import("@/pages/sidebarPages/appointment/PatientAppointments")
);
const PatientPayments = lazy(() =>
  import("@/pages/sidebarPages/payment/PatientPayments")
);

export default function AppRoutes() {
  const { accessToken, user } = useAuth();
  const routes = [
    {
      element: (
        <Suspense fallback={<LazyLoader />}>
          <PublicRoutes accessToken={accessToken}>
            <RootLayout />
          </PublicRoutes>
        </Suspense>
      ),
      errorElement: <ErrorBoundary />,
      children: [
        {
          index: true,
          element: (
            <Suspense fallback={<LazyLoader />}>
              <Home />
            </Suspense>
          ),
        },
        {
          path: "/Contact-Us",
          element: (
            <Suspense fallback={<LazyLoader />}>
              <ContactUs />
            </Suspense>
          ),
        },
        {
          path: "register",
          element: <Register />,
        },
      ],
    },
    {
      path: "account",
      element: (
        <Suspense fallback={<LazyLoader />}>
          <PublicRoutes accessToken={accessToken}>
            <AuthLayout />
          </PublicRoutes>
        </Suspense>
      ),
       errorElement: <ErrorBoundary />,
      children: [
        {
          path: "/account/signin",
          element: (
            <Suspense fallback={<LazyLoader />}>
              <Login />
            </Suspense>
          ),
        },
        {
          path: "forgetpassword",
          element: (
            <Suspense fallback={<LazyLoader />}>
              <ForgetPassword />
            </Suspense>
          ),
        },
        {
          path: "/account/signup",
          element: (
            <Suspense fallback={<LazyLoader />}>
              <SignUp />
            </Suspense>
          ),
        },
        {
          path: "reset-password",
          element: (
            <Suspense fallback={<LazyLoader />}>
              <ResetPassword />
            </Suspense>
          ),
        },
      ],
    },
    {
      element: (
        <Suspense fallback={<LazyLoader />}>
          <PrivateRoutes accessToken={accessToken} user={user}>
            <OnboardLayout />
          </PrivateRoutes>
        </Suspense>
      ),
       errorElement: <ErrorBoundary />,
      children: [
        {
          path: "verify-account",
          element: (
            <Suspense fallback={<LazyLoader />}>
              <VerifyAccount />
            </Suspense>
          ),
        },
        {
          path: "patient-onboard",
          element: (
            <Suspense fallback={<LazyLoader />}>
              <PatientOnboardForm />
            </Suspense>
          ),
        },
      ],
    },
    {
      path: "dashboard",
      element: (
        <Suspense fallback={<LazyLoader />}>
          <PrivateRoutes accessToken={accessToken} user={user}>
            <DashBoardLayout />
          </PrivateRoutes>
        </Suspense>
      ),
       errorElement: <ErrorBoundary />,
      children: [
        {
          index: true,
          element: (
            <Suspense fallback={<LazyLoader />}>
              <DashBoard />
            </Suspense>
          ),
        },
        {
          path: "appointments",
          element: (
            <Suspense fallback={<LazyLoader />}>
              <Appointment />
            </Suspense>
          ),
        },
        {
          path: "patient-appointments",
          element: (
            <Suspense fallback={<LazyLoader />}>
              <PatientAppointments />
            </Suspense>
          ),
        },
        {
          path: "rooms",
          element: (
            <Suspense fallback={<LazyLoader />}>
              <Room />
            </Suspense>
          ),
        },
        {
          path: "payments",
          element: (
            <Suspense fallback={<LazyLoader />}>
              <Payment />
            </Suspense>
          ),
        },
        {
          path: "patient-payments",
          element: (
            <Suspense fallback={<LazyLoader />}>
              <PatientPayments />
            </Suspense>
          ),
        },
        {
          path: "doctors",
          element: (
            <Suspense fallback={<LazyLoader />}>
              <Doctor />
            </Suspense>
          ),
        },
        {
          path: "patients",
          element: (
            <Suspense fallback={<LazyLoader />}>
              <Patient />
            </Suspense>
          ),
        },
        {
          path: "inpatients",
          element: (
            <Suspense fallback={<LazyLoader />}>
              <InPatient />
            </Suspense>
          ),
        },
        {
          path: "users",
          element: (
            <Suspense fallback={<LazyLoader />}>
              <Users />
            </Suspense>
          ),
        },
        {
          path: "settings",
          element: (
            <Suspense fallback={<LazyLoader />}>
              <Settings />
            </Suspense>
          ),
           errorElement: <ErrorBoundary />,
          children: [
            {
              path: "account",
              element: (
                <Suspense fallback={<LazyLoader />}>
                  <Account />
                </Suspense>
              ),
            },
            {
              path: "password",
              element: (
                <Suspense fallback={<LazyLoader />}>
                  <Password />
                </Suspense>
              ),
            },
            {
              path: "health",
              element: (
                <Suspense fallback={<LazyLoader />}>
                  <Health />
                </Suspense>
              ),
            },
          ],
        },
      ],
    },
  ];
  const router = createBrowserRouter(routes);
  return <RouterProvider router={router} />;
}
