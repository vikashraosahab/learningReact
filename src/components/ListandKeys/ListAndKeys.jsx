import React from 'react';

export default function ListAndKeys () {
 const people = [
     'Creola Katherine Johnson: mathematician',
    'Mario José Molina-Pasquel Henríquez: chemist',
    'Mohammad Abdus Salam: physicist',
    'Percy Lavon Julian: chemist',
    'Subrahmanyan Chandrasekhar: astrophysicist'
 ];
    return (
        <ul>
          {people.map((person,index)=>{
            return <li key = {index}>{person}</li>
          })}
        </ul>
    )
}