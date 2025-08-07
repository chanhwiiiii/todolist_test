import React, { useState } from 'react';
import styled from './ListKey.module.scss';

function ListKey() {
  const [inputValue, setInputValue] = useState('');
  const [list, setList] = useState(['영화보기', '맛집찾아가기']);
  const onChangeHandler = (e) => {
    setInputValue(e.target.value);
  };
  const addTodoList = () => {
    setList(prevList => {
      return [inputValue, ...prevList]
    });
  setInputValue('');
  };
  return (
    <div className={styled.ListKey}>
      <input
        value={inputValue}
        onChange={onChangeHandler}
      />
      <button onClick={addTodoList} className='btn'>추가</button>
      <ul className={styled.List}>
        {
          list.map((item, index) => {
            return (
              <div key={item}>
                <li>{item}</li>
                <input />
              </div>
            )
          })
        }
      </ul>
    </div>
  )
}

export default ListKey;