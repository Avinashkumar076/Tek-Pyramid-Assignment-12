import React, { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle,
} from "lucide-react";

const registerSchema = Yup.object({
  fullname: Yup.string()
    .min(2, "Full name must be at least 2 characters")
    .max(60, "Full name is too long")
    .required("Full name is required"),
  email: Yup.string()
    .email("Enter a valid email address")
    .required("Email is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password"), null], "Passwords do not match")
    .required("Please confirm your password"),
});

export default function Register() {
  const navigate = useNavigate();
  const [showPwd, setShowPwd] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [apiError, setApiError] = useState("");
  const [success, setSuccess] = useState("");

  const formik = useFormik({
    initialValues: {
      fullname: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    validationSchema: registerSchema,

    onSubmit: async (values, { setSubmitting, resetForm }) => {
      setApiError("");
      setSuccess("");
      try {
        const res = await fetch("http://localhost:8000/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: values.fullname,
            email: values.email,
            password: values.password,
          }),
        });

        const data = await res.json();

        if (!res.ok) {
          setApiError(
            data?.message ||
            "Registration failed. Email may already be in use."
          );
          return;
        }

        setSuccess("Account created! Redirecting to login…");
        resetForm();
        setTimeout(() => navigate("/login"), 1800);
      } catch {
        setApiError("Cannot reach the server. Please check your connection.");
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-950 via-gray-900 to-black text-white px-4">


      <div className="w-full max-w-md p-8 rounded-3xl bg-white/5 backdrop-blur-2xl border border-white/10 shadow-2xl">


        <div className="flex items-center gap-2 justify-center mb-6">
          <span className="text-xl">⚡</span>
          <span className="text-lg font-semibold">BroCode</span>
        </div>


        <h1 className="text-2xl font-semibold text-center">
          Create account
        </h1>
        <p className="text-sm text-gray-400 text-center mt-1 mb-6">
          Join us — it takes less than a minute
        </p>


        {apiError && (
          <div className="flex items-center gap-2 bg-red-500/10 text-red-400 border border-red-500/20 px-3 py-2 rounded-lg text-sm mb-4">
            <AlertCircle className="w-4 h-4" />
            {apiError}
          </div>
        )}

        {success && (
          <div className="flex items-center gap-2 bg-green-500/10 text-green-400 border border-green-500/20 px-3 py-2 rounded-lg text-sm mb-4">
            <CheckCircle className="w-4 h-4" />
            {success}
          </div>
        )}

        <form onSubmit={formik.handleSubmit} noValidate className="space-y-4">


          <div>
            <label className="text-sm text-gray-300">Full name</label>
            <div className="mt-1 flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/10 focus-within:border-indigo-500">
              <User className="w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Jane Doe"
                className="bg-transparent outline-none text-sm w-full"
                {...formik.getFieldProps("fullname")}
              />
            </div>
            {formik.touched.fullname && formik.errors.fullname && (
              <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {formik.errors.fullname}
              </p>
            )}
          </div>


          <div>
            <label className="text-sm text-gray-300">Email</label>
            <div className="mt-1 flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/10 focus-within:border-indigo-500">
              <Mail className="w-4 h-4 text-gray-400" />
              <input
                type="email"
                placeholder="you@example.com"
                className="bg-transparent outline-none text-sm w-full"
                {...formik.getFieldProps("email")}
              />
            </div>
            {formik.touched.email && formik.errors.email && (
              <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {formik.errors.email}
              </p>
            )}
          </div>


          <div>
            <label className="text-sm text-gray-300">Password</label>
            <div className="mt-1 flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/10 focus-within:border-indigo-500">
              <Lock className="w-4 h-4 text-gray-400" />
              <input
                type={showPwd ? "text" : "password"}
                placeholder="Min. 6 characters"
                className="bg-transparent outline-none text-sm w-full"
                {...formik.getFieldProps("password")}
              />
              <button
                type="button"
                onClick={() => setShowPwd((v) => !v)}
              >
                {showPwd ? (
                  <EyeOff className="w-4 h-4 text-gray-400" />
                ) : (
                  <Eye className="w-4 h-4 text-gray-400" />
                )}
              </button>
            </div>
            {formik.touched.password && formik.errors.password && (
              <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {formik.errors.password}
              </p>
            )}
          </div>


          <div>
            <label className="text-sm text-gray-300">Confirm password</label>
            <div className="mt-1 flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/10 focus-within:border-indigo-500">
              <Lock className="w-4 h-4 text-gray-400" />
              <input
                type={showConfirm ? "text" : "password"}
                placeholder="Repeat your password"
                className="bg-transparent outline-none text-sm w-full"
                {...formik.getFieldProps("confirmPassword")}
              />
              <button
                type="button"
                onClick={() => setShowConfirm((v) => !v)}
              >
                {showConfirm ? (
                  <EyeOff className="w-4 h-4 text-gray-400" />
                ) : (
                  <Eye className="w-4 h-4 text-gray-400" />
                )}
              </button>
            </div>
            {formik.touched.confirmPassword &&
              formik.errors.confirmPassword && (
                <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  {formik.errors.confirmPassword}
                </p>
              )}
          </div>


          <button
            type="submit"
            disabled={formik.isSubmitting}
            className="w-full py-2.5 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 hover:opacity-90 transition font-medium mt-2"
          >
            {formik.isSubmitting ? "Creating account..." : "Create account"}
          </button>
        </form>


        <p className="text-sm text-gray-400 text-center mt-6">
          Already have an account?{" "}
          <button
            onClick={() => navigate("/login")}
            className="text-indigo-400 hover:underline"
          >
            Sign in
          </button>
        </p>
      </div>
    </div>
  );
}
