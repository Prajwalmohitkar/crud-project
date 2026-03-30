import { useEffect, useState } from "react";
import { studentUrl } from "./axiosInstance";
import { data } from "react-router-dom";

export default function Student() {
  const [name, setName] = useState();
  const [rollno, setRollno] = useState();
  const [address, setAddress] = useState();

  const [StudentData, setStudentData] = useState({
    Name: "",
    Class: "",
    Address: "",
    Id:""
  });
  const [students, setStudents] = useState([]);
  const [isUpdate, setIsupdate] = useState(false);

  const handleInput = (e) => {
    setStudentData({
      ...StudentData,
      [e.target.name]: e.target.value, // dynamic update
    });
  };

  const getData = async () => {
    try {
      const { data } = await studentUrl.get("/studentlist");
      setStudents(data.Data);
      console.log(data);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    getData();
  }, []);

  const handleSubmit = async (e) => {
    if (!isUpdate) {
      try {
        const data = await studentUrl.post("/addstudent", StudentData);
        console.log(data);
        getData();
      } catch (error) {
        console.log(error);
      }
      setStudentData({
        Name: "",
        Class: "",
        Address: "",
        Id:""
      });
    } else {
      try {
        const data = await studentUrl.put("/editdata", StudentData);
        console.log(data);
        getData();
      } catch (error) {
        console.log(error);
      }
      setStudentData({
        Name: "",
        Class: "",
        Address: "",
        Id:""
      });
      setIsupdate(false);
    }
  };

  const deleteData = async (id) => {
    try {
      const { data } = await studentUrl.post("deletestud", {
        Id: id,
      });

      if (data.Success) {
        alert("deleted successfully");
      }
      getData();
    } catch (error) {
      console.log(error);
    }
  };

  const editData = async (data) => {
    setStudentData({
      Name: data.Name,
      Class: data.Class,
      Address: data.Address,
      Id:data._id
    });
    setIsupdate(true);
  };

  return (
    <>
      <div className="d-flex justify-content-center mt-5">
        <div className="d-flex gap-4 p-4 bg-light shadow rounded">
          <div className="d-flex flex-column">
            <label className="fw-semibold mb-1">Name:</label>
            <input
              type="text"
              className="form-control"
              name="Name"
              value={StudentData.Name}
              onChange={handleInput}
            />
          </div>

          <div className="d-flex flex-column">
            <label className="fw-semibold mb-1">Class:</label>
            <input
              type="text"
              className="form-control"
              name="Class"
              value={StudentData.Class}
              onChange={handleInput}
            />
          </div>

          <div className="d-flex flex-column">
            <label className="fw-semibold mb-1">Address:</label>
            <input
              type="text"
              className="form-control"
              name="Address"
              value={StudentData.Address}
              onChange={handleInput}
            />
          </div>

          <div className="d-flex align-items-end">
            <button className="btn btn-primary px-4" onClick={handleSubmit}>
              Submit
            </button>
          </div>
        </div>
      </div>

      <div className="d-flex justify-content-center mt-5">
        <div className="container" style={{ maxWidth: "800px" }}>
          <div className="row bg-dark text-white p-3 rounded-top fw-bold text-center">
            <div className="col-3">Name</div>
            <div className="col-3">Class</div>
            <div className="col-3">Address</div>
            <div className="col-3">Options</div>
          </div>

          {students.map((item, index) => (
            <div
              key={index}
              className="row bg-light p-3 text-center border-bottom align-items-center"
            >
              <div className="col-3">{item.Name}</div>
              <div className="col-3">{item.Class}</div>
              <div className="col-3">{item.Address}</div>

              <div className="col-3">
                <button
                  className="btn btn-danger btn-sm me-2"
                  onClick={() => deleteData(item._id)}
                >
                  Delete
                </button>
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => editData(item)}
                >
                  Edit
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
