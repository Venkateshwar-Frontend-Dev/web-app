import { Select, Typography } from "antd";
import { Controller } from "react-hook-form";

const { Text } = Typography;

const FormSelect = ({
  name,
  control,
  label,
  placeholder,
  options = [],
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

      {/* Select */}
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <Select
            {...field}
            placeholder={placeholder}
            className="custom-input custom-select"
            options={options}
            onChange={(value) => field.onChange(value)} // important
          />
        )}
      />

      {/* Error */}
      {error && <Text type="danger">{error}</Text>}
    </div>
  );
};

export default FormSelect;