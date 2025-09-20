import { useSelector, useDispatch } from "react-redux";
import { deleteStudent, startEdit } from "../store/formReducer";

export default function Detail() {
  const students = useSelector((state) => state.formReducer.students);
  const dispatch = useDispatch();

  if (students.length === 0) return <p className="mt-4">Chưa có dữ liệu</p>;

  return (
    <table className="w-full mt-5 border text-sm text-left">
      <thead>
        <tr>
          <th>Mã SV</th>
          <th>Họ tên</th>
          <th>SĐT</th>
          <th>Email</th>
          <th>Hành động</th>
        </tr>
      </thead>
      <tbody>
        {students.map((sv) => (
          <tr key={sv.maSV}>
            <td>{sv.maSV}</td>
            <td>{sv.hoTen}</td>
            <td>{sv.soDT}</td>
            <td>{sv.email}</td>
            <td>
              <button
                onClick={() => dispatch(startEdit(sv))}
                className="px-2 py-1 bg-yellow-500 text-white rounded mr-2"
              >
                Sửa
              </button>
              <button
                onClick={() => dispatch(deleteStudent(sv.maSV))}
                className="px-2 py-1 bg-red-500 text-white rounded"
              >
                Xóa
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
