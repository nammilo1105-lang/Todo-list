const AddCourse = ({handleAdd, setInput}) => {
  const changeInput = (e) => setInput(e.target.value)
  return (
    <>
      <form className="form-inline">
        <div className="form-group mb-2">
          <input onChange={changeInput}
            type="text"
            className="form-control mr-2"
            placeholder="Course name"
          />
        </div>
        <button onClick={handleAdd} type="button" className="btn btn-primary mb-2">
          Add Course
        </button>
      </form>
    </>
  );
};
export default AddCourse;
