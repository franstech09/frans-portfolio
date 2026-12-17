import HtmlIcon from "../../assets/html-5.png";
import CssIcon from "../../assets/css-3.png";
import JavaScriptIcon from "../../assets/js.png";
import ReactIcon from "../../assets/reactjs.png";

export function About() {
  return (
    <div id="about">
      <div className="about-info">
        <h2>About me</h2>
        <p>
          Hi, I'm John Francis Caabay, I'm passionate about exploring the broad
          possibilities of web development by designing and building different
          kinds of websites, from well known to an idea that just popped into my
          head.
        </p>
      </div>
      <div className="education">
        <h3>Education:</h3>
        <h4>Bachelor of Science in Computer Science</h4>
      </div>
      <div className="technologies">
        <h3>Technologies:</h3>
        <img src={HtmlIcon} alt="HTML" />
        <img src={CssIcon} alt="CSS" />
        <img src={JavaScriptIcon} alt="JavaScript" />
        <img src={ReactIcon} alt="React JS" />
      </div>
    </div>
  );
}
