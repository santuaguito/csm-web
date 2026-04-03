import './Footer.css';

export default function Footer({ dict }: { dict: any }) {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-logo">
          CSM<span>Web</span>
        </div>
        <p className="footer-rights">
          &copy; {new Date().getFullYear()} {dict.footer.rights}
        </p>
      </div>
    </footer>
  );
}
