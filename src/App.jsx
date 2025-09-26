import Home from "./components/Home";

function App() {
  return (
    <>
      <Home />
    </>
  );
}

export default App;

// import React, { useState } from "react";
// import Header from "./components/Header";
// import Footer from "./components/Footer";
// import Note from "./components/Note";
// import CreateArea from "./components/CreateArea";

// function App() {
//   const [notes, setNotes] = useState([]);

//   function addNote(newNote) {
//     setNotes((prevNotes) => {
//       return [...prevNotes, newNote];
//     });
//   }

//   function deleteNote(id) {
//     setNotes((prevNotes) => {
//       return prevNotes.filter((noteItem, index) => {
//         return index !== id;
//       });
//     });
//   }

//   return (
//     <div className="main-container">
//       <Header />
//       <CreateArea onAdd={addNote} />
//       <div className="notes">
//         {notes.map((noteItem, index) => {
//           return (
//             <Note
//               key={index}
//               id={index}
//               title={noteItem.title}
//               content={noteItem.content}
//               onDelete={deleteNote}
//             />
//           );
//         })}
//       </div>
//       <Footer />
//     </div>
//   );
// }
