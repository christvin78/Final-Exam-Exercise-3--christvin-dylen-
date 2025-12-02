"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Card,
  Avatar,
  Typography,
  Row,
  Col,
  Button,
  Tag,
  Divider,
  Skeleton,
  List,
  Progress,
} from "antd";
import {
  TeamOutlined,
  ApartmentOutlined,
  StarOutlined,
} from "@ant-design/icons";

const { Title, Text } = Typography;

export default function Dashboard() {
  const [employees, setEmployees] = useState(null);
  const [departments, setDepartments] = useState([]);
  const [random, setRandom] = useState(null);
  const router = useRouter();

  useEffect(() => {
    fetch("https://dummyjson.com/users?limit=1")
      .then((r) => r.json())
      .then((d) => setEmployees(d));

    fetch("https://dummyjson.com/products/categories")
      .then((r) => r.json())
      .then((d) => {
        const departmentsData = d.map((item) =>
          typeof item === "string" ? { name: item, slug: item.toLowerCase() } : item
        );
        setDepartments(departmentsData);
      });

    fetch("https://dummyjson.com/users?limit=5")
      .then((r) => r.json())
      .then((d) => setRandom(d.users[0]));
  }, []);

  if (!employees || !random)
    return (
      <div style={{ padding: 40 }}>
        <Skeleton active />
      </div>
    );

  return (
    <div style={{ padding: 30, background: "#f7f9fc", minHeight: "100vh" }}>
      <Title level={2} style={{ marginBottom: 5 }}>
        Dashboard Overview
      </Title>
      <Text type="secondary">Welcome back! Here’s what's happening today.</Text>

      {/* Stat Cards */}
      <Row gutter={[20, 20]} style={{ marginTop: 25 }}>
        <Col xs={24} sm={12} md={8}>
          <Card
            hoverable
            style={{
              borderRadius: 14,
              background: "linear-gradient(135deg, #1677ff, #69b1ff)",
              color: "white",
            }}
          >
            <TeamOutlined style={{ fontSize: 32 }} />
            <Title level={2} style={{ margin: "10px 0 0", color: "white" }}>
              {employees.total}
            </Title>
            <Text style={{ color: "white", opacity: 0.9 }}>Total Employees</Text>
          </Card>
        </Col>

        <Col xs={24} sm={12} md={8}>
          <Card
            hoverable
            style={{
              borderRadius: 14,
              background: "linear-gradient(135deg, #52c41a, #95de64)",
              color: "white",
            }}
          >
            <ApartmentOutlined style={{ fontSize: 32 }} />
            <Title level={2} style={{ margin: "10px 0 0", color: "white" }}>
              {departments.length}
            </Title>
            <Text style={{ color: "white", opacity: 0.9 }}>Departments</Text>
          </Card>
        </Col>

        <Col xs={24} sm={12} md={8}>
          <Card
            hoverable
            style={{
              borderRadius: 14,
              background: "linear-gradient(135deg, #faad14, #ffd666)",
              color: "white",
            }}
          >
            <StarOutlined style={{ fontSize: 32 }} />
            <Title level={2} style={{ margin: "10px 0 0", color: "white" }}>
              1
            </Title>
            <Text style={{ color: "white", opacity: 0.9 }}>
              Employee of the Day
            </Text>
          </Card>
        </Col>
      </Row>

      {/* Departments + Employee of the Day */}
      <Row gutter={[20, 20]} style={{ marginTop: 25 }}>
        {/* Departments */}
        <Col xs={24} md={16}>
          <Card
            title="Departments"
            hoverable
            style={{ borderRadius: 14 }}
            headStyle={{
              fontWeight: 600,
              background: "#fafcff",
              borderRadius: 14,
            }}
          >
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              {departments.map((d, idx) => (
                <Tag
                  key={d.slug || idx}
                  color="blue"
                  style={{ padding: "6px 12px", fontSize: 14 }}
                >
                  {d.name}
                </Tag>
              ))}
            </div>
          </Card>
        </Col>

        {/* Employee of the Day */}
        <Col xs={24} md={8}>
          <Card
            title="⭐ Employee of the Day"
            hoverable
            style={{ borderRadius: 14, textAlign: "center" }}
            headStyle={{ fontWeight: 600 }}
          >
            <Avatar
              size={85}
              src={random.image}
              style={{
                marginBottom: 12,
                border: "3px solid #1677ff",
                boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
              }}
            />
            <Title level={4} style={{ margin: 0 }}>
              {random.firstName} {random.lastName}
            </Title>
            <Text type="secondary">{random.company?.name}</Text>
            <Divider />
            <Button
              type="primary"
              size="large"
              style={{ borderRadius: 6 }}
              onClick={() => router.push("/employees")}
            >
              View Employees
            </Button>
          </Card>
        </Col>
      </Row>

      {/* Last 5 Joined Employees */}
      <Card
        title="👥 Recently Added Employees"
        hoverable
        style={{ borderRadius: 14, marginTop: 25 }}
        headStyle={{ fontWeight: 600 }}
      >
        <List
          itemLayout="horizontal"
          dataSource={[random, random, random, random, random]}
          renderItem={(item) => (
            <List.Item>
              <List.Item.Meta
                avatar={<Avatar src={item.image} />}
                title={`${item.firstName} ${item.lastName}`}
                description={item.company?.title}
              />
              <Button
                type="link"
                onClick={() => router.push(`/employees/${item.id}`)}
              >
                View
              </Button>
            </List.Item>
          )}
        />
      </Card>

      {/* Hover animation */}
      <style jsx>{`
        :global(.ant-card:hover) {
          transform: translateY(-3px);
          transition: 0.25s;
        }
      `}</style>
    </div>
  );
}
