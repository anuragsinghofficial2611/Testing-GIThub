import { React, useState } from 'react'

const App = () => {
  const [notes, setNotes] = useState([]);
  const addnote = (e) => {
    e.preventDefault();
    const arr = {
      id: Date.now(),
      name: e.target[0].value,
      description: e.target[1].value
    }
    setNotes([...notes, arr])
  }
  return (
    <>
      <div className='flex justify-evenly flex-wrap'>
        {notes.map((note) => (
          <div key={note.id} className='border p-2 mb-2 w-80 h-90 bg-amber-200 rounded-xl'>
            <h3 className='font-bold text-center'>{note.name}</h3>
            <p className='text-center'>{note.description}</p>
          </div>
        ))}
      </div>
      <div className='flex justify-center'>

        <div className='flex flex-col text-center w-90'>
          <form onSubmit={(e) => {
            addnote(e);
          }}>

            <font className='font-extrabold text-center' size="5">Add New Note</font>
            <input type="text" placeholder='Context' className='text-center m-5 bg-amber-100 py-1 px-3 rounded-2xl w-70' />
            <textarea placeholder='Description' className='text-center h-50 bg-amber-100 py-1 px-3 rounded-2xl w-80' />
            <button type="submit" className='rounded-2xl m-5 bg-blue-200 hover:bg-blue-300 px-10 py-2'>Add Notes</button>
          </form>
        </div>
      </div>
    </>
  )
}

export default App