import { RiEyeLine, RiEyeOffLine, RiLockFill } from "@remixicon/react";
import { Link } from "react-router";
import { useState } from "react";
import { forgotPasswordSchema } from "@/utils/dataSchema";
import { useForm } from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod"
import useMetaArgs from "@/hooks/useMeta";
import { toast } from "sonner";
import { useMutation } from "@tanstack/react-query";
import ErrorAlert from "@/components/ErrorAlert";
import { forgetPassword } from "@/api/auth";

export default function ForgotPassword() {
  useMetaArgs({
    title: "Login-Clincare",
    description: "Welcome to your clinicare user",
    keywords: "Health, Login, Clinic, Hospital",
  });
 
   const [error, setError] = useState(null)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const mutation = useMutation({
      mutationFn: forgetPassword,
      onSuccess: (response) => {
     toast.success(response?.data?.message || "Password reset link sent");
       
       },
      onError: (error) => {
       import.meta.env.DEV && console.log(error);
        setError(
          error?.response?.data?.message || "Failed to send password link");
      },
    });



  const onSubmit = (data) => {
   mutation.mutate(data);
  };

  return (
    <div className="bg-white border-base-300 rounded-2xl w-full max-w-sm border p-6 flex justify-center ">
      <form onSubmit={handleSubmit(onSubmit)}>
        <fieldset className="fieldset">
          <div className="flex flex-col justify-center items-center gap-2">
            <div className="border rounded-full h-10 w-10 border-blue-500 shadow-lg">
              <RiLockFill size={36} className="text-blue-500 p-2 rounded-full" />
            </div>
            <h1 className="text-2xl font-bold">Forgot Password?</h1>
            <p className="text-gray-600 text-base text-center">
              Enter your email address and we'll send you a code to reset your password.
              {error && <ErrorAlert error={error}/>}
            </p>
          </div>
          <div>
            <label className="label text-zinc-800 font-bold">Email</label>
            <input
              type="email"
              className="input w-full"
              placeholder="Email"
              {...register("email")}
            />
            {errors.email?.message && (
              <span className="text-xs text-red-500">
                {errors.email?.message}
              </span>
            )}
          </div>
          <button
            type="submit"
            disabled={isSubmitting || mutation.isPending}
            className="btn bg-blue-500 mt-4 text-white "
          >
            {isSubmitting ? "Sending..." : "Send Reset Token"}
          </button>
          <p className="text-sm text-center text-gray-600 py-2 ">
            Don't have an account?{" "}
            <Link to="/account/signup" className="text-blue-500 font-bold ">
              Sign up
            </Link>
          </p>
        </fieldset>
      </form>
    </div>
  );
}