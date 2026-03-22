import { Link } from "react-router-dom";
import { Checkbox} from "antd";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import FormInput from "../../components/form/FormInput";
import AuthActionBtn from "../../components/button/AuthActionBtn";
import AuthSocialBtn from "../../components/button/AuthSocialBtn";
import { signUpSchema } from "../../schema/signUp.schema";

const SignUpPage = () => {
  // RHF
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(signUpSchema),
  });

  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <>
      <h3 className="auth-title">Sign up</h3>

      <p className="auth-title-two">
        Already have an account? <Link to="/">Sign in</Link>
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
        />
        
        <FormInput
          name="confirmPassword"
          control={control}
          label="Confirm Password"
          type="password"
          placeholder="Re-enter Password"
          error={errors.confirmPassword?.message}
        />

        {/* Remember */}
        <Checkbox style={{ marginTop: 10 }} className="common-text-dark-color">
          I accept <Link>Terms & Conditions</Link>
        </Checkbox>

        {/* Submit */}
        <AuthActionBtn text={"Sign Up"} />
      </form>
    </>
  );
};

export default SignUpPage;
