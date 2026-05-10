import { useState } from 'react'

export default function Taskform({addTask}) {
    const [task, setTask] = useState('');
    const [priority, setPriority] = useState('Medium');
    const [category, setCategory] = useState('General');
    const [status, setStatus] = useState('Pending');


    const handlesubmit = (e) => {
        e.preventDefault();
        addTask({text: task, priority, category, status, completed: false});

        setTask('');
        setPriority('Medium');
        setCategory('General');
        setStatus('Pending');
    }

    
  return (
    <form onSubmit={handlesubmit} className='task-form'>
        <div id='div1'>
            <input type="text" placeholder='Enter task name' value={task} onChange={(e) => setTask(e.target.value)} /> 
            <button type='submit'>Add Task</button>
        </div>
        <div id='div2'>
            <select value={priority} onChange={(e) => setPriority(e.target.value)}>
                <option>Select Priority</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
            </select>
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
                <option>Select Category</option>
                <option value="other">General</option>
                <option value="work">Work</option>
                <option value="personal">Personal</option>
                
            </select>
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
                <option>Select Status</option>
                <option value="pending">Pending</option>
                <option value="inprogress">In Progress</option>
                <option value="completed">Completed</option>
            </select>
        </div>
        
    </form>
    
  )
}
