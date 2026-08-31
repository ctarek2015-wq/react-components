import "./App.css";
// components
import NavBar from "./components/Navbar/Navbar";
import FoundersLI from "./components/FoundersLI/FounderLI";

const founders = [
  {
    name: "Elizabeth Holmes",
    title: "CEO",
    credential: "MBA from SuperLegit University",
    id: 1,
  },
  {
    name: "Sam Bankman-Fried",
    title: "CFO",
    credential: "CPA from TotallyReal State",
    id: 2,
  },
  {
    name: "Matt Damon",
    title: "CMO",
    credential: "Was in that movie you saw",
    id: 3,
  },
];

const App = () => {
  return (
    <>
      <NavBar />

      <main>
        <h1>Welcome to Hyperbo.ly</h1>
        <h2>The future is firmly in front of us!</h2>
        <p>If you can't explain it to a fifth-grader, our product does it.</p>
      </main>
      <h2>Our Founders</h2>
      <ul>
        <FoundersLI
          name="Elizabeth Holmes"
          title="CEO"
          credential="MBA from SuperLegit University"
        />

        <li>
          <h3>Sam Bankman-Fried: CFO</h3>
          <p>CPA from TotallyReal State</p>
        </li>
        <li>
          <h3>Matt Damon: CMO</h3>
          <p>Was in that Movie You saw</p>
        </li>
      </ul>
    </>
  );
};

export default App;
