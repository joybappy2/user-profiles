import { use } from "react";
function StudentCard({ userPromise }) {
  const userData = use(userPromise);
  return (
    <>
      {userData.map((user) => {
        const { name, id, photo } = user
        return <div key={id} className="card">
        <figure>
          <img
            className="card-img"
            src={photo}
            alt=""
          />
        </figure>
        <div className="detail">
          <h5>Name : { name }</h5>
          <p>Age: </p>
          <p>Grade: </p>
        </div>
      </div>
      })}
    </>
  );
}
export default StudentCard;

// {
//     "id": 1,
//     "name": "Darwin Price-Wolff",
//     "company": "Dibbert - Renner",
//     "username": "Herta42",
//     "email": "Bryana_Anderson8@gmail.com",
//     "address": "78793 N Bridge Street",
//     "zip": "24859-9359",
//     "state": "New Mexico",
//     "country": "Antarctica",
//     "phone": "379.473.8912",
//     "photo": "https://json-server.dev/ai-profiles/95.png"
// }
