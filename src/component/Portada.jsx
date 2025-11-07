import '../style/Portada.css'
import elsa from '../assets/elsa.png';
import ana from '../assets/ana.png';
import xv from '../assets/xv.png'
import vale from '../assets/valeria.png';
import { Snowfall } from './Snowfall';

export function Portada () {

    return(

        <section className="portada">

            <div className="portada__container">
               

                <div className="portada__tittle-container">
                    <img src={xv} alt="xv_png" className="xv__png" />
                </div>

                <div className="portada__subtittle-container">
                    <img src={vale} alt="vale-subtittle" className="valeria__png" />
                </div>

                <img src={elsa} alt="elsa_png" className="elsa__img frozen__img" />
                <img src={ana} alt="ana_png" className="ana__img frozen__img" />

            </div>

        </section>
    )
};