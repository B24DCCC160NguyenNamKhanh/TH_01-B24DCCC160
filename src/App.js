import React, { useState, useEffect } from "react";
import Todo from "./todo";
import ColorChoose from "./chonmau";
import CartApp from "./giohang";
import PostApp from "./post";
import Quizz from "./quizz";

//TH-01
//b1
function CounterDisplay({ value }) {
  return <h2>Giá trị hiện tại: {value}</h2>;
}

function CounterApp() {
  const [count, setCount] = useState(0);
  return (
    <div style={{ marginBottom: "30px" }}>
      <CounterDisplay value={count} />
      <button onClick={() => setCount(count - 1)}>-</button>
      <button onClick={() => setCount(count + 1)}>+</button>
    </div>
  );
}

//b2
function TaskItem({ task }) {
  return <li>{task}</li>;
}

function TodoApp() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  const addTask = () => {
    if (input.trim() !== "") {
      setTasks([...tasks, input]);
      setInput("");
    }
  };

  return (
    <div style={{ marginBottom: "30px" }}>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Nhập công việc"
      />
      <button onClick={addTask}>Thêm</button>
      <ul>
        {tasks.map((task, idx) => (
          <TaskItem key={idx} task={task} />
        ))}
      </ul>
    </div>
  );
}

//b3
function ColorBox({ color }) {
  return (
    <div
      style={{
        width: "200px",
        height: "100px",
        backgroundColor: color,
        marginTop: "10px",
        border: "1px solid #000",
      }}
    ></div>
  );
}

function ColorChanger() {
  const [color, setColor] = useState("white");
  const colors = ["red", "green", "blue", "yellow"];
  return (
    <div style={{ marginBottom: "30px" }}>
      {colors.map((c) => (
        <button
          key={c}
          onClick={() => setColor(c)}
          style={{ marginRight: "5px" }}
        >
          {c}
        </button>
      ))}
      <ColorBox color={color} />
    </div>
  );
}

//b4
function StudentCard({ name, age, className }) {
  const [showDetail, setShowDetail] = useState(false);

  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "10px",
        marginBottom: "10px",
        borderRadius: "5px",
      }}
    >
      <h3>{name}</h3>
      <button onClick={() => setShowDetail(!showDetail)}>
        {showDetail ? "Ẩn chi tiết" : "Xem chi tiết"}
      </button>
      {showDetail && (
        <div style={{ marginTop: "5px" }}>
          <p>Tuổi: {age}</p>
          <p>Lớp: {className}</p>
        </div>
      )}
    </div>
  );
}

function StudentList() {
  const students = [
    { name: "Nguyễn Văn A", age: 20, className: "D23CQCC01" },
    { name: "Trần Thị B", age: 19, className: "D24CQCC04" },
    { name: "Lê Văn C", age: 18, className: "D25CQCC05" },
  ];

  return (
    <div style={{ marginBottom: "30px" }}>
      {students.map((st, idx) => (
        <StudentCard
          key={idx}
          name={st.name}
          age={st.age}
          className={st.className}
        />
      ))}
    </div>
  );
}

//b5
function TimeDisplay({ time }) {
  return <h2>{time.toLocaleTimeString()}</h2>;
}

function Clock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{ marginBottom: "30px" }}>
      <TimeDisplay time={time} />
    </div>
  );
}

export default function App() {
  return (
    <div style={{ padding: "20px" }}>
      <b><h1>TH-01:</h1></b>
      <h2>Bài 1: Ứng dụng Đếm số</h2>
      <CounterApp />

      <h2>Bài 2: Danh sách công việc</h2>
      <TodoApp />

      <h2>Bài 3: Ứng dụng đổi màu nền</h2>
      <ColorChanger />

      <h2>Bài 4: Thẻ thông tin sinh viên</h2>
      <StudentList />
        
      <h2>Bài 5: Đồng hồ</h2>
      <Clock />

      <br></br>

      <b><h1>TH-01-06:</h1></b>
      <br></br>
      <Todo/>

      <ColorChoose/>

      <CartApp/>

      <PostApp/>

      <Quizz/>
    </div>
  );
}

