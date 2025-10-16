import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Eye, EyeOff } from "lucide-react";

const SignIn = () => {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/");
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-background via-background to-primary/5 flex">
      {/* Left Side - Bot Illustration */}
      <div className="hidden lg:flex lg:w-[80%] items-center justify-center p-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-info/10"></div>
        
        {/* Decorative elements */}
        <div className="absolute top-20 left-20 w-32 h-32 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-40 h-40 bg-info/5 rounded-full blur-3xl"></div>
        
        {/* Bot illustration */}
        <div className="relative z-10 flex flex-col items-center">
          <div className="relative mb-8">
            {/* Floating icons */}
            <div className="absolute -top-12 -left-12 w-16 h-16 bg-primary rounded-2xl flex items-center justify-center animate-float shadow-lg shadow-primary/50">
              <span className="text-2xl">💬</span>
            </div>
            <div className="absolute -top-8 -right-16 w-16 h-16 bg-primary rounded-2xl flex items-center justify-center animate-float shadow-lg shadow-primary/50" style={{ animationDelay: "0.5s" }}>
              <span className="text-2xl">🎤</span>
            </div>
            <div className="absolute -bottom-8 -left-16 w-16 h-16 bg-primary rounded-2xl flex items-center justify-center animate-float shadow-lg shadow-primary/50" style={{ animationDelay: "1s" }}>
              <span className="text-2xl">👤</span>
            </div>

            {/* Bot avatar */}
            <div className="flex items-center justify-center">
              {/* <div className="text-8xl">🤖</div> */}
              <img src="Bot.png" alt="" className="w-60 h-60"/>
            </div>
          </div>

          {/* Bot message */}
          <div className="bg-gradient-to-r from-info/90 to-primary/90 text-black px-8 py-4 rounded-full shadow-xl border border-primary/20">
            <p className="text-lg font-medium">How can I help you?...</p>
          </div>
        </div>
      </div>

      {/* Right Side - Sign In Form */}
      <div className="w-full lg:w-[30%] flex items-center justify-center p-8 bg-transparent backdrop-blur-none">
        <div className="w-full max-w-md space-y-8">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <div className="flex items-center gap-2">
              <img src="logo.png" alt="" />
              {/* <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-xl">L</span>
              </div>
              <span className="text-2xl font-bold text-foreground">Lumina</span> */}
            </div>
          </div>

          {/* Sign In Header */}
          <div className="text-center">
            <h1 className="text-4xl font-bold text-foreground mb-3">Sign in</h1>
            <p className="text-muted-foreground max-w-sm mx-auto lg:ml-auto">
              There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSignIn} className="space-y-6">
            <div>
              <Input
                type="text"
                placeholder="User name/Email*"
                className="bg-secondary/50 border-border text-foreground placeholder:text-muted-foreground h-12"
              />
            </div>

            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="Password*"
                className="bg-secondary/50 border-border text-foreground placeholder:text-muted-foreground h-12 pr-12"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Checkbox id="remember" />
                <label htmlFor="remember" className="text-sm text-foreground cursor-pointer">
                  Remember me?
                </label>
              </div>
              <a href="#" className="text-sm text-foreground hover:text-primary transition-colors underline">
                Forgot Password?
              </a>
            </div>

            <Button type="submit" className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-base">
              Sign In
            </Button>

            <div className="text-center">
              <span className="text-sm text-foreground">
                Don't have an account?{" "}
                <a href="#" className="text-foreground hover:text-primary transition-colors underline font-medium">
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