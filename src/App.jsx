//IMPORT CSS APP
import './App.css';
//IMPORT JSX COMPONENTS
import { Portada } from './component/Portada';
import { Content } from './component/Content';
import { Ubication } from './component/Ubication';

export function App () {

    return(
        <section className="app">

            <div className="app__container">
                <Portada />
                <Content />
                <Ubication />
            </div>
            
        </section>
    )
};