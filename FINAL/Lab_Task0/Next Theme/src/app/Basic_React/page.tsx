"use client";
import { useState, useEffect } from "react"; // Hooks and other import
import "./basic.css";

// Component and JSX

function Header(){
  return <h1>Welcome to React World</h1>;
}

// Props

function CourseCard({id,name,students,onPlus,onMinus,onDelete}:{
  id: number;
  name: string;
  students: number;
  onPlus: (id: number) => void;
  onMinus: (id: number) => void;
  onDelete: (id: number) => void;
}){
  return (
    <div>
      <h3>{name}</h3>
      <p>{students} students</p>
      {students >= 40 && <p>🔥 Popular Course</p>}
      <button onClick={()=>onPlus(id)}>+1 student</button>
      <button onClick={()=>onMinus(id)}>-1 student</button>
      <button onClick={()=>onDelete(id)}>Delete</button>
    </div>
  );
}

// State + Event and Effect

function Counter(){
  const [count,setCount] = useState(0);

  useEffect(()=>{
    document.title = "Count: " + count;
  },[count]);

  return(
    <div>
      <h3>Counter: {count}</h3>
      <button onClick={()=>setCount(count+1)}>+1</button>
      <button onClick={()=>setCount(count-1)}>-1</button>
      <button onClick={()=>setCount(0)}>Reset</button>
      <p>{count > 0 ? "Positive" : count < 0 ? "Negative" : "Zero"}</p>
    </div>
  );
}

function CourseList(){

  const [course,setCourse] = useState([
    {id:1,name:"AWT",students:40},
    {id:2,name:"WT",students:39},
  ]);

  const [newName, setName] = useState("");
  const [show,setShow] = useState(true);

  // Add a course
  function addCourse(){
    if (newName.trim()==="") return;

    setCourse([...course,{id:Date.now(),name:newName.trim(),students:0}]);
    setName("");
  }

  // Increase student count of one course
  function plusStudent(id: number){
    setCourse(
      course.map((c) =>
        c.id === id ? {...c, students: c.students + 1} : c
      )
    );
  }

  // Decrease student count of one course (never below 0)
  function minusStudent(id: number){
    setCourse(
      course.map((c) =>
        c.id === id && c.students > 0 ? {...c, students: c.students - 1} : c
      )
    );
  }

  // Delete a course
  function deleteCourse(id: number){
    setCourse(course.filter((c) => c.id !== id));
  }

  // Total students of all courses
  const totalStudents = course.reduce((sum, c) => sum + c.students, 0);

  return (
    <div>
      <h2>Courses ({course.length})</h2>
      <p>Total students: {totalStudents}</p>
      <input
        value={newName}
        onChange={(e)=>setName(e.target.value)}
        placeholder="New Course Name"
      />
      <button onClick={addCourse}>Add</button>
      <button onClick={()=>setShow(!show)}>{show ? "Hide" : "Show"}</button>

      {show && course.length === 0 && <p>No courses yet</p>}

      {show && course.map((c) => (
        <CourseCard
          key={c.id}
          id={c.id}
          name={c.name}
          students={c.students}
          onPlus={plusStudent}
          onMinus={minusStudent}
          onDelete={deleteCourse}
        />
      ))}
    </div>
  );
}

export default function ReactBasicPage(){
  return (
    <main>
      <Header/>
      <Counter/>
      <CourseList/>
    </main>
  );
}