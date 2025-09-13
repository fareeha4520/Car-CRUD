import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addCar, deleteCar, updateCar } from "./components/carSlice";

const App = () => {
  const cars = useSelector((state) => state.cars);
  const dispatch = useDispatch();

  const [model, setModel] = useState("");
  const [year, setYear] = useState("");

  // For editing
  const [editingId, setEditingId] = useState(null);
  const [editModel, setEditModel] = useState("");
  const [editYear, setEditYear] = useState("");

  // Add car
  const handleAddCar = () => {
    if (model && year) {
      dispatch(addCar({ model, year: parseInt(year) }));
      setModel("");
      setYear("");
    }
  };

  // Save updated car
  const handleSaveUpdate = (id) => {
    dispatch(updateCar({ id, car: { model: editModel, year: parseInt(editYear) } }));
    setEditingId(null);
    setEditModel("");
    setEditYear("");
  };

  return (
    <div style={{ padding: "20px"}}>
      <h2 style={{textAlign:"center"}}>Car List</h2>

      {/* Add new car form */}
      <div style={{textAlign:"center" ,padding:"10px"}}>
        <input
          type="text"
          placeholder=" Model"
          value={model}
          style={{padding:"10px",borderRadius:"20px",border:"1px solid gray",margin:"2px"}}
          onChange={(e) => setModel(e.target.value)}
        />
        <input
          type="number"
          placeholder=" Year"
          value={year}
           style={{padding:"10px",borderRadius:"20px",border:"1px solid gray",margin:"5px"}}
          onChange={(e) => setYear(e.target.value)}
        />
        <button onClick={handleAddCar} style={{padding:"10px",}}>Add Car</button>
      </div>

      {/* Car List */}
      <ul style={{textAlign:"center",listStyle:"none"}}>
        {cars.map((car) => (
          <li  key={car.id}>
            {editingId === car.id ? (
              <>
                <input
                  type="text"
                  value={editModel}
                  onChange={(e) => setEditModel(e.target.value)}
                  style={{padding:"10px",borderRadius:"20px",border:"1px solid gray",margin:"2px"}}
                />
                <input
                  type="number"
                  value={editYear}
                  onChange={(e) => setEditYear(e.target.value)}
                   style={{padding:"10px",borderRadius:"20px",border:"1px solid gray",margin:"2px",marginTop:"30px"}}
                />
                <button onClick={() => handleSaveUpdate(car.id)}
                  style={{padding:"10px",borderRadius:"8px",border:"1px solid gray",width:"60px",margin:"2px"}}>
                  Save</button>
                <button onClick={() => setEditingId(null)}
                   style={{padding:"10px",borderRadius:"8px",border:"1px solid gray",width:"60px",margin:"2px"}}
                  >Cancel</button>
              </>
            ) : (
              <>
                {car.model} ({car.year}){" "}
                <button
                  onClick={() => {
                    setEditingId(car.id);
                    setEditModel(car.model);
                    setEditYear(car.year);
                  }}
                  style={{borderRadius:"8px",padding:"10px",width:"60px",border:"1px solid gray",margin:"2px"}}
                >
                  Edit
                </button>
                <button onClick={() => dispatch(deleteCar(car.id))}
                  style={{borderRadius:"8px",padding:"10px",width:"60px",border:"1px solid gray",margin:"2px"}}
                  >
                  Delete
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;
