import { useState } from "react";
import "./TrafficLight.css";

function TrafficLight() {
  // 1. 신호등 상태 관리 (초기값은 빨간불)
  const [signal, setSignal] = useState("red");

  // 2. 신호 변경 함수
  const changeSignal = () => {
    if (signal === "red") {
      setSignal("yellow");
    } else if (signal === "yellow") {
      setSignal("green");
    } else {
      setSignal("red");
    }
  };

  //3. 초기화 함수

  const resetSignal = () => {
    setSignal("red");
  };

  //4. 안내 문구
  const messages = {
    red: "멈추세요!",
    yellow: "주의하세요!",
    green: "출발하세요!",
  };

  return (
    <main className="traffic-app">
      <h1>TRAFFIC LIGHT</h1>

      <div className="traffic-light">
        <div className={`light red ${signal === "red" ? "active" : ""}`}></div>
        <div
          className={`light yellow ${signal === "yellow" ? "active" : ""}`}
        ></div>
        <div
          className={`light green ${signal === "green" ? "active" : ""}`}
        ></div>
      </div>

      <p className="message">{messages[signal]}</p>

      <div className="actions">
        <button type="button" onClick={changeSignal}>
          신호 변경하기
        </button>
        <button type="button" onClick={resetSignal}>
          초기화
        </button>
      </div>
    </main>
  );
}

export default TrafficLight;
