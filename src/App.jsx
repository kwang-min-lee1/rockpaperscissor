import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import Box from "./component/Box";


// 1. 박스 2개 (타이틀, 사진정보, 결과값)
// 2. 가위 바위  보 버튼이 있다.
// 3. 버튼을 클릭하면 클릭한 값이 박스에 보임
// 4. 컴퓨터는 랜덤하게 아이템 선택이 된다.
// 5. 3번 4번의 결과를 가지고 누가 이겼는지 승패를 따진다.
// 6. 승패 결과에 따라 테두리 색이 바뀐다 (이기면 초록, 지면 빨강, 비기면 검은색)
// 숙제
// 1. 컴퓨터 결과 보이게 하기 (user가 이기면 computer는 진다 -> 반대로 보이게)
// 2. 승패 결과에 따라 테두리 색이 바뀌어서 보이는 것


const choice = {
  rock:{
    name:"Rock",
    img:"https://img.freepik.com/premium-photo/closeup-rock-white-background_1010720-23869.jpg?semt=ais_hybrid&w=740&q=80"
  },
  scissors:{
    name:"Scissors",
    img:"https://t3.ftcdn.net/jpg/05/45/43/52/360_F_545435279_pMUPKHrAJmf6HetgGlfoYdxnXZtpmJDM.jpg"
  },
  paper:{
    name:"Paper",
    img:"https://assets.manufactum.de/p/082/082675/82675_01.jpg/writing-paper-din-a4.jpg"
  }
}

function App() {
  
  const [userSelect, setUserSelect] = useState(null);
  const [computerSelect, setComputerSelect] = useState(null);
  const [result, setResult] = useState("");

  const play = (userChoice) => {
    setUserSelect(choice[userChoice])
    let computerChoice = randomChoice()
    setComputerSelect(computerChoice)
    setResult(judgement(choice[userChoice],computerChoice))
  } 

  const judgement = (user, computer) =>{
    console.log("user", user, "computer", computer)

    // user === computer (tie)
    // user === "rock", computer === "scissors" (user 승)
    // user === "rock", computer === "paper" (user 패)
    // user === "scissors" computer === "paper" (user 승)
    // user === "scissors" computer === "rock" (user 패)
    // user === "paper" compuer === "rock" (user 승)
    // user === "paper" computer === "scissors" (user 패)


    if(user.name === computer.name) {
      return "tie"
    }else if(user.name === "Rock") 
      return computer.name === "Scissors" ? "win" : "lose"
    else if(user.name === "Scissors") 
      return computer.name === "Paper" ? "win" : "lose"
    else if(user.name === "Paper") 
      return computer.name  === "Rock" ? "win": "lose"
  }

  const randomChoice = ()=> {
    // 객체에서 랜덤한 아이템을 선택 해줘야 함
    // Math.random 이라는 함수는 숫자만 리턴 가능
    //
    let itemArray = Object.keys(choice) // 객체에 키값만 뽑아서 array로 만들어주는 함수
    let randomItem = Math.floor(Math.random()*itemArray.length);
    let final = itemArray[randomItem]
    return choice[final];

  }

  return (
    <div>
      <div className="main">
        <Box title="You" item={userSelect} result={result} />
        <Box title="Computer" item={computerSelect} result={result} />
      </div>

      <div className="main">
        <button onClick={()=> play("scissors")}>가위</button>
        <button onClick={()=> play("rock")}>바위</button>
        <button onClick={()=> play("paper")}>보</button>
      </div>
    </div>
  );
}

export default App;
