import LoginForm from "@/components/selections/auth/LoginForm";
import LoginSForm from "@/components/selections/auth/Supabaselogin";


export default function LoginPage() {
  return (
    <div className="min-h-screen items-center justify-center flex">
      {/* <LoginForm /> */}
      <LoginSForm/>
    </div>
  )
}
