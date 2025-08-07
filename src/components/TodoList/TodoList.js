import React from 'react'
import styles from './TodoList.module.scss'
import TodoListItem from './TodoListItem/TodoListItem'

const TodoList = () => {
  return (
    <div className={styles.TodoList}>
      <TodoListItem />
      <TodoListItem />
      <TodoListItem />
    </div>
  )
}

export default TodoList