import { Form } from "react-bootstrap"

const SortContact = ({ setSortContact}) => {
  return (
    <Form className="d-flex justify-content-center align-items-center gap-2">
      <Form.Label className="m-0">Sort: </Form.Label>
      <Form.Select
        style={{ width: "100px" }}
        size="sm"
        aria-label="Default select example"
      >
        <option onClick={() => setSortContact("")} value="1">
          Latest
        </option>
        <option onClick={() => setSortContact("asc")} value="2">
          A - Z
        </option>
        <option onClick={() => setSortContact("desc")} value="3">
          Z - A
        </option>
      </Form.Select>
    </Form>
  );
};

export default SortContact