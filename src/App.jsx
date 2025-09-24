import Display from './components/Display';
import Styles from './App.module.css';
import { Button } from 'bootstrap';
import ButtonsContainer from './components/ButtonsComponent';
import { useState } from 'react';



function App() { 
  const [calVal, setCalVal] = useState("");
  const onButtonClick = (buttonText) => {
    if(buttonText === 'C'){
      setCalVal("");
    } else if (buttonText === '='){
      const result = eval(calVal);
      setCalVal(result);
    } else {
    const newDisplayValue = calVal + buttonText;
    setCalVal(newDisplayValue);
    }
  };

  return ( 
    <div className={Styles.calculator}>
      <Display displayValue={calVal}></Display>
      <ButtonsContainer
        onButtonClick= {onButtonClick}
      ></ButtonsContainer>
    </div>
  );
};

export default App;