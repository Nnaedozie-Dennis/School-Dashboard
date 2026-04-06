"use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const supabase = createClient();

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    if (error) alert(error.message);
    else setSent(true);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white p-10 rounded-3xl shadow-xl w-full max-w-md">
        <h1 className="text-4xl font-bold text-center mb-8">Reset Password</h1>
        {!sent ? (
          <form onSubmit={handleReset}>
            <input
              type="email"
              placeholder="Your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-6 py-4 border rounded-3xl mb-6"
            />
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-4 rounded-3xl font-semibold"
            >
              Send Reset Link
            </button>
          </form>
        ) : (
          <div className="text-center py-10 text-green-600 font-medium">
            Check your email for the reset link!
          </div>
        )}
      </div>
    </div>
  );
}
