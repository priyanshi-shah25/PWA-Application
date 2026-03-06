import { LoginForm } from "@/features/(auth)/login/login-form";
import { UserRole } from "@/interface";

export default function Page() {
  return (
    <div className="flex min-h-screen w-full">
      <div className="hidden w-1/2 flex-col justify-center bg-[#0F172A] p-10 text-white lg:flex">
        <div className="max-w-lg">
          <h2 className="mb-4 text-4xl font-semibold leading-tight tracking-tight">
            Edit Smarter. Export Faster. <br /> Create Anywhere.
          </h2>
          <p className="mb-8 text-lg text-gray-400">
            From quick social media clips to full-length videos, our powerful
            editor lets you work seamlessly across devices.
          </p>

          <div className="flex gap-2">
            <div className="h-1.5 w-8 rounded-full bg-white" />
            <div className="h-1.5 w-1.5 cursor-pointer rounded-full bg-gray-600/60 transition-colors hover:bg-gray-500" />
            <div className="h-1.5 w-1.5 cursor-pointer rounded-full bg-gray-600/60 transition-colors hover:bg-gray-500" />
          </div>
        </div>
      </div>
      <div className="flex w-full flex-col items-center justify-center bg-white px-6 lg:w-1/2">
        <LoginForm role={UserRole.ADMIN} />
      </div>
    </div>
  );
}