import React, { type Dispatch, type FC, type SetStateAction } from "react";
import type { ITeacher } from "../types";

interface Props {
  data: ITeacher[];
  onDlelete: (id: number) => void;
  setEditingItem: Dispatch<SetStateAction<ITeacher | null>>;
}

const TeacherView: FC<Props> = ({ data, onDlelete, setEditingItem }) => {
  console.log("BlogView render");

  return (
    <div className="max-w-md mx-auto mt-6 space-y-4">
      {data?.map((teacher: ITeacher) => (
        <div
          key={teacher.id}
          className="border border-gray-300 rounded-md p-4 shadow-sm"
        >
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-lg font-medium text-gray-800">
              {teacher.name}
            </h3>
            <span className="text-sm text-gray-500">{teacher.phone}</span>
          </div>
          <div className="flex space-x-2">
            <button
              onClick={() => onDlelete(teacher.id)}
              className="px-3 py-1 border border-gray-400 rounded-md text-sm text-gray-700 hover:bg-gray-100 transition"
            >
              Delete
            </button>
            <button
              onClick={() => setEditingItem(teacher)}
              className="px-3 py-1 border border-gray-400 rounded-md text-sm text-gray-700 hover:bg-gray-100 transition"
            >
              Update
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default React.memo(TeacherView);
