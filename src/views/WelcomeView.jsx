import MechanicalButton from '../components/MechanicalButton.jsx'
import './WelcomeView.css'

export default function WelcomeView({ onEnter }) {
  return (
    <div className="welcome-view flex size-full flex-col items-center justify-center">
      <h1 className="welcome-view__title">Focus City</h1>
      <MechanicalButton onClick={onEnter}>Enter the city</MechanicalButton>
    </div>
  )
}
