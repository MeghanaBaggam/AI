import { useEffect } from "react";
import '../Styles/Loading.css';

const LoadingPage = ({ onLoaded }) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            onLoaded();
        }, 2000);

        return () => clearTimeout(timer);
    }, [onLoaded]);

    return (
        <div className="loading-page">
            <div className="spinner"></div>
            <p>Generating report...</p>
        </div>
    );
};

export default LoadingPage;