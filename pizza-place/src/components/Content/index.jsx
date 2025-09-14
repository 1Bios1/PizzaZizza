import React from 'react';

//components imports
import Pizza_blok from '../Pizza_blok';
import Sort from '../Sort';
import Categories from '../Categories';

export default function Content() {
    return (
        <div className="content">
            <div className="container">
                <div className="content__top">
                    <Categories />
                    <Sort />
                </div>
                <h2 className="content__title">Все пиццы</h2>
                <div className="content__items">
                    <Pizza_blok key={1} id={1} title={'Чизбургер пицца'} price={350} />
                    <Pizza_blok key={2} id={2} title={'Чизбургер пицца'} price={350} />
                    <Pizza_blok key={3} id={3} title={'Чизбургер пицца'} price={350} />
                </div>
            </div>
        </div>
    );
}
