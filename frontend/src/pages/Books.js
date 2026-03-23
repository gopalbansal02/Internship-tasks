import { useEffect, useState } from "react";
import axios from "axios";

function Books() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/books")
      .then(res => setBooks(res.data));
  }, []);

  return (
    <div>
      {books.map(b => (
        <div key={b._id}>
          <h3>{b.title}</h3>
          <p>{b.author}</p>
        </div>
      ))}
    </div>
  );
}

export default Books;
