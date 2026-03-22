import { useState } from "react";
import { Table, Tag } from "antd";
import CardHeader from "../../../components/card/CardHeader";
import { STATIC_USER_LIST } from "../../../static/userList";
import SearchInput from "../../../components/form/SearchInput";

const UsersListPage = () => {
  const [search, setSearch] = useState("");
  const [pageSize, setPageSize] = useState(5);
  const columns = [
    {
      title: "No",
      dataIndex: "no",
      key: "no",
      render: (_, record) => <div className="table-name">{record.no}</div>,
    },
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
      render: (_, record) => (
        <div>
          <div className="table-name">{record.name}</div>
          <div className="table-sub">{record.email}</div>
        </div>
      ),
    },
    {
      title: "Department",
      dataIndex: "department",
      key: "department",
      render: (_, record) => (
        <div>
          <div className="table-name">{record.department}</div>
          <div className="table-sub">{record.role}</div>
        </div>
      ),
    },
    {
      title: "Number",
      dataIndex: "number",
      key: "number",
    },
    {
      title: "Location",
      dataIndex: "location",
      key: "location",
    },
    {
      title: "Address",
      dataIndex: "address",
      key: "address",
    },
    {
      title: "Currently working",
      dataIndex: "working",
      key: "working",
      render: (value) =>
        value ? <Tag color="green">Yes</Tag> : <Tag color="red">No</Tag>,
    },
    {
      title: "Experience",
      dataIndex: "experience",
      key: "experience",
    },
  ];

  const filteredData = STATIC_USER_LIST.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <>
      <CardHeader
        title="List"
        desc="Central Hub for Personal Customization"
        btnText="View Profile"
      />
      <div className="table-box">
        <div className="table-box-head">
          <h6>List</h6>
          <SearchInput
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search Teams"
          />
        </div>
        <div className="table-box-body">
          <Table
            className="custom-table"
            columns={columns}
            dataSource={filteredData}
            bordered
            pagination={{
              pageSize,
              showSizeChanger: true,
              pageSizeOptions: ["5", "10", "20"],
              onShowSizeChange: (_, size) => setPageSize(size),
            }}
            scroll={{ x: "max-content" }}
          />
        </div>
      </div>
    </>
  );
};

export default UsersListPage;
