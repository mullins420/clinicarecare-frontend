import UploadImage from "@/features/settings/UploadImage";
import ErrorAlert from "@/components/ErrorAlert";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useAuth } from "@/contextStore";
import { formatDate } from "@/utils/constants";
import { validateUserSchema } from "@/utils/dataSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient, useMutation } from "@tanstack/react-query";
import { updateUserProfile } from "@/api/auth";
import { toast } from "sonner";
import DeleteAccount from "@/features/DeleteAccount";

export default function Account() {
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(validateUserSchema),
  });
  const { user, accessToken } = useAuth();
  const queryClient = useQueryClient();

  useEffect(() => {
    if (user) {
      setValue("fullname", user.fullname);
      setValue("email", user.email);
      setValue("phone", user.phone || "");
      setValue("dateOfBirth", formatDate(user.dateOfBirth || "", " input"));
    }
  }, [user, setValue]);
  const mutation = useMutation({
    mutationFn: updateUserProfile,
    onSuccess: async (response) => {
      if (response.status === 200) {
        toast.success(response?.data?.message);
        queryClient.invalidateQueries({ queryKey: ["auth_user"] });
      }
    },
    onError: (error) => {
     import.meta.env.DEV && console.log(error);
      setError(error?.response?.data?.message || "Error updating your profile");
    },
  });

  const onSubmit = async (userData) => {
    mutation.mutate({ userData, accessToken });
  };

  // Handler for delete account button
  const handleDeleteAccount = (e) => {
    e.preventDefault();
    setShowModal(true);
  };

  const handleConfirmDelete = () => {
    setShowModal(false);
    setError("Account deletion is not implemented yet.");
    // Place actual delete logic here
  };

  const handleCancelDelete = () => {
    setShowModal(false);
  };

  return (
    <div className="space-y-6 px-4 sm:px-8 max-w-2xl mx-auto">
      <h1 className="font-bold text-2xl border-b border-gray-300 pb-2">
        Account
      </h1>
      <div className="flex flex-col items-center sm:items-start">
        <UploadImage />
      </div>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-4"
        id="/dashboard/settings/account"
      >
        {error && <ErrorAlert error={error} />}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* full name */}
          <div className="col-span-1">
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Full name</legend>
              <input
                type="text"
                className="input w-full"
                placeholder="Full name"
                {...register("fullname", { required: "Full name is required" })}
              />
            </fieldset>
            {errors.fullname?.message && (
              <span className="text-xs text-red-500">
                {errors.fullname?.message}
              </span>
            )}
          </div>
          {/* email */}
          <div className="col-span-1">
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Email</legend>
              <input
                type="email"
                className="input w-full"
                placeholder="Email"
                {...register("email", { required: "Email is required" })}
              />
            </fieldset>
            {errors.email?.message && (
              <span className="text-xs text-red-500">
                {errors.email?.message} n
              </span>
            )}
          </div>
          {/* phone */}
          <div className="col-span-1">
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Phone</legend>
              <input
                type="tel"
                className="input w-full"
                id="phone"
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
          <div className="col-span-1">
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Date of birth</legend>
              <input
                type="date"
                className="input w-full"
                id="dateOfBirth"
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
        </div>

        {/* <div className="mt-8 border-t pt-6">
          <h4 className="font-semibold text-red-600">Delete account</h4>
          <p className="text-sm text-gray-500 mt-1">
            When you delete your account, you lose access to medical history and
            appointments. We permanently delete your account and all associated
            data.
          </p>
          <button
            type="button"
            className="mt-3 px-4 py-2 bg-red-500 text-white rounded-md w-full sm:w-auto"
            onClick={handleDeleteAccount}
          >
            Delete Account
          </button>
        </div> */}
      </form>
      <DeleteAccount/>
      {/* {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-lg shadow-lg p-6 w-11/12 max-w-sm">
            <h2 className="text-lg font-semibold mb-2 text-red-600">
              Confirm Deletion
            </h2>
            <p className="mb-4 text-gray-700">
              Are you sure you want to delete your account? This action cannot
              be undone.
            </p>
            <div className="flex flex-col sm:flex-row gap-2">
              <button
                className="bg-red-500 text-white px-4 py-2 rounded-md flex-1"
                onClick={handleConfirmDelete}
              >
                Yes, Delete
              </button>
              <button
                className="bg-gray-200 text-gray-700 px-4 py-2 rounded-md flex-1"
                onClick={handleCancelDelete}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-blue-500 text-white font-bold border border-gray-300 p-2 rounded-md cursor-pointer w-[140px]"
                disabled={mutation.isPending}
              >
                {mutation.isPending ? "Saving..." : "Save"}
              </button>
            </div>
          </div>
        </div>
      )} */}
      {error && <ErrorAlert message={error} />}
    </div>
  );
}
