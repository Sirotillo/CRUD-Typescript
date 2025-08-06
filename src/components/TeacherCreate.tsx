import React, {
  useEffect,
  useState,
  type Dispatch,
  type FC,
  type FormEvent,
  type SetStateAction,
} from "react";
import type { ITeacher } from "../types";

interface Props {
  setData: Dispatch<SetStateAction<ITeacher[]>>;
  editingItem: ITeacher | null;
  setEditingItem: Dispatch<SetStateAction<ITeacher | null>>;
}

const BlogCreate: FC<Props> = ({ setData, editingItem, setEditingItem }) => {
  const [formData, setFormData] = useState<ITeacher>({
    id: 0,
    name: "",
    age: 0,
    address: "",
    salary: "",
    phone: "",
  });

  useEffect(() => {
    if (editingItem) {
      setFormData(editingItem);
    }
  }, [editingItem]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "age" ? Number(value) : value,
    }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (editingItem) {
      setData((prev) =>
        prev.map((item) => (item.id === editingItem.id ? formData : item))
      );
      setEditingItem(null);
    } else {
      setData((prev) => [...prev, { ...formData, id: Date.now() }]);
    }

    setFormData({
      id: 0,
      name: "",
      age: 0,
      address: "",
      salary: "",
      phone: "",
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md mx-auto mt-10 bg-white border border-gray-300 p-6 rounded-md shadow-sm space-y-4"
    >
      <h2 className="text-lg font-semibold text-gray-800 text-center">
        Teacher Form
      </h2>

      <input
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="Name"
        required
        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-500"
      />

      <input
        name="age"
        type="number"
        value={formData.age}
        onChange={handleChange}
        placeholder="Age"
        required
        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-500"
      />

      <input
        name="address"
        value={formData.address}
        onChange={handleChange}
        placeholder="Address"
        required
        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-500"
      />

      <input
        name="salary"
        value={formData.salary}
        onChange={handleChange}
        placeholder="Salary"
        required
        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-500"
      />

      <input
        name="phone"
        value={formData.phone}
        onChange={handleChange}
        placeholder="Phone"
        required
        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-500"
      />

      <button
        type="submit"
        className="w-full bg-gray-800 text-white py-2 rounded-md hover:bg-gray-700 transition duration-150"
      >
        {editingItem ? "Update" : "Submit"}
      </button>
    </form>
  );
};

export default React.memo(BlogCreate);
