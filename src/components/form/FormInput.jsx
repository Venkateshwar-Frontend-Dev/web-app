import { Input, Typography } from "antd";
import { Controller } from "react-hook-form";

const { Text } = Typography;

const FormInput = ({
  name,
  control,
  label,
  placeholder,
  type = "text",
  error,
  extra,
}) => {
  return (
    <div className="field">
      {/* Label */}
      <div className="input-header">
        <Text style={{ color: "var(--input-text)" }}>{label}</Text>
        {extra && <div>{extra}</div>}
      </div>

      {/* Input */}
      <Controller
        name={name}
        control={control}
        defaultValue=""
        render={({ field }) =>
          type === "password" ? (
            <Input.Password
              {...field}
              placeholder={placeholder}
              className="custom-input"
            />
          ) : (
            <Input
              {...field}
              placeholder={placeholder}
              className="custom-input"
              autoComplete="off"
            />
          )
        }
      />

      {/* Error */}
      {error && <Text type="danger">{error}</Text>}
    </div>
  );
};

export default FormInput;