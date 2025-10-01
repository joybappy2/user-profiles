import { Suspense } from "react";
import "./App.css";
import StudentCard from "./Student";
function App() {
  const url = "https://fake-json-api.mock.beeceptor.com/users";
  const userPromise = fetch(url).then((res) => res.json());
  return (
    <>
      <h3 id="quote">Let's Build UI</h3>
      <Suspense fallback="Loading.............">
        <div className="container">
          <StudentCard userPromise={userPromise}></StudentCard>
        </div>
      </Suspense>
    </>
  );
}

export default App;
