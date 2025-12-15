import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import TudoBody from './components/TudoBody'
import TudoHead from './components/TudoHead'

function App() {

  const [data, setData] = useState("")
  const [datas, setDatas] = useState([])
  const [alldata, setAllData] = useState([])
  const [editInput, setEditInput] = useState("")
  const [editIndex, setEditIndex] = useState(null)
  const [idCounter, setIdCounter] = useState(1);


  return (
    <>

      <TudoHead data={data} setData={setData} datas={datas} setDatas={setDatas} setAllData={setAllData} alldata={alldata} setEditInput={setEditInput}
        editIndex={editIndex} setEditIndex={setEditIndex} editInput={editInput}  idCounter={idCounter} setIdCounter={setIdCounter}/>
      <TudoBody datas={datas} setDatas={setDatas} setAllData={setAllData} alldata={alldata} setEditInput={setEditInput}
        setEditIndex={setEditIndex}  />
    </>
  )
}


export default App
