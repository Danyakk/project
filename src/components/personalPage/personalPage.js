import './personalPage.css';

const PersonalCard = (props) => (
  <div className="personal-card">
    <img src={props.photo} alt={props.fullName} />
    <h2>{props.fullName}</h2>
    <p><b>Телефон:</b> {props.phone}</p>
    <p><b>Email:</b> {props.email}</p>
    <p><b>Город:</b> {props.city} </p>
    <p><b>Опыт:</b> {props.experience}</p>
    <p><b>Навыки:</b> {props.skills}</p>
  </div>
);

export function Person() {
  return (
    <div className="task-block">
      <h1>Задание 2</h1>
      <div className="personContainer">
        <PersonalCard
          img="leonid.jpg"
          fullName="Lonid Karachun"
          phone="+380 53 435 3333"
          email="lion@mail.com"
          city="Одесса"
          experience="Junior Frontend Developer (2 years chat gpt)"
          skills="HTML, CSS, JavaScript, React"
        />
      </div>
    </div>
  );
}

export default PersonalCard; 