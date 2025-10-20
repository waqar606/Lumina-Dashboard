import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Eye, EyeOff } from "lucide-react";
import { MessageCircle, Mic, User } from "lucide-react";
import background from "@/images/background.png";
import bot from "@/images/Bot.png";

const SignIn = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [usernameOrEmail, setUsernameOrEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();

    if (!usernameOrEmail.trim() || !password.trim()) {
      setError("Please enter both your username/email and password.");
      return; // Stop the sign-in process
    }

    // 3. Clear any previous errors on successful validation
    setError("");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-cover bg-center flex" style={{ backgroundImage: `url(${background})` }}>
      {/* Left Side - Bot Illustration (omitted for brevity) */}
      <div className="hidden lg:flex lg:w-[65%] items-center justify-center p-12 relative overflow-hidden">
        {/* ... Bot illustration code ... */}
        <div className="relative z-10 flex flex-col items-center">
          <div className="relative">
            {/* Floating icons - repositioned to match design */}
            <div className="absolute -top-12 -left-24 w-20 h-20 bg-[#29db07] rounded-3xl flex items-center justify-center animate-float shadow-2xl shadow-[#29db07]/50">
              <MessageCircle className="w-12 h-12 text-black" />
            </div>
            <div
              className="absolute -top-16 -right-16 w-20 h-20 bg-[#29db07] rounded-3xl flex items-center justify-center animate-float shadow-2xl shadow-[#29db07]/50"
              style={{ animationDelay: "0.5s" }}
            >
              <Mic className="w-12 h-12 text-black" />
            </div>
            <div
              className="absolute top-28 -right-24 w-20 h-20 bg-[#29db07] rounded-3xl flex items-center justify-center animate-float shadow-2xl shadow-[#29db07]/50"
              style={{ animationDelay: "1s" }}
            >
              <User className="w-12 h-12 text-black" />
            </div>
            {/* Bot avatar */}
            <div className="flex items-center justify-center">
            <img src={bot} alt="Bot" className="w-80 h-80" />
            </div>

            {/* Bot message - positioned to touch robot bottom */}
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-[140%]">
              <div className="bg-[#000008] text-white px-8 py-4 rounded-full shadow-2xl border-2 border-[#0088ff]">
                <p className="text-lg font-medium text-start">
                  How can I help you?...
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Sign In Form */}
      <div className="w-full lg:w-[35%] flex items-center justify-center px-8 py-12 lg:px-16 lg:py-16 bg-black/40 backdrop-blur-sm">
        <div className="w-full max-w-md space-y-6 px-4">
          {/* Logo (omitted for brevity) */}
          <div className="flex justify-center mb-6">
            <div className="flex items-center gap-2">
              <img src="logo.png" alt="" className="h-50" />
            </div>
          </div>

          {/* Sign In Header (omitted for brevity) */}
          <div className="text-center mb-2">
            <h1 className="text-3xl font-medium text-white mb-6">Sign in</h1>
            <p className="text-gray-300 text-sm leading-relaxed px-2">
              There are many variations of passages of Lorem Ipsum available,
              but the majority have suffered alteration
            </p>
          </div>
          
          {/* Validation Error Message */}
          {error && (
            <p className="text-red-400 text-sm text-center font-medium">{error}</p>
          )}

          {/* Form */}
          <form onSubmit={handleSignIn} className="space-y-6 pt-6">
            <div>
              <Input
                type="text"
                placeholder="User name/Email*"
                // 5. Connect to state
                value={usernameOrEmail}
                onChange={(e) => setUsernameOrEmail(e.target.value)}
                className="bg-[#1a1a1a] border-[#333] text-white placeholder:text-gray-500 h-14 rounded-full px-6 focus:border-[#00ff88] focus:ring-1 focus:ring-[#00ff88]"
              />
            </div>

            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="Password*"
                // 5. Connect to state
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-[#1a1a1a] border-[#333] text-white placeholder:text-gray-500 h-14 rounded-full px-6 pr-14 focus:border-[#00ff88] focus:ring-1 focus:ring-[#00ff88]"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-2">
                <Checkbox
                  id="remember"
                  className="border-gray-500 data-[state=checked]:bg-[#00ff88] data-[state=checked]:border-[#00ff88]"
                />
                <label
                  htmlFor="remember"
                  className="text-sm text-white cursor-pointer"
                >
                  Remember me?
                </label>
              </div>
              <a
                href="#"
                className="text-sm text-white hover:text-[#00ff88] transition-colors underline"
              >
                Forgot Password?
              </a>
            </div>

            <Button
              type="submit"
              className="w-full h-14 bg-[#29db07] hover:bg-[#05b002] text-black font-semibold text-base rounded-full mt-8"
            >
              Sign In
            </Button>

            <div className="text-center pt-4">
              <span className="text-sm text-white">
                Don't have an account?{" "}
                <a
                  href="#"
                  className="text-white hover:text-[#00ff88] transition-colors underline font-medium"
                >
                  Sign up now
                </a>
              </span>
            </div>
          </form>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default SignIn;
