
import { useState } from 'react'
import './App.css'

function App() {

  const [value , setValue] = useState({
    uname:"",
    age:"",
    date:""
  })

  const [record,setRecord] = useState([])
  const [editIndex ,setEditIndex] = useState(null)

  const handleChange = (e) =>{
    const{name,value:val} = e.target
    const data = {...value,[name]:val}
    setValue(data)
  }

  const handleSubmit=()=>{

    const {uname,age,date} = value
    const spaceName = uname.trim()

    if(!spaceName||!age||!date){
      alert('Please fill in the missing fields')
      return;
    }
    
    if(editIndex!==null){
      const updatedTask = [...record]
      updatedTask[editIndex]=value
      setRecord(updatedTask)
      setEditIndex(null)
    }else{
      const finalRecord = [...record,value]
      setRecord(finalRecord)
    }

    setValue({
      uname:"",
      age:"",
      date:""
    })
    
  }

  const handleDelete=(index)=>{
    const removeRecord = record.filter((_,i)=>
      i!=index
    )

    setRecord(removeRecord)
  }

  const handleEdit = (index) =>{
     const fieldValuev = record[index]
    setValue(fieldValuev)
    setEditIndex(index)

  }
  


  return (
    <>
   <div className="place-items-center min-h-screen p-5">
  <div className="w-250 h-screen border rounded shadow p-5">
    <h3 className="text-center mb-4 font-semibold">CRUD with PWA</h3>

    <div className="flex items-center justify-around gap-2">
      <input onChange={handleChange} className="border p-2 rounded w-full" type="text" placeholder="Enter Name" name='uname' value={value.uname} />
      <input onChange={handleChange} className="border p-2 rounded w-full" type="number" placeholder="Enter age" name='age' value={value.age} />
      <div><input onChange={handleChange} className="border p-2 rounded w-full" type="date" name='date' value={value.date} placeholder='dd/mm/yyyy' />
    </div>
      <button onClick={handleSubmit} className="bg-green-500 text-white p-2 rounded w-full">{editIndex == null ? "Add Task":"Edit Task"}</button>
    </div>
    <div className='flex items-center justify-around mt-40 text-2xl font-bold'>
      <p >Sl.no</p>
      <p>User Name</p>
      <p>Age</p>
      <p>Date</p>
      <p>Action</p>
      </div>
    {
      record.length>0? (
        record.map((item,index)=>(
          <div key={index} className='flex items-center justify-around mt-2'>
          <p>{index+1}.</p>
          <p>{item.uname}</p>
          <p>{item.age}</p>
          <p>{item.date ? new Date(item.date).toLocaleDateString("en-GB"):""}</p>
          <div>
            <button onClick={()=>handleEdit(index)} className='border rounded bg-blue-500 text-white w-10 hover:bg-blue-800'>E</button>
            <button onClick={()=>handleDelete(index)} className='border rounded bg-red-500 text-white w-10 hover:bg-red-800'>D</button>
          </div>
        </div>
        ))
      ):<p className='text-center mt-5'>NO Data</p>

   
    }
   
  </div>
</div>


    </>
  )
}

export default App
