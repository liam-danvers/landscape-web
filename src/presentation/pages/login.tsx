import { useState, useEffect } from "react";
import { Employee } from "../../domain/model_interfaces/employee_model_i";

export function CreateLoginPage() {
  const [data, setData] = useState<Employee[]>([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/Employee/getAll")
      .then((res) => res.json())
      .then((json) => setData(json as Employee[]))
      .catch((err) => console.error("Error fetching API:", err));
  }, []);

  console.log("Fetched data:", data);

  return (
    <div>
      <div>
        
        <ul>
          {data.map((item, idx) => (
            <li key={item.id ?? idx}>
              {`${item.firstName ?? ""} ${item.lastName ?? ""} ${item.email ?? ""}`.trim()}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}