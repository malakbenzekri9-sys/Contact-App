import ContactCard from "./ContactCard"

const ContactList = ({
  contacts,
  filter,
  deleteContact,
  sortContact,
  editContact,
}) => {
  const sortedContacts = [...contacts].sort((a, b) => {
    if (sortContact === "asc") {
      return a.fullName.localeCompare(b.fullName);
    }

    if (sortContact === "desc") {
      return b.fullName.localeCompare(a.fullName);
    }

    return 0;
  });
  return (
    <div className="d-flex justify-content-center flex-wrap gap-5 my-3">
      {contacts.length > 0 ? (
        sortedContacts
          .filter((contact) =>
            contact.fullName
              .toUpperCase()
              .includes(filter.toUpperCase().trim()),
          )
          .map((contact) => (
            <ContactCard
              deleteContact={deleteContact}
              contact={contact}
              key={contact.id}
              editContact={editContact}
            />
          ))
      ) : (
        <p className="text-center py-5 text-secondary">
          Contact list is empty.
        </p>
      )}
    </div>
  );
};

export default ContactList