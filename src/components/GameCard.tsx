const GameCard = () => {
    return (
        <view className="card" 
            style={{
                width: "150px",
            }}
        >
            <image src="https://images.pexels.com/photos/414612/pexels-photo-414612.jpeg?_gl=1*tx58k6*_ga*NzEwNTM4MjcyLjE3Mzg4MjI3NDM.*_ga_8JE65Q40S6*czE3NTQ0NjU1OTMkbzIkZzEkdDE3NTQ0NjU1OTUkajU4JGwwJGgw" className="image"/>

            <text className="card-title">Nature</text>
        </view>
    );
}

export default GameCard;