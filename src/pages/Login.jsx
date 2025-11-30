import LoginCarousel from "../component/login-page/LoginCarousel";
import LoginForm from "../component/login-page/LoginForm";
export default function Login() {
  return (
    <div className="flex h-screen">
      <LoginCarousel />
      <LoginForm />
    </div>
  );
}
