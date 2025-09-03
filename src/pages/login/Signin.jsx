import { RiEyeLine, RiEyeOffLine, RiUser4Fill } from "@remixicon/react";
import { Link, useNavigate } from "react-router";
import { useState } from "react";
import { validateSignInSchema } from "@/utils/dataSchema";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import useMetaArgs from "@/hooks/useMeta";
import { useMutation } from "@tanstack/react-query";
import { loginUser } from "@/api/auth";
import { toast } from "sonner";
import ErrorAlert from "@/components/ErrorAlert";
import { useAuth } from "@/contextStore";

export default function Login() {
  useMetaArgs({
    title: "Login-Clincare",
    description: "Welcome to your clinicare user",
    keywords: "Health, Login, Clinic, Hospital",
  });
  const [isVisible, setIsVisible] = useState(false);
  const [error, setError] = useState(null)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(validateSignInSchema),
  });

  const togglePassword = () => {
    setIsVisible((prev) => !prev);
  };

  const { setAccessToken, user } = useAuth();
  const navigate = useNavigate();
  const mutation = useMutation({
    mutationFn: loginUser,
    onSuccess: (response) => {
      //what you want to do if api call is a success
      
      toast.success(response?.data?.message || "Registration successful");
      setAccessToken(response?.data?.data?.accessToken);
      if (!user?.isVerified) {
        navigate("/verify-account")
      }
      //save accessToken
    },
    onError: (error) => {
     import.meta.env.DEV && console.log(error);
      setError(error?.response?.data?.message || "Registration failed");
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
              <RiUser4Fill size={36} className="text-blue-500 p-2" />
            </div>
            <h1 className="text-2xl font-bold">Welcome Back</h1>
            <p className="text-gray-600 text-base text-center">
              Glad to see you again. Log in to your account
            </p>
            {error && <ErrorAlert error={error}/>}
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
          <div>
            <fieldset className="fieldset relative">
              <label className="label  text-zinc-800 font-bold">Password</label>
              <input
                type={isVisible ? "text" : "password"}
                className="input w-full "
                placeholder="Password"
                {...register("password")}
              />
              <button
                type="button"
                className="absolute inset-y-0 top-6 right-2 border-0 cursor-pointer"
                onClick={togglePassword}
              >
                {isVisible ? "Show" : "Hide"}
              </button>
            </fieldset>
            {errors.password?.message && (
              <span className="text-xs text-red-500">
                {errors.password?.message}
              </span>
            )}
          </div>
          <Link
            to={"/account/ForgetPassword"}
            className="text-blue-500 font-bold text-sm py-2"
          >
            Forgot Password?
          </Link>
          <button
            type="submit"
            disabled={isSubmitting || mutation.isPending}
            className="btn bg-blue-500 mt-4 text-white "
          >
            {isSubmitting || mutation.isPending ? "Signing In..." : "Sign In"}
          </button>
          <p className="text-sm text-center text-gray-600 py-2 ">
            Don't have an account?{" "}
            <Link to={"/account/signup"} className="text-blue-500 font-bold ">
              Sign up
            </Link>
          </p>
        </fieldset>
      </form>
    </div>
  );
}