// src/App.jsx
import { useState } from 'react';

const App = () => {
  const [team, setTeam] = useState([]);
  const [money, setMoney] = useState(100);
  const [zombieFighters, setZombieFighters] = useState([
    {
      id: 1,
      name: 'Survivor',
      price: 12,
      strength: 6,
      agility: 4,
      color: '#2196F3',
    },
    {
      id: 2,
      name: 'Scavenger',
      price: 10,
      strength: 5,
      agility: 5,
      color: '#4CAF50',
    },
    {
      id: 3,
      name: 'Shadow',
      price: 18,
      strength: 7,
      agility: 8,
      color: '#424242',
    },
    {
      id: 4,
      name: 'Tracker',
      price: 14,
      strength: 7,
      agility: 6,
      color: '#9C27B0',
    },
    {
      id: 5,
      name: 'Sharpshooter',
      price: 20,
      strength: 6,
      agility: 8,
      color: '#795548',
    },
    {
      id: 6,
      name: 'Medic',
      price: 15,
      strength: 5,
      agility: 7,
      color: '#FF5722',
    },
    {
      id: 7,
      name: 'Engineer',
      price: 16,
      strength: 6,
      agility: 5,
      color: '#E91E63',
    },
    {
      id: 8,
      name: 'Brawler',
      price: 11,
      strength: 8,
      agility: 3,
      color: '#607D8B',
    },
    {
      id: 9,
      name: 'Infiltrator',
      price: 17,
      strength: 5,
      agility: 9,
      color: '#FF9800',
    },
    {
      id: 10,
      name: 'Leader',
      price: 22,
      strength: 7,
      agility: 6,
      color: '#009688',
    },
  ]);

  const handleAddFighter = (fighter) => {
    if (money < fighter.price) {
      console.log("Not enough money");
      return;
    }
    
    // Add fighter to team
    setTeam([...team, fighter]);
    
    // Remove fighter from zombieFighters by filtering out the selected fighter
    setZombieFighters(zombieFighters.filter(f => f.id !== fighter.id));
    
    // Subtract the fighter's price from money
    setMoney(money - fighter.price);
  };

  const handleRemoveFighter = (fighter) => {
    // Remove fighter from team
    setTeam(team.filter(f => f.id !== fighter.id));
    
    // Add fighter back to zombieFighters
    setZombieFighters([...zombieFighters, fighter]);
    
    // Increase money by the fighter's price (refund)
    setMoney(money + fighter.price);
  };

  // Calculate total strength of the team
  const totalStrength = team.reduce((total, fighter) => total + fighter.strength, 0);
  // Calculate total agility of the team
  const totalAgility = team.reduce((total, fighter) => total + fighter.agility, 0);

  return (
    <div>
      <h1>Zombie Fighters</h1>
      <p>Money: {money}</p>
      <p>Total Team Strength: {totalStrength}</p>
      <p>Total Team Agility: {totalAgility}</p>
      
      <h2>Your Team</h2>
      {team.length === 0 ? (
        <p>Pick some team members!</p>
      ) : (
        <ul>
          {team.map((fighter) => (
            <li key={fighter.id}>
              <div className="fighter-image" style={{ backgroundColor: fighter.color }}>
                <span className="image-text">150 x 150</span>
              </div>
              <h3>{fighter.name}</h3>
              <p>Price: {fighter.price}</p>
              <p>Strength: {fighter.strength}</p>
              <p>Agility: {fighter.agility}</p>
              <button className="remove-btn" onClick={() => handleRemoveFighter(fighter)}>Remove</button>
            </li>
          ))}
        </ul>
      )}
      
      <h2>Available Fighters</h2>
      <ul>
        {zombieFighters.map((fighter) => (
          <li key={fighter.id}>
            <div className="fighter-image" style={{ backgroundColor: fighter.color }}>
              <span className="image-text">150 x 150</span>
            </div>
            <h3>{fighter.name}</h3>
            <p>Price: {fighter.price}</p>
            <p>Strength: {fighter.strength}</p>
            <p>Agility: {fighter.agility}</p>
            <button className="add-btn" onClick={() => handleAddFighter(fighter)}>Add</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App
