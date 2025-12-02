"use client";
import {
  Table,
  Input,
  Select,
  Button,
  Space,
  Avatar,
  Typography,
  Card,
  Tag,
  Modal,
  Form,
  message,
  Skeleton,
  Empty,
  Divider,
  Badge,
} from "antd";
import { useState, useEffect, useMemo } from "react";
import { PlusOutlined, ReloadOutlined } from "@ant-design/icons";
import { useRouter } from "next/navigation";

const { Text, Title } = Typography;

export default function EmployeesPage() {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState(null);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [lastEditedId, setLastEditedId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [form] = Form.useForm();
  const router = useRouter();

  const fetchData = () => {
    setLoading(true);
    fetch("https://dummyjson.com/users")
      .then((r) => r.json())
      .then((r) => {
        const users = r.users.map((u) => ({ ...u, deleted: false }));
        setData(users);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchData();
  }, []);

  const departments = useMemo(() => {
    const deps = data.map((d) => d.company.department);
    return [...new Set(deps)].filter(Boolean);
  }, [data]);

  // ⬇⬇ FIX RESTORE SATU² — deleted tetap ditampilkan
  const filtered = data.filter(
    (u) =>
      u.firstName.toLowerCase().includes(search.toLowerCase()) &&
      (filter ? u.company.department === filter : true)
  );

  const openEditModal = (employee) => {
    setEditingEmployee(employee);
    form.setFieldsValue({
      firstName: employee.firstName,
      lastName: employee.lastName,
      email: employee.email,
      department: employee.company.department,
    });
    setModalVisible(true);
  };

  const handleEditSubmit = () => {
    form.validateFields().then((values) => {
      setData((prev) =>
        prev.map((u) =>
          u.id === editingEmployee.id
            ? {
                ...u,
                firstName: values.firstName,
                lastName: values.lastName,
                email: values.email,
                company: { ...u.company, department: values.department },
              }
            : u
        )
      );
      setLastEditedId(editingEmployee.id);
      message.success("Employee updated successfully 🎉");
      setModalVisible(false);
      setEditingEmployee(null);
      form.resetFields();
    });
  };

  const handleAddEmployee = () => {
    form.validateFields().then((values) => {
      const newEmployee = {
        id: Date.now(),
        firstName: values.firstName,
        lastName: values.lastName,
        email: values.email,
        image: `https://api.dicebear.com/8.x/initials/svg?seed=${values.firstName}`,
        deleted: false,
        company: { name: "New Company", department: values.department },
      };
      setData((prev) => [newEmployee, ...prev]);
      message.success("New employee added 🎉");
      setModalVisible(false);
      form.resetFields();
    });
  };

  const resetFilters = () => {
    setSearch("");
    setFilter(null);
    setLastEditedId(null);
    fetchData();
  };

  const isAddMode = !editingEmployee;

  const columns = [
    { title: "Avatar", render: (d) => <Avatar src={d.image} />, width: 70 },
    {
      title: "Name",
      render: (d) => (
        <Text strong style={{ fontSize: 15 }}>
          {d.firstName} {d.lastName}
        </Text>
      ),
    },
    { title: "Email", dataIndex: "email" },
    { title: "Company", dataIndex: ["company", "name"] },
    { title: "Department", dataIndex: ["company", "department"] },
    {
      title: "Status",
      render: (d) => (
        <Tag color={d.deleted ? "default" : "green"}>
          {d.deleted ? "Deleted" : "Active"}
        </Tag>
      ),
    },
    {
      title: "Action",
      render: (d) => (
        <Space size="small">
          {!d.deleted ? (
            <>
              <Button
                type="primary"
                size="small"
                onClick={() => router.push(`/employees/${d.id}`)}
              >
                View
              </Button>
              <Button size="small" onClick={() => openEditModal(d)}>
                Edit
              </Button>
              <Button
                danger
                size="small"
                onClick={() =>
                  setData((prev) =>
                    prev.map((u) => (u.id === d.id ? { ...u, deleted: true } : u))
                  )
                }
              >
                Delete
              </Button>
            </>
          ) : (
            <>
              <Button
                size="small"
                type="primary"
                onClick={() =>
                  setData((prev) =>
                    prev.map((u) => (u.id === d.id ? { ...u, deleted: false } : u))
                  )
                }
              >
                Restore
              </Button>

              <Button
                danger
                size="small"
                onClick={() => {
                  Modal.confirm({
                    title: "Delete Permanently?",
                    content: "This action cannot be undone.",
                    okText: "Delete",
                    okType: "danger",
                    onOk: () => {
                      setData((prev) => prev.filter((u) => u.id !== d.id));
                      message.success("Employee permanently deleted ❌");
                    },
                  });
                }}
              >
                Permanent Delete
              </Button>
            </>
          )}
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: 30, background: "#f6f9fc", minHeight: "100vh" }}>
      <Card
        style={{
          borderRadius: 14,
          marginBottom: 25,
          boxShadow: "0 4px 10px rgba(0,0,0,0.06)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Title level={3} style={{ margin: 0 }}>
            Employees Management
          </Title>

          <Space>
            <Badge count={filtered.length} color="blue">
              <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={() => {
                  setEditingEmployee(null);
                  setModalVisible(true);
                  form.resetFields();
                }}
              >
                Add Employee
              </Button>
            </Badge>
          </Space>
        </div>

        <Divider />

        <Space wrap style={{ width: "100%" }}>
          <Input
            placeholder="Search by name..."
            allowClear
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ minWidth: 230 }}
          />
          <Select
            placeholder="Filter by Department"
            allowClear
            style={{ minWidth: 200 }}
            options={departments.map((d) => ({ label: d, value: d }))}
            value={filter}
            onChange={(v) => setFilter(v)}
          />
          <Button icon={<ReloadOutlined />} onClick={resetFilters}>
            Reset
          </Button>
        </Space>
      </Card>

      {loading ? (
        <Card style={{ borderRadius: 12, padding: 20 }}>
          {[1, 2, 3, 4].map((i) => (
            <Skeleton.Button
              active
              key={i}
              block
              style={{ height: 32, marginBottom: 18 }}
            />
          ))}
        </Card>
      ) : filtered.length === 0 ? (
        <Empty description="No employee found" />
      ) : (
        <Table
          rowKey="id"
          columns={columns}
          dataSource={filtered}
          pagination={{ pageSize: 5 }}
          bordered
          style={{ background: "white", borderRadius: 12 }}
          rowClassName={(record) =>
            record.deleted
              ? "deleted-row"
              : record.id === lastEditedId
              ? "edited-row"
              : ""
          }
        />
      )}

      <Modal
        title={isAddMode ? "Add Employee" : "Edit Employee"}
        open={modalVisible}
        onOk={isAddMode ? handleAddEmployee : handleEditSubmit}
        onCancel={() => setModalVisible(false)}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="firstName"
            label="First Name"
            rules={[{ required: true }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="lastName"
            label="Last Name"
            rules={[{ required: true }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="email"
            label="Email"
            rules={[{ required: true, type: "email" }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="department"
            label="Department"
            rules={[{ required: true }]}
          >
            <Select options={departments.map((d) => ({ label: d, value: d }))} />
          </Form.Item>
        </Form>
      </Modal>

      <style jsx>{`
        .deleted-row {
          background-color: #f5f5f5 !important;
          color: #888;
        }
        .edited-row {
          background-color: #e6ffe6 !important;
          animation: highlight 2s;
        }
        @keyframes highlight {
          0% {
            background: #fff6a7;
          }
          100% {
            background: #e6ffe6;
          }
        }
        tr:hover > td {
          background: #fafcff !important;
        }
      `}</style>
    </div>
  );
}
