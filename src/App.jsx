/* Fetching News Articles from a local json file using fetch API
import React, { useState } from 'react';
import newsData from './news.json';


const App = () => {
  const [number, setNumber] = useState(0);

   //Fetch: The Built-In Fetching Method
  const fetchData = () => {
    const totalArticles = newsData.articles.length;
    const randomIndex = Math.floor(Math.random() * totalArticles);
    setNumber(randomIndex);
  };


  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>India News</h1>


      {newsData.articles && newsData.articles[number] ? (
        <div>
          <h2>{newsData.articles[number].title}</h2>
          <a
            href={newsData.articles[number].url}
            target="_blank"
          >
            {newsData.articles[number].url}
          </a>
          <p>{newsData.articles[number].description}</p>
          <p>{newsData.articles[number].content}</p>
        </div>
      ) : (
        <p>No news found</p>
      )}


      <button
        onClick={fetchData}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          fontSize: "16px",
          cursor: "pointer",
        }}
      >
        Next News
      </button>
    </div>
  );
};


export default App;  */
/* Fetching Superheroes data from remote url using fetch API
import React, { useState, useEffect } from "react";
import "./App.css";
const App = () => {
    const [items, setItems] = useState([]);
    const [dataIsLoaded, setDataIsLoaded] = useState(false);

    useEffect(() => {
        fetch("https://akabab.github.io/superhero-api/api/all.json")
            .then((res) => res.json())
            .then((json) => {
                setItems(json);
                setDataIsLoaded(true);
            });
    }, []); 
    if (!dataIsLoaded) {
        return (
            <div>
                <h1>Please wait some time....</h1>
            </div>
        );
    }
    return (
        <div className="App">
            <h1 className="api">API Demo</h1>
            <h3>Fetch data from an API in React</h3>
            <div className="container">
                {items.map((item) => (
                    <div className="item" key={item.id}>
                        <ol>
                            <div>
                                <strong>Name: </strong>
                                {item.name},
                            </div>
                            <div>Powerstats: {item.powerstats.strength}</div>
                            <div>Appearance: {item.appearance.race}</div>
                        </ol>
                    </div>
                ))}
            </div>
        </div>
    );
};
export default App;  */

// App.js
// /* Fetching Superheroes data from remote url using axios API
import React, { useState, useEffect } from "react";
import "./App.css";
import axios from "axios";
const App = () => {
    const [items, setItems] = useState([]);
    const [dataIsLoaded, setDataIsLoaded] = useState(false);

    useEffect(() => {
        axios
            .get("https://akabab.github.io/superhero-api/api/all.json")
            .then((res) => {
                setItems(res.data);
                setDataIsLoaded(true);
            });
    }, []);
    if (!dataIsLoaded) {
        return (
            <div>
                <h1>Please wait some time....</h1>
            </div>
        );
    }
    return (
        <div className="App">
            <h1 className="api">Axios Demo</h1>
            <h3>Fetch data from an API in React</h3>
            <div className="container">
                {items.map((item) => (
                    <div className="item" key={item.id}>
                        <ol>
                            <div>
                                <strong>User_Name: </strong>
                                {item.username},
                            </div>
                            <div>Powerstats: {item.powerstats.strength}</div>
                            <div>Appearance: {item.appearance.race}</div>
                        </ol>
                    </div>
                ))}
            </div>
        </div>
    );
};
export default App; 