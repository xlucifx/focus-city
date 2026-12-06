import bezel from '../assets/images/pearl/enter-bezel.svg'
import keycap from '../assets/images/pearl/enter-keycap.svg'
import notch from '../assets/images/pearl/enter-notch.svg'
import './MechanicalButton.css'

export default function MechanicalButton({ children, onClick }) {
  return (
    <button className="mechanical-button relative shrink-0 cursor-pointer" type="button" onClick={onClick}>
      <img className="mechanical-button__bezel" src={bezel} alt="" draggable="false" />
      <span className="mechanical-button__face absolute inset-0">
        <img className="mechanical-button__keycap" src={keycap} alt="" draggable="false" />
        <img className="mechanical-button__notch" src={notch} alt="" draggable="false" />
        <span className="mechanical-button__label">{children}</span>
      </span>
    </button>
  )
}
