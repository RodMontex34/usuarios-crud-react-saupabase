import { Link } from "react-router-dom";

const HomePage = () => {
    return (
        <div className="home-page" style={{ minHeight: 'calc(100vh - 80px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div className="hero-section" style={{ width: '100%', maxWidth: 700 }}>
                <h1>Sistema Web II</h1>
                <p>Página de inicio</p>
            </div>
        </div>
    );
};

export default HomePage;