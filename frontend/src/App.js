import { useState, useEffect } from "react";
import "./App.css";
import { IoMdCloseCircleOutline } from "react-icons/io";
import axios from "axios";

axios.defaults.baseURL = "http://localhost:8080/";

function App() {
  const [addsection, setAddSection] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
  });

  const [dataList, setDataList] = useState([]);

  // input change
  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // submit form
  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = await axios.post("/create", formData);

    if (data.data.success) {
      setAddSection(false);
      setFormData({ name: "", email: "", mobile: "" });
      getFetchData();
      alert(data.data.message);
    }
  };

  // fetch data
  const getFetchData = async () => {
    const data = await axios.get("/");

    if (data.data.success) {
      setDataList(data.data.data);
    }
  };

  // load data on page load
  useEffect(() => {
    getFetchData();
  }, []);

  // delete
  const handleDelete = async (id) => {
    const data = await axios.delete("/delete/" + id);

    if (data.data.success) {
      getFetchData();
      alert(data.data.message);
    }
  };

  return (
    <>
      <div className="container">
        <button className="btn btn-add" onClick={() => setAddSection(true)}>
          Add
        </button>

        {addsection && (
          <div className="addContainer">
            <form onSubmit={handleSubmit}>
              <div
                className="close-btn"
                onClick={() => setAddSection(false)}
              >
                <IoMdCloseCircleOutline size={25} />
              </div>

              <label>Name:</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleOnChange}
                required
              />

              <label>Email:</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleOnChange}
                required
              />

              <label>Mobile:</label>
              <input
                type="text"
                name="mobile"
                value={formData.mobile}
                onChange={handleOnChange}
                required
              />

              <button className="btn">Submit</button>
            </form>
          </div>
        )}

        <div className="tableContainer">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Mobile</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {dataList.map((el) => (
                <tr key={el._id}>
                  <td>{el.name}</td>
                  <td>{el.email}</td>
                  <td>{el.mobile}</td>
                  <td>
                    <button className="btn btn-edit">Edit</button>
                    <button
                      className="btn btn-delete"
                      onClick={() => handleDelete(el._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default App;
