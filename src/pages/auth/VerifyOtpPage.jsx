import AuthLayout from "../../layouts/auth/AuthLayout";
import { useRef, useState, useEffect } from "react";
import AuthActionBtn from "../../components/button/AuthActionBtn";
import mobileImage from "../../assets/mobile.png";

const OTP_LENGTH = 6;

const VerifyOtpPage = () => {
  const [otp, setOtp] = useState(Array(OTP_LENGTH).fill(""));
  const inputsRef = useRef([]);

  const [timer, setTimer] = useState(60);
  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    let interval;

    if (isActive && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    }

    if (timer === 0) {
      setIsActive(false);
    }

    return () => clearInterval(interval);
  }, [timer, isActive]);

  const handleChange = (value, index) => {
    if (!/^\d?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < OTP_LENGTH - 1) {
      inputsRef.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputsRef.current[index - 1].focus();
    }
  };

  const handlePaste = (e) => {
    const paste = e.clipboardData.getData("text").slice(0, OTP_LENGTH);
    if (!/^\d+$/.test(paste)) return;

    const newOtp = paste.split("");
    setOtp(newOtp);

    newOtp.forEach((val, i) => {
      if (inputsRef.current[i]) {
        inputsRef.current[i].value = val;
      }
    });
  };

  const handleResend = () => {
    setTimer(60);
    setIsActive(true);
    console.log("OTP resent");
  };

  const handleSubmit = () => {
    const finalOtp = otp.join("");
    console.log("OTP:", finalOtp);
  };

  return (
    <>
      <div className="otp-icon">
        <img src={mobileImage} alt="mobile" height={80} />
      </div>

      <h3 className="auth-title">Verify your phone</h3>

      <p className="auth-title-two" style={{ padding: "15px 0" }}>
        Enter the verification code we sent to <br />
        <b className="common-text-dark-color">*****7859</b>
      </p>

      <div className="otp-container" onPaste={handlePaste}>
        {otp.map((digit, index) => (
          <input
            key={index}
            ref={(el) => (inputsRef.current[index] = el)}
            className="otp-input"
            value={digit}
            onChange={(e) => handleChange(e.target.value, index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            maxLength={1}
          />
        ))}
      </div>

      <p className="auth-title-two" style={{ padding: "15px 0" }}>
        Didn’t receive a code?{" "}
        {isActive ? (
          <>
            <span>({timer}s)</span> <span style={{ opacity: 0.5 }}>Resend</span>
          </>
        ) : (
          <span className="link-text" onClick={handleResend}>
            Resend
          </span>
        )}
      </p>

      <AuthActionBtn text={"Continue"} onClick={handleSubmit} />
    </>
  );
};

export default VerifyOtpPage;
