"use client";

import { useState, useEffect } from "react";
import { Card, Avatar, Button } from "antd";
import { useParams, useRouter } from "next/navigation";

export default function EmployeeDetail() {
  const { id } = useParams();
  const [employee, setEmployee] = useState(null);
  const router = useRouter();

  useEffect(() => {
    fetch(`https://dummyjson.com/users/${id}`)
      .then((r) => r.json())
      .then((d) => setEmployee(d));
  }, [id]);

  if (!employee) return <p>Loading...</p>;

  return (
    <div style={{ padding: 30 }}>
      <Button onClick={() => router.push("/employees")}>Back</Button>

      <Card style={{ marginTop: 20 }}>
        <Avatar src={employee.image} size={100} />
        <h2>{employee.firstName} {employee.lastName}</h2>
        <p>Email: {employee.email}</p>
        <p>Phone: {employee.phone}</p>
        <p>Age: {employee.age}</p>
        <p>Company: {employee.company?.name}</p>
        <p>Department: {employee.company?.department}</p>
      </Card>
    </div>
  );
}
