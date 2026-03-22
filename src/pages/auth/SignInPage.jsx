import { Link, useNavigate } from "react-router-dom";
import { Checkbox, message } from "antd";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signInSchema } from "../../schema/signIn.schema";
import FormInput from "../../components/form/FormInput";
import AuthActionBtn from "../../components/button/AuthActionBtn";
import AuthSocialBtn from "../../components/button/AuthSocialBtn";

const SignInPage = () => {
  const navigate = useNavigate();
  // RHF
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(signInSchema),
  });

  const onSubmit = (data) => {
    const { email, password } = data;
    if (email === "admin@gmail.com" && password === "Admin@123") {
      navigate("/dashboard");
    } else {
      message.error("Invalid email or password");
    }
  };

  return (
    <>
      <h3 className="auth-title">Sign in</h3>

      <p className="auth-title-two">
        Need an account? <Link to="/sign-up">Sign up</Link>
      </p>

      <AuthSocialBtn />

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)}>
        <FormInput
          name="email"
          control={control}
          label="Email"
          placeholder="email@email.com"
          error={errors.email?.message}
        />

        <FormInput
          name="password"
          control={control}
          label="Password"
          placeholder="Enter password"
          type="password"
          error={errors.password?.message}
          extra={<Link to="/verify-otp">Forgot Password?</Link>}
        />

        {/* Remember */}
        <Checkbox style={{ marginTop: 10 }} className="common-text-dark-color">
          Remember me
        </Checkbox>

        {/* Submit */}
        <AuthActionBtn text={"Sign In"} />
      </form>
    </>
  );
};

export default SignInPage;
