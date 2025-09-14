import React from 'react';

// styles import
import './scss/app.scss';

//components imports
import Header from './components/Header';
import Content from './components/Content';

export default function App() {
    return (
        <div className="wrapper">
            <Header />
            <Content />
        </div>
    );
}
