import './App.css';
import {useState} from 'react';

function App() {
  const [team, setTeam] = useState([]);
  const [money, setMoney] = useState(100);
  const [zombieFighters, setZombieFighters] = useState([
    {
    id: 1,
    name: 'Survivor',
    price: 12,
    strength: 6,
    agility: 4,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/0c2d6b.png',
  },
  {
    id: 2,
    name: 'Scavenger',
    price: 10,
    strength: 5,
    agility: 5,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/033a16.png',
  },
  {
    id: 3,
    name: 'Shadow',
    price: 18,
    strength: 7,
    agility: 8,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/262c36.png',
  },
  {
    id: 4,
    name: 'Tracker',
    price: 14,
    strength: 7,
    agility: 6,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/3c1e70.png',
  },
  {
    id: 5,
    name: 'Sharpshooter',
    price: 20,
    strength: 6,
    agility: 8,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/4b2900.png',
  },
  {
    id: 6,
    name: 'Medic',
    price: 15,
    strength: 5,
    agility: 7,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/5a1e02.png',
  },
  {
    id: 7,
    name: 'Engineer',
    price: 16,
    strength: 6,
    agility: 5,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/5e103e.png',
  },
  {
    id: 8,
    name: 'Brawler',
    price: 11,
    strength: 8,
    agility: 3,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/67060c.png',
  },
  {
    id: 9,
    name: 'Infiltrator',
    price: 17,
    strength: 5,
    agility: 9,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/ac3220.png',
  },
  {
    id: 10,
    name: 'Leader',
    price: 22,
    strength: 7,
    agility: 6,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/e41f26.png',
  },
  ]);
  const totalStrength = team.reduce((sum, fighter) => sum + fighter.strength, 0);
  const totalAgility = team.reduce((sum, fighter) => sum + fighter.agility, 0);

  function handleAddFighter(fighter) {
    if (money < fighter.price) {
      alert('Not enough money');
      return;
    }

    setTeam((previousTeam) => [...previousTeam, fighter]);
    setZombieFighters((previousFighters) => previousFighters.filter((candidate) => candidate.id !== fighter.id));
    setMoney((previous) => previous - fighter.price);
  }

  function handleRemoveFighter(fighter) {
    setTeam((previousTeam) => previousTeam.filter((teamMember) => teamMember.id !== fighter.id));
    setZombieFighters((previousFighters) => [...previousFighters, fighter]);
    setMoney((previousMoney) => previousMoney + fighter.price);
  }

  return (
    <>
      <h1>Zombie Fighters</h1>

      <p className='stat'><strong>Money: </strong> {money}</p>
      <p className='stat'><strong>Team Strength: </strong> {totalStrength}</p>
      <p className='stat'><strong>Team Agility: </strong> {totalAgility}</p>

      <h2>Team</h2>
      {
        team.length === 0 ? (
          <p>Pick some team members</p>
        ) : (
          <ul className='grid'>
            {
              team.map((fighter) => (
                <li key={fighter.id} className='card'>
                  <div className='imageBox'>
                    <img src={fighter.img} alt={fighter.name} />
                  </div>

                  <div>
                    <h3>{fighter.name}</h3>
                    <p>Price: {fighter.price}</p>
                    <p>Strength: {fighter.strength}</p>
                    <p>Agility: {fighter.agility}</p>

                    <button className='addBtn' onClick={() => handleRemoveFighter(fighter)}>Remove</button>
                  </div>
                </li>
              ))
            }
          </ul>
        )
      }

      <h2>Fighters</h2>
      <ul className='grid'>
        {
          zombieFighters.map((fighter) => (
            <li key={fighter.id} className='card'>
              <div className='imageBox'>
                <img src={fighter.img} alt={fighter.name} />
              </div>

              <div>
                <h3>{fighter.name}</h3>
                <p>Price: {fighter.price}</p>
                <p>Strength: {fighter.strength}</p>
                <p>Agility: {fighter.agility}</p>

                <button className='addBtn' onClick={() => handleAddFighter(fighter)}>Add</button>
              </div>
            </li>
          ))
        }
      </ul>
    </>

  )
}

export default App;