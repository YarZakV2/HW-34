
import { useDispatch, useSelector } from "react-redux";
import { changeFilter } from "../redux/filtersSlice";

function SearchBox() {
  const dispatch = useDispatch();
  const filter = useSelector((state) => state.filter);

  return (
    <input
      type="text"
      placeholder="Пошук контакту..."
      value={filter}
      onChange={(event) => dispatch(changeFilter(event.target.value))}
    />
  );
}

export default SearchBox;
