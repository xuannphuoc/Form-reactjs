import { createSlice } from "@reduxjs/toolkit";

const formSlice = createSlice({
  name: "formReducer",
  initialState: {
    students: [],
    editing: null,
  },
  reducers: {
    addStudent: (state, action) => {
      state.students.push(action.payload);
    },
    deleteStudent: (state, action) => {
      state.students = state.students.filter((s) => s.maSV !== action.payload);
    },
    startEdit: (state, action) => {
      state.editing = action.payload;
    },
    updateStudent: (state, action) => {
      const index = state.students.findIndex(
        (s) => s.maSV === action.payload.maSV
      );
      if (index !== -1) {
        state.students[index] = action.payload;
      }
      state.editing = null;
    },
  },
});

export const { addStudent, deleteStudent, startEdit, updateStudent } =
  formSlice.actions;
export default formSlice.reducer;
