import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import Home from './Home';
import Card from './components/Cards';
import CardsTwo from './components/CardsTwo';
import Appes from './components/Appes';
import Counter from './components/Counter';
import ShowHide from './components/ShowHide';
import NotArrow from './components/NotArrow';
import List from './components/List';

import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* <App />
    <Home />
    <Card 
    // img is a attribute and the link is value but 
    // internally this is object means porps 

      img="https://randomuser.me/portraits/men/22.jpg"
      name="Mustafa"
      joined="Joined in 2013" 
      description="Mustafa is an art director living in New York."
      noOfFriends="40"
    />
    <Card 
      img="https://randomuser.me/portraits/women/32.jpg"
      name="Kiran"
      joined="Joined in 2018" 
      description="Kiran is an art director living in los Angeles"
      noOfFriends="0"
    />

    <CardsTwo 
      title="This is a title from outside the class"
      button="Click me"
      test="test"
    /> */}

    {/* <Appes />

    <Counter />

    <ShowHide />

    <NotArrow /> */}

    <List />



    
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
