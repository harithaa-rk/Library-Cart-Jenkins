import React, {useState} from "react";

function App(){
  const [Books, setBooks] = useState([]);
  const [Book, setBook] = useState("");
  const [EditIndex, setEditIndex] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    if(! Book.trim()) return;

    const updated = [...Books];
    EditIndex !== null ? (updated[EditIndex]=Book) : updated.push(Book);
    setBooks(updated);
    setBook(" ");
    setEditIndex(null);
  };
const handleDelete = (i) => setBooks(Books.filter((_ , index) => index !== i));

const handleEdit = (i) => {
  setBook(Books[i]);
  setEditIndex(i);
};


return (
  <div style = {{textAlign: "center", marginTop: "50px"}}>
    <h2>Library Cart</h2>
    <form onSubmit = {handleSubmit}>
      <input type = "text" placeholder = "Enter the bookname" value = {Book} onChange = {(e) => setBook(e.target.value)}/>
      <button type = "submit"> {EditIndex !== null ? "Update" : "Add"}</button>
    </form>

    <h3> Book Cart</h3>
    {
      Books.length === 0 ? (<p>The Cart is empty</p>) : (
        Books.map((b, i) => (
          <div key = {i}>
            {i+1}.{b}{" "}
            <button onClick = {() => handleEdit(i)}>Edit</button>{" "}
            <button onClick = {() => handleDelete(i)}>Delete</button>
            </div>
        ))
      )
    }
  </div>
  );
}

export default App;