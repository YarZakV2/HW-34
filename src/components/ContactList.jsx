
import { useDispatch, useSelector } from "react-redux";
import { deleteContact } from "../redux/contactsSlice";

function ContactList() {
  const dispatch = useDispatch();

  const contacts = useSelector((state) => state.contacts.items);
  const filter = useSelector((state) => state.filter);

  const filteredContacts = contacts.filter((contact) =>
    contact.name.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <ul>
      {filteredContacts.map((contact) => (
        <li key={contact.id}>
          {contact.name}: {contact.number}

          <button onClick={() => dispatch(deleteContact(contact.id))}>
            Видалити
          </button>
        </li>
      ))}
    </ul>
  );
}

export default ContactList;
