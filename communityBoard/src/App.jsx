import Card from "./components/Card";
import "./App.css";

function App() {
   const resources = [
    { title: "FreeCodeCamp", category: "Web Dev", image: "/images/fcc.webp", link: "https://freecodecamp.org" },
    { title: "MDN Docs", category: "Docs", image: "/images/mdn.webp", link: "https://developer.mozilla.org" },
    { title: "W3Schools", category: "Tutorials", image: "/images/w3s.webp", link: "https://w3schools.com" },
    { title: "Codecademy", category: "Interactive Learning", image: "/images/cdmy.webp", link: "https://www.codecademy.com" },
    { title: "GeeksforGeeks", category: "Algorithms & DS", image: "/images/gfg.webp", link: "https://www.geeksforgeeks.org" },
    { title: "LeetCode", category: "Coding Practice", image: "/images/lc.webp", link: "https://leetcode.com" },
    { title: "HackerRank", category: "Coding Challenges", image: "/images/hr.webp", link: "https://www.hackerrank.com" },
    { title: "Stack Overflow", category: "Q&A Community", image: "/images/so.webp", link: "https://stackoverflow.com" },
    { title: "CSS Tricks", category: "Frontend Tips", image: "/images/csst.webp", link: "https://css-tricks.com" },
    { title: "Khan Academy", category: "General Learning", image: "/images/kt.webp", link: "https://www.khanacademy.org" }
  ];

  return (
    <div className="App">
    <h1>Software Engineering Learning Board</h1>
      <div className="card-grid">
        {resources.map((res, i) => (
          <Card key={i} {...res} />
        ))}
      </div>
    </div>

  );
}

export default App;
