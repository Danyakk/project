import { useEffect, useState } from 'react';
import './time.css';

const ClockCard = (props) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timerId = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timerId);
  }, []);

  return (
    <div className="clock-card">
      <h2>{props.title}</h2>
      <p>{time.toLocaleTimeString()}</p>
    </div>
  );
};

export function ClockGroup() {
  return (
    <div className="task-block">
      <h1>Задание 3</h1>
      <ClockCard title="Сейчас на часах" />
    </div>
  );
}

export default ClockCard;