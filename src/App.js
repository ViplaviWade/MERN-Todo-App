import React from "react";
import { useEffect } from "react";
import ReactDOM from 'react-dom';
import './index.css';
import Preloader from './components/Preloader';
import { readTodos } from "./functions";

function App() {

    useEffect(() => {
        const fetchData = async () => {
            const result = await readTodos();
            console.log("................................................................",result)
        }
        fetchData()
    })
    return (
        <div className="container">
            <div class="row">
                <form class="col s12">
                    <div class="row">
                        <div class="input-field col s6">
                            <i class="material-icons prefix">Title</i>
                            <input id="icon_prefix" type="text" class="validate" />
                            <label for="icon_prefix">Title</label>
                        </div>
                        <div class="input-field col s6">
                            <i class="material-icons prefix">description</i>
                            <input id="description" type="tel" class="validate" />
                            <label for="icon_telephone">Content</label>
                        </div>
                    </div>
                </form>
                <Preloader/>
                    <div class="collection">
                        <a href="#!" class="collection-item">Alvin</a>
                        <a href="#!" class="collection-item active">Alvin</a>
                        <a href="#!" class="collection-item">Alvin</a>
                        <a href="#!" class="collection-item">Alvin</a>
                    </div>
            </div>
        </div>
    );
}

export default App;
