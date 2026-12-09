import { useEffect, useState } from "react";
import { Button, Form, Modal } from "react-bootstrap"

const ContactForm = ({ children, add, edit, contact=null }) => {
  const [show, setShow] = useState(false);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [imageUrl, setImageUrl] = useState("");

       useEffect(() => {
         if (show) {
           setFullName(contact?.fullName || "");
           setEmail(contact?.email || "");
           setPhone(contact?.phone || "");
           setImageUrl(contact?.imageUrl || "");
           
         }
       }, [show, contact]);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const handleSubmit = (e) => {

    e.preventDefault();

    const updatedContact = {
      id: contact ? contact.id : Date.now(),
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      imageUrl: imageUrl.trim(),
    };

    // Choose between Add and Edit
    if (contact) {
      edit(updatedContact);
    } else {
      add(updatedContact);
    }

    handleClose();
    console.log(contact)
  };
  return (
    <>
      <Button variant="primary" onClick={handleShow}>
        {children}
      </Button>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>{children}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Full name</Form.Label>
              <Form.Control
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                type="text"
                placeholder="Jhon Doe"
                autoFocus
                required
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Email</Form.Label>
              <Form.Control
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                placeholder="Jhon@gmail.com"
                required
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Phone number</Form.Label>
              <Form.Control
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                type="text"
                placeholder="+216 55123456"
                required
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Image URL</Form.Label>
              <Form.Control
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                type="text"
                placeholder="https://google.com/users/user1.png"
                required
              />
            </Form.Group>
            <Modal.Footer>
              <Button variant="secondary" onClick={handleClose}>
                Close
              </Button>
              <Button type="submit" variant="primary">
                Save Changes
              </Button>
            </Modal.Footer>
          </Form>
        </Modal.Body>
      </Modal>
    </>
  );
};

export default ContactForm