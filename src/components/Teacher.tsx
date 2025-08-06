import React, { useCallback, useEffect, useState } from "react";
import BlogCreate from "./TeacherCreate";
import BlogView from "./TeacherView";
import type { ITeacher } from "../types";

const Teacher = () => {
  const [data, setData] = useState<ITeacher[]>(
    JSON.parse(localStorage.getItem("data") || "[]") || []
  );
  const [editingItem, setEditingItem] = useState<null | ITeacher>(null);
  console.log("Blog render");

  useEffect(() => {
    localStorage.setItem("data", JSON.stringify(data));
  }, [data]);

  const handleDelete = useCallback(
    (id: number) => {
      setData((prev) => prev.filter((item) => item.id !== id));
    },
    [setData]
  );
  return (
    <div>
      <BlogCreate
        setData={setData}
        editingItem={editingItem}
        setEditingItem={setEditingItem}
      />
      <BlogView
        onDlelete={handleDelete}
        setEditingItem={setEditingItem}
        data={data}
      />
    </div>
  );
};

export default React.memo(Teacher);
