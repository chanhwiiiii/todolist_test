import React from 'react'
import styles from './CSSModule.module.scss'

function CSSModule() {
  console.log('styles : , styles');
  return (
    <>
      <div className={`${styles.wrapper} ${styles.inverted}`}>
        <h2>안녕하세요. 저는 <span className={'something'}>CSS Module</span>입니다.</h2>
      </div>
       <div className={[styles.wrapper, styles.inverted].join(' ')}>
        <h2>안녕하세요. 저는 <span className={'something'}>CSS Module</span>입니다.</h2>
      </div>
    </>
  )
}

export default CSSModule