import useMetaArgs from "@/hooks/useMeta";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useEffect, useMemo, useState } from "react";
import { bloodGroup, formatDate } from "@/utils/constants";
import { useAuth } from "@/contextStore";
import { validatePatientSchema } from "@/utils/dataSchema";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import ErrorAlert from "@/components/ErrorAlert";
import { toast } from "sonner";
import { registerPatient } from "@/api/patients";
import { useNavigate } from "react-router";

export default function PatientOnboardForm() {
  useMetaArgs({
    title: "Patient Onboard - Clincare",
    description: "Complete your patient profile",
    keywords: "Health, Register, Clinic, Hospital",
  });
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(validatePatientSchema),
  });
  const { user, accessToken } = useAuth();
  const [currentStep, setCurrentStep] = useState(
    user?.isCompletedOnboard ? 3 : 1
  );
  const [error, setError] = useState(null);


  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [field, setField] = useState(false);
  const gender = ["male", "female", "other"];
  const bloodGroupOptions = Object.entries(bloodGroup).map(([key, value]) => ({
    name: key,
    id: value,
  }));

  useEffect(() => {
    if (user) {
      setValue("fullname", user.fullname);
      setValue("email", user.email);
      setValue("phone", user.phone || "");
      setValue("dateOfBirth", formatDate(user.dateOfBirth || "", " input"));
    }
  }, [user, setValue]);

  const requiredFields1 = useMemo(
    () => ["fullname", "email", "phone", "dateOfBirth", "gender", "bloodGroup"],
    []
  );
  const requiredFields2 = useMemo(
    () => [
      "address",
      "emergencyContact",
      "emergencyContactPhone",
      "emergencyContactRelationship",
    ],
    []
  );
  const formValues = watch();

  useEffect(() => {
    const currentRequiredFields =
      currentStep === 1 ? requiredFields1 : requiredFields2;
    const hasEmptyFields = currentRequiredFields.some(
      (field) => !formValues[field] || formValues[field] === ""
    );
    const hasErrors = currentRequiredFields.some((field) => errors[field]);
    setField(hasEmptyFields || hasErrors);
  }, [formValues, errors, currentStep, requiredFields1, requiredFields2]);

  const mutation = useMutation({
    mutationFn: registerPatient,
    onSuccess: (response) => {
      if (response.status === 201) {
        toast.success(response?.data?.message);
        //clear old user data
        queryClient.invalidateQueries({ queryKey: ["auth_user"] });
      }
    },
    onError: (error) => {
      import.meta.env.DEV && (error);
      setError(
        error?.response?.data?.message || "Error registering your details"
      );
    },
  });

  const handleStep = () => {
    if (currentStep === 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setCurrentStep(currentStep - 1);
    }
  };

  const onSubmit = async (formData) => {
    mutation.mutate({ formData, accessToken });
  };

  return (
    <>
      <h1 className="font-bold text-xl md:text-2xl">Patient Onboard</h1>
      <div className=" bg-white border-base-300 rounded-3xl border p-4 max-w-[600px] flex flex-col justify-center gap-2 shadow-lg">
        <h1 className="text-center md:pb-5 ">
          Hello <span className="font-bold">{user?.fullname}</span>, Please
          complete your patient profile
        </h1>
        {error && <ErrorAlert error={error} />}
        <ul className="steps">
          <li
            className={`step w-full ${currentStep === 1 ? "step-primary" : ""}`}
          >
            Details
          </li>
          <li
            className={`step w-full ${currentStep === 2 ? "step-primary" : ""}`}
          >
            Contacts
          </li>
          <li
            className={`step w-full ${currentStep === 3 ? "step-primary" : ""}`}
          >
            Save
          </li>
        </ul>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="md:grid grid-cols-12 gap-4"
        >
          {currentStep === 1 && (
            <>
              {/* full name */}
              <div className="col-span-6">
                <fieldset className="fieldset">
                  <legend className="fieldset-legend">Full name</legend>

                  <input
                    type="text"
                    className="input"
                    placeholder="Full name"
                    {...register("fullname")}
                  />
                </fieldset>
                {errors.fullname?.message && (
                  <span className="text-xs text-red-500">
                    {errors.fullname?.message}
                  </span>
                )}
              </div>
              {/* email */}
              <div className="col-span-6">
                <fieldset className="fieldset">
                  <legend className="fieldset-legend">Email</legend>
                  <input
                    type="email"
                    className="input"
                    placeholder="Email"
                    {...register("email")}
                  />
                </fieldset>
                {errors.email?.message && (
                  <span className="text-xs text-red-500">
                    {errors.email?.message}
                  </span>
                )}
              </div>
              {/* phone */}
              <div className="col-span-6">
                <fieldset className="fieldset">
                  <legend className="fieldset-legend">Phone</legend>
                  <input
                    type="tel"
                    className="input"
                    placeholder="Phone"
                    {...register("phone")}
                  />
                </fieldset>
                {errors.phone?.message && (
                  <span className="text-xs text-red-500">
                    {errors.phone?.message}
                  </span>
                )}
              </div>
              {/* date of birth */}
              <div className="md:col-span-6">
                <fieldset className="fieldset col-span-6">
                  <legend className="fieldset-legend">Date of birth</legend>
                  <input
                    type="date"
                    className="input"
                    placeholder="dd/mm/yyyy"
                    {...register("dateOfBirth")}
                  />
                </fieldset>
                {errors.dateOfBirth?.message && (
                  <span className="text-xs text-red-500">
                    {errors.dateOfBirth?.message}
                  </span>
                )}
              </div>
              {/* Gender */}
              <div className="md:col-span-6">
                <fieldset className="fieldset">
                  <legend className="fieldset-legend">Gender</legend>
                  <select
                    defaultValue={""}
                    className="select capitalize w-full"
                    name="gender"
                    {...register("gender")}
                    disabled={isSubmitting}
                  >
                    <option value="">Select Gender</option>
                    {gender?.map((option, index) => (
                      <option key={index} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </fieldset>
                {errors.gender?.message && (
                  <span className="text-xs text-red-500">
                    {errors.gender?.message}
                  </span>
                )}
              </div>
              {/* blood group */}
              <div className="md:col-span-6">
                <fieldset className="fieldset">
                  <legend className="fieldset-legend">Blood Group</legend>
                  <select
                    defaultValue={""}
                    className="select capitalize w-full"
                    name="bloodGroup"
                    {...register("bloodGroup")}
                    disabled={isSubmitting}
                  >
                    <option value={""}>Select Blood Group</option>
                    {bloodGroupOptions?.map((option, index) => (
                      <option key={index} value={option.id}>
                        {option.name}
                      </option>
                    ))}
                  </select>
                </fieldset>
                {errors.bloodGroup?.message && (
                  <span className="text-xs text-red-500">
                    {errors.bloodGroup?.message}
                  </span>
                )}
              </div>
            </>
          )}
          {currentStep === 2 && (
            <>
              {/* address */}
              <div className="col-span-12">
                <fieldset className="fieldset">
                  <legend className="fieldset-legend">Address</legend>
                  <input
                    type="text"
                    className="input w-full"
                    placeholder="Address"
                    {...register("address")}
                  />
                </fieldset>
                {errors.address?.message && (
                  <span className="text-xs text-red-500">
                    {errors.address?.message}
                  </span>
                )}
              </div>
              {/* emergency contact */}
              <div className="col-span-6">
                <fieldset className="fieldset">
                  <legend className="fieldset-legend">Emergency contact</legend>
                  <input
                    type="text"
                    className="input"
                    placeholder="Emergency contact name"
                    {...register("emergencyContact")}
                  />
                </fieldset>
                {errors.emergencyContact?.message && (
                  <span className="text-xs text-red-500">
                    {errors.emergencyContact?.message}
                  </span>
                )}
              </div>
              {/* emergency phone */}
              <div className="col-span-6">
                <fieldset className="fieldset">
                  <legend className="fieldset-legend">
                    Emergency contact phone
                  </legend>
                  <input
                    type="tel"
                    className="input"
                    placeholder="Emergency contact phone"
                    {...register("emergencyContactPhone")}
                  />
                </fieldset>
                {errors.emergencyContactPhone?.message && (
                  <span className="text-xs text-red-500">
                    {errors.emergencyContactPhone?.message}
                  </span>
                )}
              </div>
              {/* emergency relationship */}
              <div className="col-span-6">
                <fieldset className="fieldset">
                  <legend className="fieldset-legend">
                    Emergency contact relationship
                  </legend>
                  <input
                    type="text"
                    className="input"
                    placeholder="Emergency contact relationship (sister, brother, etc)"
                    {...register("emergencyContactRelationship")}
                  />
                </fieldset>
                {errors.emergencyContactRelationship?.message && (
                  <span className="text-xs text-red-500">
                    {errors.emergencyContactRelationship?.message}
                  </span>
                )}
              </div>
            </>
          )}
          {currentStep === 3 && (
            <div className="md:col-span-12 p-4 text-center">
              <img
                src="/Success.svg"
                alt="success"
                className="w-full h-[200px]"
              />
              <h1 className="text-2xl font-bold">Congratulations!</h1>
              <p className="text-gray-600">"Your successfully."</p>
              <button
                className="btn my-4 bg-blue-500 hover:bg-blue-600 text-white cursor-pointer"
                size="lg"
                onClick={() => navigate("/dashboard", { replace: true })}
              >
                Continue to dashboard
              </button>
            </div>
          )}
          {/* button */}
          <div className="col-span-12 flex mt-5 md:mt-0 md:justify-end">
            {/* <button
              className="btn bg-blue-500 w-full md:w-40 hover:bg-blue-600 text-white rounded-lg"
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Saving..." : "Save"}
            </button> */}
            {currentStep === 1 && (
              <button
                className="btn bg-zinc-800 font-bold text-white w-[140px] cursor-pointer"
                onClick={handleStep}
                disabled={field}
              >
                Next
              </button>
            )}
            {currentStep === 2 && (
              <div className="flex justify-end gap-4">
                <button onClick={handleStep}>Previous</button>
                <button
                  className="btn bg-blue-500 w-full md:w-40 hover:bg-blue-600 text-white rounded-lg"
                  type="submit"
                  disabled={mutation.isPending || field}
                >
                  {mutation.isPending ? "Saving..." : "Save"}
                </button>
              </div>
            )}
          </div>
        </form>
      </div>
    </>
  );
}
