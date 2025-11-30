import React from 'react';
import styles from './Comp1.module.css'; 

const Comp1 = () => {
  return (
    <div>
      <button className={styles.btn}>Buy Now</button> {/* Using module class */}
    </div>
  );
};

export default Comp1;
