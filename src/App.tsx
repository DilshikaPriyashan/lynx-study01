import "./App.css"
import GameCard from "./components/GameCard.tsx";

export function App(){
  return (
    <view className="container" style={{ height:'100%', background: '#dd09ff',}}>
      <GameCard/>
      <GameCard/>
      <GameCard/>
    </view>
  )
}