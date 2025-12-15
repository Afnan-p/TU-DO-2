import React, { useState } from 'react'

// function TudoBody({ datas, setDatas, alldata, setEditInput, setEditIndex }) {
function TudoBody({datas,setDatas,setAllData,alldata,setEditInput, setEditIndex}) {
 


  

function del(id) {
    let result = alldata.filter(item => item.id !== id)
    setDatas(result)
    setAllData(result)
  }

  // function onCompleted(index) {
  //   let complete = [...datas]
  //   complete[index].done = !complete[index].done
  //   setDatas(complete)
  //    setAllData(complete) // ⭐ Add
  // }

    function onCompleted(id) {
    let updated = alldata.map(item =>
      item.id === id ? { ...item, done: !item.done } : item
    )

    setDatas(updated)
    setAllData(updated)
  }

  // function editTask(index) {
  //   let key = datas[index]
  //   // console.log(key,"keyyyyyyy");
  //   setEditInput(key.text)
  //   console.log(key,"keyyyyyyy");
  //   setEditIndex(index)
  // }
    function editTask(id) {
    let task = alldata.find(item => item.id === id)
    setEditInput(task.text)
    setEditIndex(task.id)
  }
    

  function Completedtasks(val) {
    // let temp =[...datas]
    if (val === true) {

      let result = alldata.filter((item) => item.done === val)
      console.log(result, "trueeeee");
      setDatas(result)
    }
    else {
      let result = alldata.filter((item) => item.done === val)
      setDatas(result)

    }


  }
  function SetAllData() {
    //  let result = alldata.filter((item) => item)  
    //     console.log(result,"trueeeee");
    setDatas(alldata)
  }

  

  return (
    <div className="apps">
      
         <div className='filter-section'>  <button onClick={() => Completedtasks(true)} className="filter-btn">
        Show Completed Tasks
      </button>
        <button onClick={() => Completedtasks(false)} className="filter-btn">
          Not Completed Tasks
        </button>
        <button onClick={SetAllData} className="filter-btn">
          All Tasks
        </button>
        </div>
        <div className="task-list">
          {
            datas.map((val) => (
              <p style={{ color: "black" }} key={val.id}>
                <span>
                  {val.done ? <del>{val.text}</del> : val.text}
                </span>
                <button onClick={() => del(val.id)} className="delete-btn">Delete</button>
                <button onClick={() => onCompleted(val.id)} className="complete-btn">
                  {val.done ? "Undo" : "Complete"}
                </button>
                <button onClick={() => editTask(val.id)} className="edit-btn">Edit</button>
              </p>
            ))}
        </div>

      </div>
   
   
  )
}

export default TudoBody