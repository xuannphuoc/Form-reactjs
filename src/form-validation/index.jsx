import { useState } from "react";
import Detail from "./detail";
import Search from "./search";
import Form from "./form";

export default function FormValidation() {
  return (
    <>
      <Search />
      <Form />
      <Detail />
    </>
  );
}
