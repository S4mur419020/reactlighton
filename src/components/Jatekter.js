import Lampa from './Lampa'
import './Jatekter.css'

export default function Jatekter(props) {
  return (
    <>
    <div className="jatekter">
        {
            props.lista.map((adat, index)=>{
                return(
                    <Lampa adat={adat} key={index} katt={props.katt} index={index}/>
                )
            })
        }
    </div>
    </>
  )
}
