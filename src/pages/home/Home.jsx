import useMetaArgs from "../../hooks/useMeta";
import {
  RiUserLine,
  RiGroupLine,
  RiHeartPulseLine,
  RiBuildingLine,
  RiShieldLine,
  RiPulseLine,
  RiCalendarScheduleLine,
  RiUserHeartLine,
  RiFileTextLine,
  RiFileList2Line,
  RiNotification2Line,
} from "@remixicon/react";
import { Link } from "react-router";

export default function Home() {
  useMetaArgs({
    title: "Home - Clinicare",
    description: "Welcome to Clinicare, your health companion.",
    keywords: "healthcare, Clinic, Hospital, Patient, Doctor",
  });
  return (
    <div >
      <div className="bg-blue-100">
        <div className="container mx-auto flex flex-col items-center justify-end py-5 px-4 max-w-[600px] min-h-[450px]">
          <h1 className="text-4xl md:text-5xl font-bold text-center">
            Welcome to
            <br />
            <span className="text-orange-500 text-6xl md:text-7xl">
              Clinicare
            </span>
          </h1>
          <p className="mt-8 text-center text-zinc-800">
            Manage your hospital operations, patient records, and more with our
            powerful hospital management system.
          </p>
          {/* button div */}
          <div className="mt-8 flex gap-4 items-center justify-center">
            <Link to="/account/signup" className="btn bg-blue-500 text-white hover:bg-blue-600 p-6 rounded-md hover:rounded-full transition-all duration-300">
              New Patient
            </Link>
            <Link to="/account/signin" className="btn border-blue-500 text-blue-500 bg-transparent p-6 rounded-md hover:bg-blue-200 hover:text-blue-600">
              Login to Clinicare
            </Link>
          </div>
        </div>
        {/* hero img */}
        <div className="container mx-auto px-4  mt-10 md:w-[70%] md:h-[500px]">
          <img
            src="/clinicare-dashboard.png"
            alt="ipad dashboard "
            className="h-full w-full rounded-xl "
          />
        </div>
      </div>
      {/* Every user */}
      <div className="container mx-auto py-5 px-4 my-10">
        <div className="w-[1250px] px-85">
          <h1 className="text-xl md:text-2xl font-bold text-center">
            Key Features to Simplify Hospital Management
          </h1>
          <p className="text-center text-sm mt-3">
            Comprehensive tools designed to enhance efficiency, improve patient
            care, and streamline hospital operations
          </p>
        </div>
        {/* user column */}
        <div className="grid grid-cols-3 px-20 mt-8 gap-4 lg:gap-8">
          <div className="border rounded-sm p-6">
            <div className="bg-[#D5E2FF] rounded-4xl p-2 w-[35px]">
              <RiCalendarScheduleLine size={20} className="text-blue-500" />
            </div>
            <h1 className="pt-3">Appointment Scheduling</h1>
            <p className="text-sm pt-3">
              Let patients book and reschedule appointments easily online with
              real-time availability and automated confirmations
            </p>
          </div>
          <div className="border rounded-sm p-4">
            <div className="bg-[#FFD7FF] rounded-4xl p-2 w-[35px]">
              <RiUserHeartLine size={20} className="text-pink-500" />
            </div>
            <h1 className="pt-3">Doctor & Department Management</h1>
            <p className="text-sm pt-3">
              Manage staff availability, departmental organization, and resource
              allocation efficiently.
            </p>
          </div>
          <div className="border rounded-sm p-4">
            <div className="bg-[#FFD7FF] rounded-4xl p-2 w-[35px]">
              <RiUserHeartLine size={20} className="text-pink-500" />
            </div>
            <h1 className="pt-3">Analytics Dashboard</h1>
            <p className="text-sm pt-3">
              Get real-time insights into bookings, patients visits, revenue,
              and operational performance
            </p>
          </div>
          <div className="border rounded-sm p-4">
            <div className="bg-[#FFE2E2] rounded-4xl p-2 w-[35px]">
              <RiFileList2Line size={20} className="text-red-500" />
            </div>
            <h1 className="pt-3">Billing & Invoicing</h1>
            <p className="text-sm pt-3">
              Get invoices, track payments, and integrate with insurance
              providers seamlessly.
            </p>
          </div>
          <div className="border rounded-sm p-4">
            <div className="bg-[#FFEFD2] rounded-4xl p-2 w-[35px]">
              <RiNotification2Line size={20} className="text-orange-500" />
            </div>
            <h1 className="pt-3">Automated Reminders</h1>
            <p className="text-sm pt-3">
              Send SMS and email alerts for appointments, follow-ups, and
              medication reminders automatically.
            </p>
          </div>
          <div className="border rounded-sm p-4">
            <div className="bg-[#EBD7FF] rounded-4xl p-2 w-[35px]">
              <RiFileTextLine size={20} className="text-purple-500" />
            </div>
            <h1 className="pt-3">Electronic Medical Records</h1>
            <p className="text-sm pt-3">
              Store, access and update patient records securely with
              comprehensive digital health documentation
            </p>
          </div>
        </div>
        {/* how it works */}
        <div className="w-[1250px] px-90 mt-25">
          <h1 className="text-xl md:text-2xl font-bold text-center">
            How it Works
          </h1>
          <p className="text-center text-sm text-black mt-3 md:text-xl">
            Simple steps to transform your hospital management and improve
            patient experience
          </p>
        </div>
        {/* how it works column */}
        <div className="grid grid-cols-2 px-20 mt-8 gap-4 lg:gap-8">
          <div className="border-r">
            <div className="pt-10 w-[400px]">
              <div className="flex gap-3 items-center">
                <div className="bg-blue-700 text-white rounded-4xl p-1 w-[30px] h-[30px] flex items-center justify-center text-xl">
                  1
                </div>
                <p className="text-xl font-semibold mb-2">Sign Up and Set Up Your Hospital Profile</p>
              </div>
              <p className="text-zinc-800 mb-4">
                Add departments, doctors, rooms, and schedules to create a
                comprehensive hospital management system tailored to your
                facility
              </p>
            </div>
          </div>
          <div className="">
            <div className="pt-4">
              <img src="/image1.jpeg" alt="" className="w-[450px] h-[150px]" />
            </div>
          </div>
          <div className="border-r">
            <div>
              <img src="/image2.jpeg" alt="" className="w-[450px] h-[150px]" />
            </div>
          </div>
          <div className="pt-10 w-[400px]">
            <div className="flex gap-3 items-center">
              <div className="bg-blue-700 text-white rounded-4xl p-1 w-[30px] h-[30px] flex items-center justify-center text-xl">
                2
              </div>
              <p className="text-xl font-semibold mb-2">Enable Online Booking</p>
            </div>
            <p className="text-zinc-800 mb-4">
              Patient can view doctor availability and schedule appointments
              online through an intuitive booking interface available 24/7.
            </p>
          </div>
          <div className="border-r">
            <div className="pt-10 w-[400px]">
              <div className="flex gap-3 items-center">
                <div className="bg-blue-700 text-white rounded-4xl p-1 w-[30px] h-[30px] flex items-center justify-center text-xl">
                  3
                </div>
                <p className="text-xl font-semibold mb-2">Manage Appointments And Record</p>
              </div>
              <p className="text-zinc-800 mb-4">
                Hospital staff can efficiently manage patient queues, update
                medical records, and send automated reminders from 0 centralized
                dashboard.
              </p>
            </div>
          </div>
          <div className="">
            <div className="pt-4">
              <img src="/image-3.jpeg" alt="" className="w-[450px] h-[150px]" />
            </div>
          </div>
          <div className="border-r">
            <div>
              <img src="/image4.jpeg" alt="" className="w-[450px] h-[150px]" />
            </div>
          </div>
          <div className="pt-10 w-[400px]">
            <div className="flex gap-3 items-center">
              <div className="bg-blue-700 text-white rounded-4xl p-1 w-[30px] h-[30px] flex items-center justify-center text-xl">
                4
              </div>
              <p className="text-xl font-semibold mb-2">Track Everything In One Dashboard</p>
            </div>
            <p className="text-zinc-800 mb-4">
              View comprehensive analytics including appointments, patient data,
              revenue metrics, and performance insights to optimize hospital
              operations.
            </p>
          </div>
        </div>

        {/*  */}
        <div className="my-20 py-5 px-4 bg-blue-500">
          <div className="container mx-auto grid grid-cols-13 gap-4 lg:gap-9">
            {/* hospital */}
            <div className="flex flex-col justify-center items-center text-white p-4 h-[100px] md:h-[200px] text-center col-span-12 md:col-span-3">
              <h1 className="text-4xl font-bold pb-2">100+</h1>
              <p>Hospital</p>
            </div>
            {/* Healthcare */}
            <div className="flex flex-col justify-center items-center text-white p-4 h-[100px] md:h-[200px] text-center col-span-12 md:col-span-3">
              <h1 className="text-4xl font-bold pb-2">1000+</h1>
              <p>Healthcare Professionals</p>
            </div>
            {/* patients served */}
            <div className="flex flex-col justify-center items-center text-white p-4 h-[100px] md:h-[200px] text-center col-span-12 md:col-span-3">
              <h1 className="text-4xl font-bold pb-2">1M+</h1>
              <p>patients Served</p>
            </div>
            {/* System Uptime */}
            <div className="flex flex-col justify-center items-center text-white p-4 h-[100px] md:h-[200px] text-center col-span-12 md:col-span-3">
              <h1 className="text-4xl font-bold pb-2">99.9%</h1>
              <p>System Uptime</p>
            </div>
          </div>
        </div>
       
      </div>
    </div>
  );
}