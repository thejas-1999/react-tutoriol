import { useRouteError } from "react-router-dom";

const Error = () => {
  const err = useRouteError();
  console.log(err);
  return (
    <div>
      <h1>Oops...!</h1>
      <h2>This is a wrong url</h2>
      <h4>
        {err.status}:{err.data}
      </h4>
    </div>
  );
};
export default Error;
