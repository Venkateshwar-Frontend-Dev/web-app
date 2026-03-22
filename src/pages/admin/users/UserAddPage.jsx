import { Flex, Button, Select, Radio, Checkbox } from "antd";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import CardHeader from "../../../components/card/CardHeader";
import FormInput from "../../../components/form/FormInput";
import { userAddSchema } from "../../../schema/userAdd.schema";
import FormSelect from "../../../components/form/FormSelect";
import Text from "antd/es/typography/Text";

const { Option } = Select;

const UserAddPage = () => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(userAddSchema),
  });

  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <>
      <CardHeader
        title="Registration Form"
        desc="Central Hub for Personal Customization"
        btnText="View Profile"
      />

      <form onSubmit={handleSubmit(onSubmit)} className="form-grid">
        <FormInput
          name="fullName"
          control={control}
          label="Full Name*"
          placeholder="Full Name*"
          error={errors.fullName?.message}
        />

        <FormInput
          name="email"
          control={control}
          label="Email Address*"
          placeholder="Email Address*"
          error={errors.email?.message}
        />

        <FormInput
          name="mobile"
          control={control}
          label="Contact Number*"
          placeholder="Contact Number*"
          error={errors.mobile?.message}
        />

        <FormSelect
          name="department"
          control={control}
          label="Department*"
          placeholder="Select Department"
          options={[
            { label: "Product", value: "product" },
            { label: "Marketing", value: "marketing" },
            { label: "HR", value: "hr" },
          ]}
          error={errors.department?.message}
        />

        <FormSelect
          name="state"
          control={control}
          label="State*"
          placeholder="Select State"
          options={[
            { label: "Tamil Nadu", value: "tn" },
            { label: "Karnataka", value: "ka" },
          ]}
          error={errors.state?.message}
        />

        <FormSelect
          name="city"
          control={control}
          label="City*"
          placeholder="Select City"
          options={[
            { label: "Coimbatore", value: "coimbatore" },
            { label: "Chennai", value: "chennai" },
          ]}
          error={errors.city?.message}
        />

        <div className="full">
          <div className="input-header">
            <Text style={{ color: "var(--input-text)" }}>Address </Text>
          </div>
          <Controller
            name="address"
            control={control}
            render={({ field }) => (
              <textarea
                {...field}
                rows={4}
                placeholder="Address"
                className="custom-textarea custom-input"
                style={{ height: 100 }}
              />
            )}
          />
        </div>

        <div className="full">
          <div className="input-header">
            <Text style={{ color: "var(--input-text)" }}>
              Currently Working or not
            </Text>
          </div>
          <Controller
            name="working"
            control={control}
            render={({ field }) => (
              <Radio.Group {...field} className="custom-radio">
                <Radio value="yes">Yes</Radio>
                <Radio value="no">No</Radio>
              </Radio.Group>
            )}
          />
        </div>

        {/* Experience */}
        <div className="full">
          <div className="input-header">
            <Text style={{ color: "var(--input-text)" }}>
              Years of Experience
            </Text>
          </div>

          <Controller
            name="experience"
            control={control}
            defaultValue={[]}
            render={({ field }) => {
              const options = ["1 year", "2+ years", "3+ years"];

              return (
                <div className="checkbox-group">
                  {options.map((item) => (
                    <Checkbox
                      key={item}
                      checked={field.value?.includes(item)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          field.onChange([...field.value, item]);
                        } else {
                          field.onChange(
                            field.value.filter((val) => val !== item),
                          );
                        }
                      }}
                    >
                      {item}
                    </Checkbox>
                  ))}
                </div>
              );
            }}
          />
        </div>

        {/* Submit */}
        <div className="full">
          <Button type="primary" htmlType="submit" size="large">
            Submit
          </Button>
        </div>
      </form>
    </>
  );
};

export default UserAddPage;
