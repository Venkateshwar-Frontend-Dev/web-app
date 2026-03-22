import { Input } from "antd";
import { SearchOutlined } from "@ant-design/icons";

const SearchInput = ({ value, onChange, placeholder = "Search..." }) => {
  return (
    <Input
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      prefix={<SearchOutlined />}
      className="custom-search-input"
      allowClear
    />
  );
};

export default SearchInput;