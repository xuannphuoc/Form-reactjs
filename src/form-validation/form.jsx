import { useDispatch, useSelector } from "react-redux";
import { addStudent, updateStudent } from "../store/formReducer";
import { useState, useEffect } from "react";

export default function Form() {
  const dispatch = useDispatch();
  const editing = useSelector((state) => state.formReducer.editing);

  const [form, setForm] = useState({
    maSV: "",
    hoTen: "",
    soDT: "",
    email: "",
  });

  useEffect(() => {
    if (editing) setForm(editing);
  }, [editing]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editing) {
      dispatch(updateStudent(form));
    } else {
      dispatch(addStudent(form));
    }
    setForm({ maSV: "", hoTen: "", soDT: "", email: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-3">
      <input
        name="maSV"
        value={form.maSV}
        onChange={handleChange}
        placeholder="Mã SV"
      />
      <input
        name="hoTen"
        value={form.hoTen}
        onChange={handleChange}
        placeholder="Họ tên"
      />
      <input
        name="soDT"
        value={form.soDT}
        onChange={handleChange}
        placeholder="Số điện thoại"
      />
      <input
        name="email"
        value={form.email}
        onChange={handleChange}
        placeholder="Email"
      />
      <button
        type="submit"
        className="px-4 py-2 bg-blue-500 text-white rounded"
      >
        {editing ? "Cập nhật" : "Thêm"}
      </button>
    </form>
  );
}
