
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { fetchContacts } from "../redux/contactsSlice";
import ContactForm from "./ContactForm";
import ContactList from "./ContactList";
import SearchBox from "./SearchBox";

function App() {
  const dispatch = useDispatch();

  const isLoading = useSelector((state) => state.contacts.isLoading);
  const error = useSelector((state) => state.contacts.error);

  useEffect(() => {
    dispatch(fetchContacts());
  }, [dispatch]);

  return (
    <div>
      <h1>Книга контактів</h1>

      <ContactForm />

      <h2>Контакти</h2>

      <SearchBox />

      {isLoading && <p>Завантаження...</p>}

      {error && <p>Помилка: {error}</p>}

      <ContactList />
    </div>
  );
}

export default App;
