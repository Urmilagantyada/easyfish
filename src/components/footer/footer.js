import "./footer.css";

export const Footer = () => {
    return (
        <div className="footer-container">
            <h2 className="footer-logo">Easy-Fish</h2>
            <div className="footer-links">
                <a href="#" className="footer-item">Home</a>
                <a href="#" className="footer-item">About</a>
                <a href="#" className="footer-item">Contact</a>
                <a href="#" className="footer-item">Privacy Policy</a>
            </div>
            <p className="footer-text">© 2024 Easy-Fish. All rights reserved.</p>
        </div>
    );
};
