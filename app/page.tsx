// app/page.tsx

import Image from "next/image";

export default function Home() {
  return (
    <main>
      {/* Display image */}
      <div style={{ position: "absolute", top: 120, left: "150px" }}>
        <Image
          src="/Portrait.png"
          alt="Profile picture"
          width={640}
          height={427}
        />
      </div>

      {/* First text section */}
      <div style={{ marginTop: "0px", padding: "20px" }}>
        <h2>Introduction</h2>
        <p>
          Hi, I'm Luis- a Bath Mathematical Sciences graduate and Data Scientist. I have created this website to demonstrate my data proficiency by showcasing some projects I have completed.
        </p>
      </div>

      {/* Second text section */}
      <div style={{ marginTop: "100px", padding: "20px", maxWidth: "600px", marginLeft: "auto" }}>
        <h2>Experience</h2>
        <p>
          Confident and experienced in R, Python and SQL.<br/>
          A degree that included a strong foundation in probability and statistics. <br/>
          Through several university modules I have developed a strong understanding of multiple types of Machine Learning, including Neural Networks.
        </p>
      </div>

            {/* Third text section */}
            <div style={{ marginTop: "150px", padding: "20px" }}>
        <h2>Skills</h2>
        <p>
          <i>Creative problem solver-</i><br/>
          <i>Strong communicator-</i> <br/>
          <i>Analytical mindset-</i>
        </p>
      </div>
    </main>
  );
}


