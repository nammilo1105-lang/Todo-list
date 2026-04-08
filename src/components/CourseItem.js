import { useEffect, useState } from "react";
const CourseItem = ({ course, handleDel }) => {
  const [status, setStatus] = useState(true)
  useEffect(() => {
    setTimeout(() => {
      setStatus(false)
    }, 2000);
  }, [])
  return (
    <>
      <table id="list" className="table">
        <tbody>
          {
            status ? ( <tr>
          <td>
            <input type="checkbox" />
          </td>
          <td>Loading...</td>
          <td>
            <a >delete</a>
          </td>
        </tr> ) : (
          course.map((item, index) => (
            <tr key={index}>
              <td>
                <input type="checkbox" />
              </td>
              <td>{item}</td>
              <td>
                <a onClick={() => handleDel(index)}>delete</a>
              </td>
            </tr>
          )))}
        
        </tbody>
      </table>
    </>
  );
};
export default CourseItem;
