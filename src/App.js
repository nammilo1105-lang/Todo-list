import React, { useEffect, useState } from "react";
import Header from "./components/Header";
import AddCourse from "./components/AddCourse";
import AlertMessage from "./components/AlertMessage";
import CourseItem from "./components/CourseItem";
const App = () => {
  
  const [course, setCourse] = useState([]);
  const [input, setInput] = useState("");
  const [message, setMessage] = useState("");
  const handleAdd = () => {
    if(!input.trim()) return;
    setCourse([...course, input])
    setInput("")
    setMessage("Add course success")
  }
  const handleDel = (index) => {
    console.log(index);
      const delCourse = course.filter((item, i) => i !== index)
      setCourse(delCourse)
      setMessage("Deleted successfully !")
  }
  useEffect(() => {
    if(!message) return;
    const times = setTimeout(() => {
      setMessage("")
    }, 2000);
    return () => clearTimeout(times)
  }, [message])
  const updateCourse = (data) => setCourse(data)
  return (
    <>
      <div>
        <Header />
        <div id="body">
          <div className="container">
            <h3>ToDo List</h3>
            <div id="main" className="row">
              <div className="col-lg-12 col-md-12 col-sm-12">
                <div id="add" className="text-center">
                  <AddCourse handleAdd={handleAdd} setInput={setInput} />
                </div>
                <AlertMessage message={message}/>
                <CourseItem  course={course} updateCourse={updateCourse} handleDel={handleDel}/>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default App;
