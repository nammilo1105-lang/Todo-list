const AlertMessage = ({message}) => {
  let className;
  if(message === "Add course success") {
    className = "alert alert-success"
  }
  if(message === "Deleted successfully !") {
    className = "alert alert-danger"
  }
  return (
    <>
    
      <div className={className}>{message}</div>
    </>
  );
};
export default AlertMessage;
