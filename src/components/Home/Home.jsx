import githubIcon from "../../assets/github.png";
import linkedInIcon from "../../assets/linkedin.png";
import gmailIcon from "../../assets/gmail.png";

export function Home() {
  return (
    <div id="home">
      <div className="home-info">
        <h1>John Francis Caabay</h1>
        <p>
          An aspiring developer who loves building meaningful and passion
          things.
        </p>
      </div>
      <div className="social-media">
        <a href="">
          <img src={githubIcon} alt="GitHub" />
        </a>
        <a href="">
          <img src={linkedInIcon} alt="LinkedIn" />
        </a>
        <a href="">
          <img src={gmailIcon} alt="Gmail" />
        </a>
      </div>
      <div className="resume-btn">
        <a href="https://drive.google.com/drive/u/1/folders/1QyUm5CZcOAgnS3WDgU1KZ2IZ9apm6QkS">
          My Resume
        </a>
      </div>
    </div>
  );
}
