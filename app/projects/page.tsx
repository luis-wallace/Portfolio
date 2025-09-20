// app/projects/page.tsx

  export default function ProjectsPage() {
      return (
        <div className="p-6">
          <h1 className="text-2xl font-bold mb-4">Projects</h1><br/>
          <h3>Assessing changes in Newcastle's Air Quality</h3><br/>
          <a> Newcastle has a number of air quality monitoring stations with many years of data. This project was an exciting way to present solid conclusions despite incomplete data (sometimes the stations break down).</a>

          <p>{" "}
            <a href="/Data-Handling.pdf" target="_blank" className="text-white-600 underline">
              Download the Report
            </a>
          </p>
          <br/>
          <h3>Word and Spatial analysis</h3><br/>
          <a> Used novel text to demonstrate sentiment analysis and squirre data to conduct spatial analysis. I used shapefiles to present spacial analysis and dictionaries fo sentiment analysis. </a>
          <p>{" "}
            <a href="/Coursework 2.pdf" target="_blank" className="text-white-600 underline">
              Download the Report
            </a>
          </p>
          </div>
          )
  }
    
  