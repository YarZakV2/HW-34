
import { useState } from "react";
import { useDispatch } from "react-redux";
import { addContact } from "../redux/contactsSlice";

function ContactForm() {
  const dispatch = useDispatch();

  const [name, setName] = useState("");
  const [number, setNumber] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      await dispatch(addContact({ name, number })).unwrap();

      setName("");
      setNumber("");
    } catch (error) {
      console.error("Не вдалося додати контакт:", error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Ім'я:
        <input
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />
      </label>

      <label>
        Номер:
        <input
          type="tel"
          value={number}
          onChange={(event) => setNumber(event.target.value)}
          required
        />
      </label>

      <button type="submit">Додати контакт</button>
    </form>
  );
}

export default ContactForm;
