import './Jatekter.css'

export default function Lampa(props) {
  return (
    <div className="lampa" onClick={() => props.katt(props.index)} style={{ backgroundColor: props.adat === " " ? "gray" : props.adat }}>
    </div>
  )
}