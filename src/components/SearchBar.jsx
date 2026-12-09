import { Form } from "react-bootstrap"

const SearchBar = ({ setFilter }) => {
  return (
    <Form className="d-flex justify-content-center py-3">
      <Form.Control
        style={{ width: "400px" }}
        type="text"
        placeholder="Search by contact name"
        size="lg"
        onChange={(e) => setFilter(e.target.value)}
      />
    </Form>
  );
};

export default SearchBar