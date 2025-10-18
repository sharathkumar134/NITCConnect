import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ title:"", price:"" });

  useEffect(()=>{
    axios.get("http://localhost:5000/api/items")
      .then(res=>setItems(res.data));
  },[]);

  const handleSubmit = async (e)=>{
    e.preventDefault();
    await axios.post("http://localhost:5000/api/items", form);
    const res = await axios.get("http://localhost:5000/api/items");
    setItems(res.data);
    setForm({title:"",price:""});
  };

  return (
    <div style={{padding:"2rem"}}>
      <h1>NITCConnect Marketplace Demo</h1>

      <form onSubmit={handleSubmit}>
        <input placeholder="Title"
          value={form.title}
          onChange={e=>setForm({...form,title:e.target.value})}/>
        <input placeholder="Price"
          value={form.price}
          onChange={e=>setForm({...form,price:e.target.value})}/>
        <button>Add</button>
      </form>

      <ul>
        {items.map(i=>(
          <li key={i._id}>{i.title} – ₹{i.price}</li>
        ))}
      </ul>
    </div>
  );
}
export default App;
