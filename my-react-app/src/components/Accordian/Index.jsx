import React, { useState } from 'react';
import data from './data';
import './style.css';

const Index = () => {
  const [selected, setSelected] = useState(null);

  function singleSelectionId(id){
    setSelected(id === selected ? null: id);
  }

  return (
    <div className='wrapper'>
      <div className='Accordian'>
        {data && data.length > 0 ? (
          data.map(dataItem => (
            <div key={dataItem.id} className='item'>
              <div onClick={()=>singleSelectionId(dataItem.id)} className='title'>
                <h3>{dataItem.question}</h3>
                <span>+</span>
              </div>
                {
                    selected === dataItem.id ? <div className='content'>{dataItem.answer}</div>: null
                }
            </div>
          ))
        ) : (
          <h3>Data Not present</h3>
        )}
      </div>
    </div>
  );
};

export default Index;
