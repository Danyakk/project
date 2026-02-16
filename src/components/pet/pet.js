import './pet.css';

const PetCard = (props) => (
  <div className="pet-card">
    <img src={props.photo} alt={props.name} />
    <h2>{props.name}</h2>
    <p><b>Type:</b> {props.type}</p>
    <p><b>Age:</b> {props.age}</p>
    <p><b>Poroda:</b> {props.breed}</p>
    <p><b>Favorite food:</b> {props.food}</p>
    <p><b>Character:</b> {props.character}</p>
  </div>
);

export function Group() {
  return (
    <div className="task-block">
      <h1>Задание 4</h1>
      <PetCard
        photo="https://sobakovod.club/uploads/posts/2021-12/1639710903_1-sobakovod-club-p-sobaki-samaya-bolshaya-sobaka-na-svete-1.jpg"
        name="Юрок"
        type="Собака"
        age="5 лет"
        breed="Чихуахуа"
        food="Корм"
        character="Дружелюбный и активный"
      />
    </div>
  );
}

export default PetCard;