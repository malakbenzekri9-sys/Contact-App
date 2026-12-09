import { useEffect, useState } from "react"
import ContactForm from "./components/ContactForm"
import ContactList from "./components/ContactList"
import Navigation from "./components/Navigation"
import SearchBar from "./components/SearchBar"
import SortContact from "./components/SortContact"

const App = () => {
  

  const [filter, setFilter] = useState("")

  const [contacts, setContacts] = useState(() => {
    const savedContacts = localStorage.getItem("contacts")
    return savedContacts ? JSON.parse(savedContacts) : []
  });

  const [sortContact, setSortContact] = useState("")

  useEffect(() => {
        localStorage.setItem("contacts", JSON.stringify(contacts));
  }, [contacts])
  

  const add = (newContact) => {
    setContacts([newContact, ...contacts])
  }
  const deleteContact = (id) => {
      setContacts(contacts.filter((contact)=> contact.id != id))
  }

  const editContact = (updatedContact) => {
    setContacts((prev) =>
      prev.map((contact) =>
        contact.id === updatedContact.id ? updatedContact : contact,
      ),
    );
  };
  return (
    <div>
      <Navigation />
      <div className="container my-3">
        <ContactForm add={add}>Add contact</ContactForm>
      </div>
      <SearchBar setFilter={setFilter} />
      <SortContact setSortContact={setSortContact} />
      <ContactList
        contacts={contacts}
        filter={filter}
        deleteContact={deleteContact}
        sortContact={sortContact}
        editContact={editContact}
      />
    </div>
  );
}

export default App