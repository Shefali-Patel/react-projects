import { useRouteError } from "react-router-dom";
const Error = () => {
  const err = useRouteError();
  console.log(err);
  return (
    <div>
      x<h1>This is Error Page! Page Not Found</h1>
      <h2>
        {err.status} {err.error.message}
      </h2>
    </div>
  );
};
export default Error;
